/**
 * Validation for the AI-generated topic content.
 *
 * The AI must return a JSON object with exactly seven sections:
 *   introduction, basicConcepts, scopeCoreConcepts, detailedExplanation,
 *   codeExamples, outputUnderstanding, mcqPreparation
 *
 * Text sections (introduction, basicConcepts, scopeCoreConcepts,
 * detailedExplanation, outputUnderstanding, mcqPreparation) have the shape:
 *   { "title": string, "paragraphs": string[] }
 * Code examples section has the shape:
 *   { "title": string, "items": [{ "language": "cpp"|"java"|"python", "title": string, "code": string }] }
 *
 * The validated sections are structurally compatible with the existing
 * TopicLesson["sections"] shape used by the topic learning page.
 */
import type { TopicLesson } from "@/data/topic-lessons";
import { TopicContentValidationError } from "@/lib/topic-content-errors";

export const TOPIC_CONTENT_SECTION_KEYS = [
  "introduction",
  "basicConcepts",
  "scopeCoreConcepts",
  "detailedExplanation",
  "codeExamples",
  "outputUnderstanding",
  "mcqPreparation",
] as const;

export type TopicContentSectionKey = (typeof TOPIC_CONTENT_SECTION_KEYS)[number];

export interface TopicContentParagraphSection {
  title: string;
  paragraphs: string[];
}

export interface TopicContentCodeExample {
  language: "cpp" | "java" | "python";
  title: string;
  code: string;
}

export interface TopicContentCodeExamplesSection {
  title: string;
  items: TopicContentCodeExample[];
}

export interface TopicContentSections {
  introduction: TopicContentParagraphSection;
  basicConcepts: TopicContentParagraphSection;
  scopeCoreConcepts: TopicContentParagraphSection;
  detailedExplanation: TopicContentParagraphSection;
  codeExamples: TopicContentCodeExamplesSection;
  outputUnderstanding: TopicContentParagraphSection;
  mcqPreparation: TopicContentParagraphSection;
}

const CODE_EXAMPLE_LANGUAGES = ["cpp", "java", "python"] as const;

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function requireNonEmptyString(value: unknown, what: string): string {
  if (typeof value !== "string" || value.trim().length === 0) {
    throw new TopicContentValidationError(`${what} must be a non-empty string`);
  }
  return value;
}

function requireStringArray(value: unknown, what: string, minLength: number): string[] {
  if (!Array.isArray(value)) {
    throw new TopicContentValidationError(`${what} must be an array`);
  }
  if (value.length < minLength) {
    throw new TopicContentValidationError(`${what} must contain at least ${minLength} item(s)`);
  }
  for (const item of value) {
    if (typeof item !== "string" || item.trim().length === 0) {
      throw new TopicContentValidationError(`${what} items must be non-empty strings`);
    }
  }
  return value as string[];
}

function requireExactKeys(
  obj: Record<string, unknown>,
  expectedKeys: readonly string[],
  what: string
): void {
  const actual = Object.keys(obj).sort();
  const expected = [...expectedKeys].sort();
  if (actual.length !== expected.length || actual.some((key, index) => key !== expected[index])) {
    throw new TopicContentValidationError(
      `${what} must contain exactly the keys: ${expected.join(", ")}`
    );
  }
}

function validateParagraphSection(
  value: unknown,
  what: string
): TopicContentParagraphSection {
  if (!isPlainObject(value)) {
    throw new TopicContentValidationError(`${what} must be an object`);
  }
  requireExactKeys(value, ["title", "paragraphs"], what);
  const title = requireNonEmptyString(value.title, `${what}.title`);
  const paragraphs = requireStringArray(value.paragraphs, `${what}.paragraphs`, 1);
  return { title, paragraphs };
}

function validateCodeExamplesSection(value: unknown, what: string): TopicContentCodeExamplesSection {
  if (!isPlainObject(value)) {
    throw new TopicContentValidationError(`${what} must be an object`);
  }
  requireExactKeys(value, ["title", "items"], what);
  const title = requireNonEmptyString(value.title, `${what}.title`);
  if (!Array.isArray(value.items) || value.items.length < 1) {
    throw new TopicContentValidationError(`${what}.items must be a non-empty array`);
  }
  const items = value.items.map((item, index) => {
    if (!isPlainObject(item)) {
      throw new TopicContentValidationError(`${what}.items[${index}] must be an object`);
    }
    requireExactKeys(item, ["language", "title", "code"], `${what}.items[${index}]`);
    if (typeof item.language !== "string" || !(CODE_EXAMPLE_LANGUAGES as readonly string[]).includes(item.language)) {
      throw new TopicContentValidationError(
        `${what}.items[${index}].language must be one of: ${CODE_EXAMPLE_LANGUAGES.join(", ")}`
      );
    }
    const language = item.language as (typeof CODE_EXAMPLE_LANGUAGES)[number];
    return {
      language,
      title: requireNonEmptyString(item.title, `${what}.items[${index}].title`),
      code: requireNonEmptyString(item.code, `${what}.items[${index}].code`),
    };
  });
  return { title, items };
}

/**
 * Validate the raw AI output (the seven sections object) and return it in the
 * canonical shape. Throws TopicContentValidationError when invalid.
 */
export function validateTopicContentSections(raw: unknown): TopicContentSections {
  if (!isPlainObject(raw)) {
    throw new TopicContentValidationError("Topic content must be a JSON object");
  }
  requireExactKeys(raw, [...TOPIC_CONTENT_SECTION_KEYS], "Topic content");

  return {
    introduction: validateParagraphSection(raw.introduction, 'Section "introduction"'),
    basicConcepts: validateParagraphSection(raw.basicConcepts, 'Section "basicConcepts"'),
    scopeCoreConcepts: validateParagraphSection(raw.scopeCoreConcepts, 'Section "scopeCoreConcepts"'),
    detailedExplanation: validateParagraphSection(raw.detailedExplanation, 'Section "detailedExplanation"'),
    codeExamples: validateCodeExamplesSection(raw.codeExamples, 'Section "codeExamples"'),
    outputUnderstanding: validateParagraphSection(raw.outputUnderstanding, 'Section "outputUnderstanding"'),
    mcqPreparation: validateParagraphSection(raw.mcqPreparation, 'Section "mcqPreparation"'),
  };
}

/**
 * Validate a full stored lesson (metadata + the seven validated sections).
 * Used when reading content back from Neon.
 */
export function validateTopicLesson(raw: unknown): TopicLesson {
  if (!isPlainObject(raw)) {
    throw new TopicContentValidationError("Topic lesson must be an object");
  }
  requireExactKeys(
    raw,
    ["slug", "title", "subjectId", "topicId", "subtopicName", "section", "sections"],
    "Topic lesson"
  );
  const slug = requireNonEmptyString(raw.slug, "Topic lesson.slug");
  const title = requireNonEmptyString(raw.title, "Topic lesson.title");
  const subjectId = requireNonEmptyString(raw.subjectId, "Topic lesson.subjectId");
  const topicId = requireNonEmptyString(raw.topicId, "Topic lesson.topicId");
  const subtopicName = requireNonEmptyString(raw.subtopicName, "Topic lesson.subtopicName");
  const section = requireNonEmptyString(raw.section, "Topic lesson.section");
  if (!isPlainObject(raw.sections)) {
    throw new TopicContentValidationError("Topic lesson.sections must be an object");
  }
  const sections = validateTopicContentSections(raw.sections);
  return { slug, title, subjectId, topicId, subtopicName, section, sections };
}
