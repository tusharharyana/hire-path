/**
 * Browser-side IndexedDB cache for AI-generated topic content.
 *
 * Only the current topic's entry is protected from FIFO eviction.
 * FIFO eviction: when the cache holds more than the configured capacity,
 * the oldest entries (by savedAt) are removed, except the currently
 * opened topic.
 *
 * This module is client-only (uses the browser IndexedDB API).
 */

/** Configurable cache capacity for the browser IndexedDB cache. */
export const AI_CONTENT_CACHE_CAPACITY = 50;

const DB_NAME = "hirepath-ai-content";
const DB_VERSION = 1;
const STORE_NAME = "topicContents";

export interface CachedTopicContentRecord {
  key: string;
  content: unknown;
  savedAt: number;
}

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: "key" });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error("Failed to open IndexedDB"));
  });
}

function withStore<T>(
  mode: IDBTransactionMode,
  operation: (store: IDBObjectStore) => IDBRequest<T>
): Promise<T> {
  return openDatabase().then(
    (db) =>
      new Promise<T>((resolve, reject) => {
        const transaction = db.transaction(STORE_NAME, mode);
        const store = transaction.objectStore(STORE_NAME);
        let request: IDBRequest<T>;
        try {
          request = operation(store);
        } catch (err) {
          reject(err instanceof Error ? err : new Error("IndexedDB operation failed"));
          return;
        }
        request.onsuccess = () => resolve(request.result);
        request.onerror = () =>
          reject(request.error ?? new Error("IndexedDB request failed"));
      })
  );
}

/** Returns the cached content for a topic key, or null when missing. */
export async function getCachedTopicContent(key: string): Promise<unknown | null> {
  const record = await withStore<unknown>("readonly", (store) => store.get(key));
  return record ? (record as CachedTopicContentRecord).content : null;
}

/** Stores (or overwrites) the cached content for a topic key. */
export async function setCachedTopicContent(key: string, content: unknown): Promise<void> {
  const record: CachedTopicContentRecord = { key, content, savedAt: Date.now() };
  await withStore("readwrite", (store) => store.put(record));
}

/** Removes the cached content for a topic key. */
export async function removeCachedTopicContent(key: string): Promise<void> {
  await withStore("readwrite", (store) => store.delete(key));
}

/** Lists all cached records. */
export async function listCachedTopicContent(): Promise<CachedTopicContentRecord[]> {
  const records = await withStore<CachedTopicContentRecord[]>("readonly", (store) => store.getAll());
  return records ?? [];
}

/**
 * FIFO eviction: remove the oldest cached topics (by savedAt) until the
 * cache is within capacity. The currently opened topic (keepKey) is never
 * removed.
 */
export async function evictOldestCachedTopic(keepKey: string): Promise<void> {
  const records = await listCachedTopicContent();
  if (records.length <= AI_CONTENT_CACHE_CAPACITY) return;

  const sorted = records.slice().sort((a, b) => a.savedAt - b.savedAt);
  const keep = new Set<string>();
  for (let i = Math.max(0, sorted.length - AI_CONTENT_CACHE_CAPACITY); i < sorted.length; i++) {
    keep.add(sorted[i].key);
  }
  if (keepKey) keep.add(keepKey);
  for (const record of sorted) {
    if (!keep.has(record.key)) {
      await removeCachedTopicContent(record.key);
    }
  }
}
