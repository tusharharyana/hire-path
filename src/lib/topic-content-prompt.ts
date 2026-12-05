/**
 * Builds the prompt for AI content generation.
 * The model must reply with a single JSON object containing exactly the
 * seven sections described below.
 */
import { allLessons } from "@/data/topic-lessons";
import type { TopicLesson } from "@/data/topic-lessons";
import { hackerRankSubjectById } from "@/data/hackerrank-syllabus";
import type { TopicContentIdentity } from "@/lib/topic-content-config";
import { TopicContentValidationError } from "@/lib/topic-content-errors";

export const TOPIC_CONTENT_PROMPT_VERSION = "1";

const SYSTEM_PROMPT = `You are a technical writer for a HackerRank preparation learning platform.

Generate study content for the topic described in the user message.

The output must be a single JSON object and nothing else (no markdown fences, no commentary).

The JSON object must contain exactly these seven keys:
- "introduction": an object with "title" (string) and "paragraphs" (array of non-empty strings)
- "basicConcepts": an object with "title" (string) and "paragraphs" (array of non-empty strings)
- "scopeCoreConcepts": an object with "title" (string) and "paragraphs" (array of non-empty strings)
- "detailedExplanation": an object with "title" (string) and "paragraphs" (array of non-empty strings)
- "codeExamples": an object with "title" (string) and "items" (non-empty array); each item is an object with "language" ("cpp", "java", or "python"), "title" (string), and "code" (string)
- "outputUnderstanding": an object with "title" (string) and "paragraphs" (array of non-empty strings)
- "mcqPreparation": an object with "title" (string) and "paragraphs" (array of non-empty strings)

Content requirements:
- Write in beginner-friendly English and explain concepts from basic to advanced.
- Use simple explanations and practical examples. Focus on HackerRank assessment preparation.
- Include C++, Java, and Python code examples where applicable.
- Explain important syntax and code lines (use comments inside the code where helpful).
- Include expected outputs and dry runs where useful; place the explanation of outputs in the "outputUnderstanding" paragraphs.
- In "mcqPreparation", include conceptual facts and common MCQ traps (wrong options a student might pick).
- Avoid unnecessary theoretical explanations.
- Be technically accurate.
- Do not invent references or external resource links.
- Do not add any other keys to the JSON object.`;

function findUnitIdForTopic(lesson: TopicLesson): string | null {
  const subject = hackerRankSubjectById[lesson.subjectId];
  if (!subject) return null;
  for (const unit of subject.units) {
    for (const topic of unit.topics) {
      if (topic.id === lesson.topicId) return unit.id;
    }
  }
  return null;
}
export function buildTopicContentPrompt(identity: TopicContentIdentity): { system: string; user: string } {
  const lesson = allLessons.find((l) => l.slug === identity.topicSlug);
  if (!lesson) {
    throw new TopicContentValidationError(`No lesson found for topic "${identity.topicSlug}"`);
  }
  const subject = hackerRankSubjectById[lesson.subjectId];
  const unitId = findUnitIdForTopic(lesson);
  const user = [
    "Write study content for the following topic:",
    `Subject: ${subject ? subject.name : lesson.subjectId}`,
    `Unit: ${unitId ?? "Not found"}`,
    `Topic: ${lesson.title}`,
    "",
    "Follow the JSON format required by the system instructions.",
  ].join("\n");
  return { system: SYSTEM_PROMPT, user };
}
