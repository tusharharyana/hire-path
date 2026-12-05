/**
 * Central content store for AI-generated topic content (Neon PostgreSQL).
 *
 * Concurrency: a PostgreSQL advisory transaction lock (keyed on the topic
 * identity) is held while the content is generated, so simultaneous requests
 * for the same topic produce exactly one AI generation. Waiting requests
 * acquire the lock after the first one commits and then read the stored row.
 */
import { allLessons } from "@/data/topic-lessons";
import type { TopicLesson } from "@/data/topic-lessons";
import type { PoolClient } from "pg";
import { getDbClient, withDbClient } from "@/lib/db";
import type { TopicContentIdentity } from "@/lib/topic-content-config";
import {
  validateTopicContentSections,
  validateTopicLesson,
} from "@/lib/topic-content-schema";
import { TopicContentGenerationError, TopicContentValidationError } from "@/lib/topic-content-errors";
import { buildTopicContentPrompt, TOPIC_CONTENT_PROMPT_VERSION } from "@/lib/topic-content-prompt";
import { getModelChain } from "@/lib/openrouter-config";
import { callOpenRouterChat } from "@/lib/openrouter-client";

export interface StoredTopicContent {
  content: TopicLesson;
  model: string;
}

function lockKey(identity: TopicContentIdentity): string {
  return `topic_content:${identity.subjectId}:${identity.unitId}:${identity.topicSlug}`;
}

function findBaseLesson(identity: TopicContentIdentity): TopicLesson {
  const lesson = allLessons.find((l) => l.slug === identity.topicSlug);
  if (!lesson) {
    throw new TopicContentValidationError(`No static lesson found for topic "${identity.topicSlug}"`);
  }
  return lesson;
}

function extractJson(text: string): string {
  const start = text.indexOf("{");
  const end = text.lastIndexOf("}");
  if (start === -1 || end === -1 || end < start) {
    throw new TopicContentValidationError("Model output does not contain a JSON object");
  }
  return text.slice(start, end + 1);
}

async function findContentWithClient(
  client: PoolClient,
  identity: TopicContentIdentity
): Promise<StoredTopicContent | null> {
  const result = await client.query(
    "SELECT content, model FROM topic_contents WHERE subject_slug = $1 AND unit_slug = $2 AND topic_slug = $3",
    [identity.subjectId, identity.unitId, identity.topicSlug]
  );
  if (result.rowCount === 0 || result.rows.length === 0) return null;
  const row = result.rows[0] as { content: unknown; model: string };
  // Stored content must be a valid TopicLesson; otherwise treat as missing.
  let content: TopicLesson;
  try {
    content = validateTopicLesson(row.content);
  } catch (err) {
    if (err instanceof TopicContentValidationError) {
      console.warn(
        `[topic-content] stored content for topic "${identity.topicSlug}" is invalid; regenerating.`
      );
      return null;
    }
    throw err;
  }
  return { content, model: row.model };
}

async function findContent(identity: TopicContentIdentity): Promise<StoredTopicContent | null> {
  return withDbClient((client) => findContentWithClient(client, identity));
}

async function generateTopicContent(identity: TopicContentIdentity): Promise<StoredTopicContent> {
  const models = getModelChain();
  for (const model of models) {
    try {
      const prompt = buildTopicContentPrompt(identity);
      const raw = await callOpenRouterChat(model, [
        { role: "system", content: prompt.system },
        { role: "user", content: prompt.user },
      ]);
      let parsed: unknown;
      try {
        parsed = JSON.parse(extractJson(raw));
      } catch (err) {
        throw new TopicContentValidationError(
          `Model "${model}" output is not valid JSON: ${err instanceof Error ? err.message : String(err)}`
        );
      }
      const sections = validateTopicContentSections(parsed);
      const baseLesson = findBaseLesson(identity);
      return { content: { ...baseLesson, sections }, model };
    } catch (err) {
      console.error(
        `[topic-content] model "${model}" failed: ${err instanceof Error ? err.message : String(err)}`
      );
    }
  }
  throw new TopicContentGenerationError("All configured OpenRouter models failed");
}

async function insertContentWithClient(
  client: PoolClient,
  identity: TopicContentIdentity,
  content: TopicLesson,
  model: string
): Promise<void> {
  await client.query(
    `INSERT INTO topic_contents (subject_slug, unit_slug, topic_slug, content, model, prompt_version)
     VALUES ($1, $2, $3, $4::jsonb, $5, $6)
     ON CONFLICT (subject_slug, unit_slug, topic_slug)
     DO UPDATE SET content = EXCLUDED.content, model = EXCLUDED.model, prompt_version = EXCLUDED.prompt_version, updated_at = now()`,
    [identity.subjectId, identity.unitId, identity.topicSlug, JSON.stringify(content), model, TOPIC_CONTENT_PROMPT_VERSION]
  );
}

export async function getOrGenerateTopicContent(
  identity: TopicContentIdentity
): Promise<StoredTopicContent> {
  // Fast path: content may already exist in the central database.
  const existing = await findContent(identity);
  if (existing) return existing;

  // Slow path: acquire the advisory lock, then (re-)check, generate, and save.
  const client = await getDbClient();
  try {
    await client.query("BEGIN");
    try {
      await client.query("SET LOCAL lock_timeout = '120s'");
      try {
        await client.query("SELECT pg_advisory_xact_lock(hashtextextended($1, 0))", [
          lockKey(identity),
        ]);
      } catch {
        // Lock wait timed out (or the transaction was aborted).
        // Roll back and check whether another request finished the job.
        try {
          await client.query("ROLLBACK");
        } catch {
          // ignore rollback errors
        }
        const row = await findContent(identity);
        if (row) return row;
        throw new TopicContentGenerationError(
          "Content generation is still in progress. Please try again in a moment."
        );
      }

      // Re-check under the lock: another request may have finished meanwhile.
      const existingUnderLock = await findContentWithClient(client, identity);
      if (existingUnderLock) {
        await client.query("COMMIT");
        return existingUnderLock;
      }

      const generated = await generateTopicContent(identity);
      await insertContentWithClient(client, identity, generated.content, generated.model);
      await client.query("COMMIT");
      return generated;
    } catch (err) {
      try {
        await client.query("ROLLBACK");
      } catch {
        // ignore rollback errors
      }
      throw err;
    }
  } finally {
    client.release();
  }
}
