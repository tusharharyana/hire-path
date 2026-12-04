export type Difficulty = "Easy" | "Medium" | "Hard";
export type ResourceDifficulty = "Beginner" | "Intermediate" | "Advanced";
export type QuestionType = "mcq" | "coding" | "output" | "short-answer" | "concept" | "assignment";
export type ResourceType = "Article" | "Video" | "Interactive Tutorial" | "Practice";
export type FeedbackCategory = "struggle" | "strength" | "request" | "experience" | "tip";

export interface Company {
  id: string;
  name: string;
  description: string;
  askedInSubjects: string[];
  askedTopics: string[];
  feedbackType: string;
  struggle?: string;
}

export interface Subject {
  id: string;
  name: string;
  shortName: string;
  description: string;
  icon: string;
  color: string;
  topicIds: string[];
}

export interface Topic {
  id: string;
  subjectId: string;
  name: string;
  description: string;
  concepts: string[];
  examples?: string[];
  difficulty?: Difficulty;
  questionIds: string[];
  resourceIds: string[];
}

export interface Question {
  id: string;
  subjectId: string;
  topicId: string;
  title: string;
  type: QuestionType;
  difficulty: Difficulty;
  text: string;
  source?: string[];
  practiceUrl?: string;
  practiceSite?: string;
  answer?: string;
  options?: string[];
  notes?: string;
  needsReview?: boolean;
}

export interface LearningResource {
  id: string;
  topicId: string;
  title: string;
  website: string;
  url: string;
  description: string;
  type: ResourceType;
  difficulty: ResourceDifficulty;
  verified: boolean;
}

export interface FeedbackItem {
  id: string;
  company?: string;
  text: string;
  category: FeedbackCategory;
}

export interface ProgressState {
  completedTopics: string[];
  solvedQuestions: string[];
  bookmarkedQuestions: string[];
  topicStatus: Record<string, "not-started" | "in-progress" | "completed">;
  lastVisitedUnits?: Record<string, string>;
}

export interface RoadmapPhase {
  id: string;
  name: string;
  description: string;
  topicIds: string[];
}
