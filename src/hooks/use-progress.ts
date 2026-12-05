import { useSyncExternalStore } from "react";
import {
  createDefaultProgressState,
  getProgressState,
  setProgressState,
  subscribeProgress,
  type ProgressState,
  type ProgressSummary,
  type TopicStatus,
} from "@/lib/progress-store";

export type { ProgressState, TopicStatus, ProgressSummary };

export interface ProgressUnit {
  topics: { id: string }[];
}

export interface ProgressApi {
  // State (mirrors ProgressState)
  completedTopics: string[];
  solvedQuestions: string[];
  bookmarkedQuestions: string[];
  topicStatus: Record<string, TopicStatus>;
  lastVisitedUnits?: Record<string, string>;

  // Actions
  markTopicCompleted: (topicId: string) => void;
  toggleTopic: (topicId: string) => void;
  markQuestionSolved: (questionId: string) => void;
  bookmarkQuestion: (questionId: string) => void;
  unbookmarkQuestion: (questionId: string) => void;
  setLastVisitedUnit: (domainId: string, unitId: string) => void;
  resetProgress: () => void;

  // Derived helpers
  getLastVisitedUnit: (domainId: string) => string | undefined;
  getDomainProgress: (topicIds: string[]) => ProgressSummary;
  getUnitProgress: (unit: ProgressUnit) => ProgressSummary;
  getOverallCompletion: (topicIds: string[]) => number;
  getProgressPercentage: (topicIds: string[]) => number;
  getCompletedCount: () => { topics: number; questions: number };
}

function summarizeProgress(completed: number, total: number): ProgressSummary {
  if (total <= 0) return { completed: 0, total: 0, percentage: 0 };
  return { completed, total, percentage: Math.round((completed / total) * 100) };
}

function createProgressApi(): ProgressApi {
  // Derived values always read the latest store state so they can never be
  // stale if called with an api created before the last update.
  const currentState = (): ProgressState => getProgressState();

  const isTopicCompleted = (topicId: string): boolean =>
    currentState().topicStatus[topicId] === "completed";

  const countCompletedIn = (topicIds: string[]): number =>
    topicIds.filter((id) => isTopicCompleted(id)).length;

  const getDomainProgress = (topicIds: string[]): ProgressSummary => {
    const completed = countCompletedIn(topicIds);
    return summarizeProgress(completed, topicIds.length);
  };

  const getUnitProgress = (unit: ProgressUnit): ProgressSummary => {
    return getDomainProgress(unit.topics.map((topic) => topic.id));
  };

  const getOverallCompletion = (topicIds: string[]): number => getDomainProgress(topicIds).percentage;
  const getProgressPercentage = (topicIds: string[]): number => getOverallCompletion(topicIds);

  const getCompletedCount = (): { topics: number; questions: number } => {
    const topics = Object.values(currentState().topicStatus).filter(
      (status) => status === "completed"
    ).length;
    return { topics, questions: currentState().solvedQuestions.length };
  };

  const getLastVisitedUnit = (domainId: string): string | undefined => {
    return currentState().lastVisitedUnits?.[domainId];
  };

  // Actions

  const markTopicCompleted = (topicId: string): void => {
    setProgressState((prev) => {
      const topicStatus: Record<string, TopicStatus> = {
        ...prev.topicStatus,
        [topicId]: "completed",
      };
      const completedTopics = prev.completedTopics.includes(topicId)
        ? prev.completedTopics
        : [...prev.completedTopics, topicId];
      return { ...prev, topicStatus, completedTopics };
    });
  };

  // Toggle a topic between completed and not completed.
  const toggleTopic = (topicId: string): void => {
    setProgressState((prev) => {
      const wasCompleted = prev.topicStatus[topicId] === "completed";
      const topicStatus: Record<string, TopicStatus> = { ...prev.topicStatus };
      if (wasCompleted) {
        topicStatus[topicId] = "not-started";
        return {
          ...prev,
          topicStatus,
          completedTopics: prev.completedTopics.filter((id) => id !== topicId),
        };
      }
      topicStatus[topicId] = "completed";
      const completedTopics = prev.completedTopics.includes(topicId)
        ? prev.completedTopics
        : [...prev.completedTopics, topicId];
      return { ...prev, topicStatus, completedTopics };
    });
  };

  const markQuestionSolved = (questionId: string): void => {
    setProgressState((prev) => ({
      ...prev,
      solvedQuestions: [...new Set([...prev.solvedQuestions, questionId])],
    }));
  };

  const bookmarkQuestion = (questionId: string): void => {
    setProgressState((prev) => ({
      ...prev,
      bookmarkedQuestions: [...new Set([...prev.bookmarkedQuestions, questionId])],
    }));
  };

  const unbookmarkQuestion = (questionId: string): void => {
    setProgressState((prev) => ({
      ...prev,
      bookmarkedQuestions: prev.bookmarkedQuestions.filter((id) => id !== questionId),
    }));
  };

  const setLastVisitedUnit = (domainId: string, unitId: string): void => {
    setProgressState((prev) => ({
      ...prev,
      lastVisitedUnits: {
        ...(prev.lastVisitedUnits ?? {}),
        [domainId]: unitId,
      },
    }));
  };

  const resetProgress = (): void => {
    setProgressState(() => createDefaultProgressState());
  };

  const current = currentState();

  return {
    // State
    completedTopics: current.completedTopics,
    solvedQuestions: current.solvedQuestions,
    bookmarkedQuestions: current.bookmarkedQuestions,
    topicStatus: current.topicStatus,
    lastVisitedUnits: current.lastVisitedUnits,

    // Actions
    markTopicCompleted,
    toggleTopic,
    markQuestionSolved,
    bookmarkQuestion,
    unbookmarkQuestion,
    setLastVisitedUnit,
    resetProgress,

    // Derived
    getLastVisitedUnit,
    getDomainProgress,
    getUnitProgress,
    getOverallCompletion,
    getProgressPercentage,
    getCompletedCount,
  };
}

/**
 * Progress hook.
 *
 * Progress is stored in IndexedDB (with a localStorage copy for legacy
 * data). All progress state lives in a module-level store, so every
 * component using this hook sees the same, up-to-date state.
 */
export function useProgress(): ProgressApi {
  // Subscribe to the progress store so the component re-renders whenever
  // progress changes; the api reads the latest store state.
  useSyncExternalStore(subscribeProgress, getProgressState, getProgressState);
  return createProgressApi();
}
