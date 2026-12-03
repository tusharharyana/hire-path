import { useEffect, useState } from "react";

export interface ProgressState {
  completedTopics: string[];
  solvedQuestions: string[];
  bookmarkedQuestions: string[];
  topicStatus: Record<string, "not-started" | "in-progress" | "completed">;
}

/**
 * Progress hook using localStorage.
 * Allows students to:
 * - Mark topics as completed
 * - Mark questions as solved
 * - Bookmark questions
 * - Track preparation progress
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
      if (stored) return JSON.parse(stored);
    } catch (e) {
      // localStorage not available or error
    }

    return {
      completedTopics: [],
      solvedQuestions: [],
      bookmarkedQuestions: [],
      topicStatus: {},
    };
  });

  // Sync to localStorage whenever state changes
  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(state));
    } catch (e) {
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
    }));
  };

  // Bookmark a question
  const bookmarkQuestion = (questionId: string) => {
    setState((prev) => ({
      completedTopics: prev.completedTopics,
      topicStatus: prev.topicStatus,
      solvedQuestions: prev.solvedQuestions,
      bookmarkedQuestions: [...new Set([...prev.bookmarkedQuestions, questionId])],
    }));
  };

  // Unbookmark a question
  const unbookmarkQuestion = (questionId: string) => {
    setState((prev) => ({
      ...prev,
      bookmarkedQuestions: prev.bookmarkedQuestions.filter((id) => id !== questionId),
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

  return {
    // State
    completedTopics: state.completedTopics,
    solvedQuestions: state.solvedQuestions,
    bookmarkedQuestions: state.bookmarkedQuestions,
    topicStatus: state.topicStatus,

    // Actions
    markTopicCompleted,
    markQuestionSolved,
    bookmarkQuestion,
    unbookmarkQuestion,
    toggleTopic,

    // Derived
    getProgressPercentage,
    getCompletedCount,

    // Reset
    resetProgress: () => {
      setState({
        completedTopics: [],
        solvedQuestions: [],
        bookmarkedQuestions: [],
        topicStatus: {},
      });
    },
  };
}
