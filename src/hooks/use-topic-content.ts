/**
 * Client hook that loads AI-generated topic content for enabled topics.
 *
 * Flow: IndexedDB first -> if missing, call the backend API
 * (/api/topic-content) which reads from Neon and generates via OpenRouter
 * on demand. The result is stored in IndexedDB.
 */
import { useCallback, useEffect, useState } from "react";
import type { TopicLesson } from "@/data/topic-lessons";
import { getTopicContentCacheKey, type TopicContentIdentity } from "@/lib/topic-content-config";
import {
  evictOldestCachedTopic,
  getCachedTopicContent,
  removeCachedTopicContent,
  setCachedTopicContent,
} from "@/lib/topic-content-idb";
import { validateTopicLesson } from "@/lib/topic-content-schema";

export type TopicContentStatus = "idle" | "loading" | "ready" | "error";

export interface TopicContentStateData {
  status: TopicContentStatus;
  content?: TopicLesson;
  error?: string;
}

export interface TopicContentState extends TopicContentStateData {
  retry: () => void;
}

export function useTopicContent(identity: TopicContentIdentity | null): TopicContentState {
  const [state, setState] = useState<TopicContentStateData>(() =>
    identity ? { status: "loading" } : { status: "idle" }
  );
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    if (!identity) return;
    let cancelled = false;
    const id = identity;

    async function load() {
      const cacheKey = getTopicContentCacheKey(id);

      // 1. Check IndexedDB first.
      try {
        const cached = await getCachedTopicContent(cacheKey);
        if (cached !== null && cached !== undefined) {
          const lesson = validateTopicLesson(cached);
          if (!cancelled) {
            setState({ status: "ready", content: lesson });
          }
          return;
        }
      } catch {
        // IndexedDB unavailable or cached content invalid -> fall through.
      }

      // The component may have unmounted while reading IndexedDB.
      if (cancelled) return;

      // 2. Request from the backend (Neon + OpenRouter generation).
      try {
        const params = new URLSearchParams({
          subjectId: id.subjectId,
          unitId: id.unitId,
          topicSlug: id.topicSlug,
        });
        const response = await fetch(`/api/topic-content?${params.toString()}`, {
          cache: "no-store",
        });
        if (!response.ok) {
          let message = `Failed to load content (HTTP ${response.status})`;
          try {
            const data = await response.json();
            if (data && typeof data.error === "string") message = data.error;
          } catch {
            // ignore body parsing errors
          }
          if (!cancelled) setState({ status: "error", error: message });
          return;
        }
        const data = await response.json();
        if (!data || typeof data.content !== "object") {
          throw new Error("Invalid API response");
        }
        const lesson = validateTopicLesson(data.content);
        if (cancelled) return;
        await setCachedTopicContent(cacheKey, lesson);
        await evictOldestCachedTopic(cacheKey);
        if (!cancelled) {
          setState({ status: "ready", content: lesson });
        }
      } catch {
        if (!cancelled) {
          setState({
            status: "error",
            error: "Could not load lesson content. Please try again.",
          });
        }
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [identity, retryCount]);

  const retry = useCallback(() => {
    if (!identity) return;
    // Drop the local cache entry so a fresh fetch is attempted.
    removeCachedTopicContent(getTopicContentCacheKey(identity)).catch(() => {});
    setRetryCount((count) => count + 1);
  }, [identity]);

  return { ...state, retry };
}
