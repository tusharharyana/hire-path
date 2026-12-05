/**
 * Configuration for the AI-generated topic content feature.
 *
 * Scope (phase 1): AI-generated content is enabled for exactly one topic:
 * the "Big O Notation" lesson (slug: "big-o-notation").
 * All other topics keep their existing static behavior.
 */
import { allLessons } from "@/data/topic-lessons";
import { hackerRankSubjectById } from "@/data/hackerrank-syllabus";

export interface TopicContentIdentity {
  subjectId: string;
  unitId: string;
  topicSlug: string;
}

/** Slugs of the lessons that are enabled for AI-generated content. */
export const AI_ENABLED_TOPIC_SLUGS: readonly string[] = ["big-o-notation"];

export function isAiTopicEnabled(topicSlug: string): boolean {
  return AI_ENABLED_TOPIC_SLUGS.includes(topicSlug);
}

export function getAiTopicIdentity(
  subjectId: string,
  lesson: { slug: string; topicId: string }
): TopicContentIdentity | null {
  if (!isAiTopicEnabled(lesson.slug)) return null;
  const subject = hackerRankSubjectById[subjectId];
  if (!subject) return null;
  for (const unit of subject.units) {
    for (const topic of unit.topics) {
      if (topic.id === lesson.topicId) {
        return { subjectId, unitId: unit.id, topicSlug: lesson.slug };
      }
    }
  }
  return null;
}

/**
 * Resolve an identity from request query params
 * (subjectId, unitId, topicSlug). Returns null when the topic is not
 * enabled for AI content or the params do not match.
 */
export function resolveAiTopicIdentity(params: {
  subjectId?: string | null;
  unitId?: string | null;
  topicSlug?: string | null;
}): TopicContentIdentity | null {
  const topicSlug = params.topicSlug ?? "";
  if (!isAiTopicEnabled(topicSlug)) return null;
  const lesson = allLessons.find((l) => l.slug === topicSlug);
  if (!lesson) return null;
  if (params.subjectId && params.subjectId !== lesson.subjectId) return null;
  const identity = getAiTopicIdentity(lesson.subjectId, lesson);
  if (!identity) return null;
  if (params.unitId && params.unitId !== identity.unitId) return null;
  return identity;
}

/** Cache key used for the browser IndexedDB cache. */
export function getTopicContentCacheKey(identity: TopicContentIdentity): string {
  return `${identity.subjectId}:${identity.unitId}:${identity.topicSlug}`;
}
