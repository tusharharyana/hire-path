import { useEffect, useState } from "react";

export interface ProgressState {
  completedTopics: string[];
  solvedQuestions: string[];
  bookmarkedQuestions: string[];
  topicStatus: Record<string, "not-started" | "in-progress" | "completed">;
  lastVisitedUnits?: Record<string, string>;
}

/**
 * Progress hook using localStorage.
 * Allows students to:
 * - Mark topics as completed
 * - Mark questions as solved
 * - Bookmark questions
 * - Track preparation progress
 * - Resume from last visited unit
 *
 * Keep progress-related logic separate so it can later be connected
 * to user accounts and a database.
 */
export function useProgress(initialState?: ProgressState) {
  const storageKey = "placement-prep-progress";

  // Initialize from localStorage or provided initial state
  const [state, setState] = useState<ProgressState>(() => {
    if (initialState) return initialState;

    try {
      const stored = localStorage.getItem(storageKey);
      if (stored) {
        const parsed = JSON.parse(stored);
        // Merge with defaults: ensure all fields exist
        return {
          completedTopics: parsed.completedTopics ?? [],
          solvedQuestions: parsed.solvedQuestions ?? [],
          bookmarkedQuestions: parsed.bookmarkedQuestions ?? [],
          topicStatus: parsed.topicStatus ?? {},
          lastVisitedUnits: parsed.lastVisitedUnits ?? {},
        };
      }
    } catch {
      // localStorage not available or error
    }

    return {
      completedTopics: [],
      solvedQuestions: [],
      bookmarkedQuestions: [],
      topicStatus: {},
      lastVisitedUnits: {},
    };
  });

  // Sync to localStorage whenever state changes
  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(state));
    } catch {
      // Ignore localStorage errors
    }
  }, [state]);

  // Mark a topic as completed
  const markTopicCompleted = (topicId: string) => {
    setState((prev) => {
      const newTopicStatus = {
        ...prev.topicStatus,
        [topicId]: "completed",
      } as Record<string, "not-started" | "in-progress" | "completed">;
      const newCompletedTopics = prev.completedTopics.includes(topicId)
        ? prev.completedTopics
        : [...prev.completedTopics, topicId];

      return {
        completedTopics: newCompletedTopics,
        topicStatus: newTopicStatus,
        solvedQuestions: prev.solvedQuestions,
        bookmarkedQuestions: prev.bookmarkedQuestions,
        lastVisitedUnits: prev.lastVisitedUnits,
      };
    });
  };

  // Mark a question as solved
  const markQuestionSolved = (questionId: string) => {
    setState((prev) => ({
      completedTopics: prev.completedTopics,
      topicStatus: prev.topicStatus,
      solvedQuestions: [...new Set([...prev.solvedQuestions, questionId])],
      bookmarkedQuestions: prev.bookmarkedQuestions,
      lastVisitedUnits: prev.lastVisitedUnits,
    }));
  };

  // Bookmark a question
  const bookmarkQuestion = (questionId: string) => {
    setState((prev) => ({
      completedTopics: prev.completedTopics,
      topicStatus: prev.topicStatus,
      solvedQuestions: prev.solvedQuestions,
      bookmarkedQuestions: [...new Set([...prev.bookmarkedQuestions, questionId])],
      lastVisitedUnits: prev.lastVisitedUnits,
    }));
  };

  // Unbookmark a question
  const unbookmarkQuestion = (questionId: string) => {
    setState((prev) => ({
      ...prev,
      bookmarkedQuestions: prev.bookmarkedQuestions.filter((id) => id !== questionId),
      lastVisitedUnits: prev.lastVisitedUnits,
    }));
  };

  // Toggle topic status
  const toggleTopic = (topicId: string) => {
    const currentStatus = state.topicStatus[topicId];

    if (currentStatus === "not-started") {
      markTopicCompleted(topicId);
    } else if (currentStatus === "in-progress") {
      // Mark as completed
      markTopicCompleted(topicId);
    } else if (currentStatus === "completed") {
      // Mark as not started
      setState((prev) => ({
        ...prev,
        topicStatus: {
          ...prev.topicStatus,
          [topicId]: "not-started",
        },
        completedTopics: prev.completedTopics.filter((id) => id !== topicId),
        lastVisitedUnits: prev.lastVisitedUnits,
      }));
    }
  };

  // Get progress percentage
  const getProgressPercentage = (totalTopics: number) => {
    if (totalTopics === 0) return 0;
    const completed = Object.values(state.topicStatus).filter(
      (status) => status === "completed"
    ).length;
    return Math.round((completed / totalTopics) * 100);
  };

  // Get completed topics count
  const getCompletedCount = () => {
    return {
      topics: Object.values(state.topicStatus).filter(
        (status) => status === "completed"
      ).length,
      questions: state.solvedQuestions.length,
    };
  };

  // Reset progress
  const resetProgress = () => {
    setState({
      completedTopics: [],
      solvedQuestions: [],
      bookmarkedQuestions: [],
      topicStatus: {},
      lastVisitedUnits: {},
    });
  };

  // Set last visited unit for a subject
  const setLastVisitedUnit = (subjectId: string, unitId: string) => {
    setState((prev) => ({
      ...prev,
      lastVisitedUnits: {
        ...prev.lastVisitedUnits,
        [subjectId]: unitId,
      },
    }));
  };

  // Get last visited unit for a subject
  const getLastVisitedUnit = (subjectId: string): string | undefined => {
    return state.lastVisitedUnits?.[subjectId];
  };

  // Get progress for a subject (completed topics / total topics)
  const getSubjectProgress = (totalTopics: number) => {
    if (totalTopics === 0) return { percentage: 0, completed: 0 };
    const completed = Object.values(state.topicStatus).filter(
      (status) => status === "completed"
    ).length;
    return {
      percentage: Math.round((completed / totalTopics) * 100),
      completed,
    };
  };

  // Get overall completion across all subject topics
  const getOverallCompletion = (allTopicIds: string[]) => {
    if (allTopicIds.length === 0) return 0;
    const completed = allTopicIds.filter((tid) => state.topicStatus[tid] === "completed")
      .length;
    return Math.round((completed / allTopicIds.length) * 100);
  };

  return {
    // State
    completedTopics: state.completedTopics,
    solvedQuestions: state.solvedQuestions,
    bookmarkedQuestions: state.bookmarkedQuestions,
    topicStatus: state.topicStatus,
    lastVisitedUnits: state.lastVisitedUnits,

    // Actions
    markTopicCompleted,
    markQuestionSolved,
    bookmarkQuestion,
    unbookmarkQuestion,
    toggleTopic,
    setLastVisitedUnit,
    getLastVisitedUnit,
    getSubjectProgress,
    getOverallCompletion,

    // Derived
    getProgressPercentage,
    getCompletedCount,

    // Reset
    resetProgress,
  };
}
