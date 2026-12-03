import { subjects, subjectById } from "./subjects";
import { topics } from "./topics";
import { questions } from "./questions";
import { feedback } from "./feedback";
import { resources } from "./resources";
import { roadmap } from "./roadmap";
import { companies, companyById, getCompaniesForSubject, getCompaniesForTopic, getCompaniesWithFeedback } from "./companies";

export { subjects, subjectById };
export { topics };
export { questions };
export { feedback };
export { resources };
export { roadmap };
export { companies, companyById, getCompaniesForSubject, getCompaniesForTopic, getCompaniesWithFeedback };

// Helper: get topic by id
export function getTopic(topicId: string) {
  return topics.find((t) => t.id === topicId);
}

// Helper: get subject by id
export function getSubject(subjectId: string) {
  return subjectById[subjectId];
}

// Helper: get question by id
export function getQuestion(questionId: string) {
  return questions.find((q) => q.id === questionId);
}

// Helper: get resources for a topic
export function getTopicResources(topicId: string) {
  const topic = getTopic(topicId);
  if (!topic) return [];
  const topicResources = resources[topicId];
  if (!topicResources) return [];
  return topicResources.filter((r) => topic.resourceIds.includes(r.id));
}

// Helper: all resources flat list
export function getAllResources() {
  const all: { id: string; title: string; website: string; url: string; description: string; type: import("@/types").ResourceType; difficulty: import("@/types").ResourceDifficulty; verified: boolean }[] = [];
  for (const topic of topics) {
    const topicResources = resources[topic.id];
    if (topicResources) {
      for (const res of topicResources) {
        if (topic.resourceIds.includes(res.id)) all.push(res);
      }
    }
  }
  return all;
}
