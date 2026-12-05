// Progress state storage.
//
// The authoritative storage is IndexedDB (survives refresh, browser restart
// and new tabs). localStorage is still read for legacy data and written as a
// secondary copy so existing users keep their progress.

export type TopicStatus = "not-started" | "in-progress" | "completed";

export interface ProgressState {
  completedTopics: string[];
  solvedQuestions: string[];
  bookmarkedQuestions: string[];
  topicStatus: Record<string, TopicStatus>;
  lastVisitedUnits?: Record<string, string>;
}

export interface ProgressSummary {
  completed: number;
  total: number;
  percentage: number;
}

export const PROGRESS_STORAGE_KEY = "placement-prep-progress";

const DB_NAME = "placement-prep-progress";
const DB_VERSION = 1;
const DB_STORE_NAME = "progress";
const DB_RECORD_KEY = "placement-prep-progress";

// ============================================================
// State helpers
// ============================================================

export function createDefaultProgressState(): ProgressState {
  return {
    completedTopics: [],
    solvedQuestions: [],
    bookmarkedQuestions: [],
    topicStatus: {},
  };
}

function sanitizeProgressState(value: unknown): ProgressState | null {
  if (!value || typeof value !== "object") return null;
  const raw = value as Record<string, unknown>;

  const readStringArray = (value: unknown): string[] => {
    if (!Array.isArray(value)) return [];
    return value.filter((item): item is string => typeof item === "string");
  };

  const topicStatus: Record<string, TopicStatus> = {};
  if (raw.topicStatus && typeof raw.topicStatus === "object") {
    for (const [key, status] of Object.entries(raw.topicStatus as Record<string, unknown>)) {
      if (status === "not-started" || status === "in-progress" || status === "completed") {
        topicStatus[key] = status;
      }
    }
  }

  const lastVisitedUnits =
    raw.lastVisitedUnits && typeof raw.lastVisitedUnits === "object"
      ? (raw.lastVisitedUnits as Record<string, string>)
      : undefined;

  return {
    completedTopics: readStringArray(raw.completedTopics),
    solvedQuestions: readStringArray(raw.solvedQuestions),
    bookmarkedQuestions: readStringArray(raw.bookmarkedQuestions),
    topicStatus,
    lastVisitedUnits,
  };
}

function readLegacyLocalStorage(): ProgressState | null {
  try {
    if (typeof window === "undefined") return null;
    const stored = window.localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (!stored) return null;
    return sanitizeProgressState(JSON.parse(stored));
  } catch {
    return null;
  }
}

function mergeProgressStates(base: ProgressState, override: ProgressState): ProgressState {
  const completedTopics = Array.from(new Set([...base.completedTopics, ...override.completedTopics]));
  const solvedQuestions = Array.from(new Set([...base.solvedQuestions, ...override.solvedQuestions]));
  const bookmarkedQuestions = Array.from(
    new Set([...base.bookmarkedQuestions, ...override.bookmarkedQuestions])
  );
  const topicStatus: Record<string, TopicStatus> = { ...base.topicStatus };
  Object.assign(topicStatus, override.topicStatus);
  const lastVisitedUnits: Record<string, string> = {
    ...(base.lastVisitedUnits ?? {}),
    ...(override.lastVisitedUnits ?? {}),
  };
  return { completedTopics, solvedQuestions, bookmarkedQuestions, topicStatus, lastVisitedUnits };
}

// ============================================================
// In-memory store + subscription
// ============================================================

let state: ProgressState = createDefaultProgressState();

const listeners = new Set<() => void>();

function emitChange(): void {
  listeners.forEach((listener) => listener());
}

export function getProgressState(): ProgressState {
  return state;
}

export function subscribeProgress(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function setProgressState(updater: (prev: ProgressState) => ProgressState): void {
  state = updater(state);
  emitChange();
  persistProgressState(state);
}

function persistProgressState(progress: ProgressState): void {
  try {
    if (typeof window !== "undefined") {
      window.localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(progress));
    }
  } catch {
    // Ignore localStorage errors (private mode, etc.)
  }
  void saveProgressToDb(progress).catch(() => {
    // IndexedDB unavailable; localStorage copy still holds the data.
  });
}

// ============================================================
// IndexedDB persistence
// ============================================================

function openProgressDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(DB_STORE_NAME)) {
        db.createObjectStore(DB_STORE_NAME);
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

function requestToPromise<T>(request: IDBRequest<T>): Promise<T> {
  return new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export async function loadProgressFromDb(): Promise<ProgressState | null> {
  try {
    const db = await openProgressDb();
    const transaction = db.transaction(DB_STORE_NAME, "readonly");
    const store = transaction.objectStore(DB_STORE_NAME);
    const record = await requestToPromise(store.get(DB_RECORD_KEY));
    if (!record) return null;
    return sanitizeProgressState(record);
  } catch {
    return null;
  }
}

export async function saveProgressToDb(progress: ProgressState): Promise<void> {
  try {
    const db = await openProgressDb();
    const transaction = db.transaction(DB_STORE_NAME, "readwrite");
    const store = transaction.objectStore(DB_STORE_NAME);
    store.put(progress, DB_RECORD_KEY);
    await new Promise<void>((resolve, reject) => {
      transaction.oncomplete = () => resolve();
      transaction.onerror = () => reject(transaction.error);
      transaction.onabort = () => reject(transaction.error);
    });
  } catch {
    // Ignore storage failures
  }
}

// ============================================================
// Initialization + cross-tab sync
// ============================================================

let initPromise: Promise<void> | null = null;

async function refreshFromStorage(): Promise<void> {
  // IndexedDB is the primary store; localStorage is a legacy mirror.
  // Merge both so existing users' data is never lost.
  let changed = false;
  const stored = await loadProgressFromDb();
  if (stored) {
    state = mergeProgressStates(state, stored);
    changed = true;
    emitChange();
  }
  const legacy = readLegacyLocalStorage();
  if (legacy) {
    state = mergeProgressStates(state, legacy);
    changed = true;
    emitChange();
  }
  if (changed) {
    persistProgressState(state);
  }
}

export function initProgressStore(): Promise<void> {
  if (!initPromise) {
    initPromise = (async () => {
      await refreshFromStorage();
      if (typeof window !== "undefined") {
        window.addEventListener("storage", (event) => {
          if (event.key === null || event.key === PROGRESS_STORAGE_KEY || event.key === DB_RECORD_KEY) {
            void refreshFromStorage();
          }
        });
      }
    })().catch(() => {
      // Ignore initialization failures
    });
  }
  return initPromise;
}

// Kick off initialization in the browser. The store is a singleton, so this
// is safe to call from every module that imports it.
if (typeof window !== "undefined") {
  void initProgressStore();
}
