import { resolveAiTopicIdentity } from "@/lib/topic-content-config";
import { getOrGenerateTopicContent } from "@/lib/topic-content-store";
import {
  TopicContentConfigError,
  TopicContentDbError,
  TopicContentGenerationError,
  TopicContentValidationError,
} from "@/lib/topic-content-errors";

/**
 * GET /api/topic-content?subjectId=...&unitId=...&topicSlug=...
 *
 * Returns the centrally stored (Neon) content for an AI-enabled topic.
 * If missing, content is generated via OpenRouter (with model fallbacks)
 * and saved. Only AI-enabled topics are accepted.
 */
export async function GET(request: Request) {
  const url = new URL(request.url);
  const identity = resolveAiTopicIdentity({
    subjectId: url.searchParams.get("subjectId"),
    unitId: url.searchParams.get("unitId"),
    topicSlug: url.searchParams.get("topicSlug"),
  });

  if (!identity) {
    return Response.json({ error: "Topic not found." }, { status: 404 });
  }

  try {
    const result = await getOrGenerateTopicContent(identity);
    return Response.json({ content: result.content });
  } catch (err) {
    console.error(
      "[topic-content] failed to load content:",
      err instanceof Error ? err.message : err
    );
    if (err instanceof TopicContentConfigError) {
      return Response.json(
        { error: "The AI content service is not configured (missing environment variables)." },
        { status: 503 }
      );
    }
    if (err instanceof TopicContentGenerationError) {
      return Response.json(
        { error: "Sorry, we could not generate the content right now. Please try again later." },
        { status: 502 }
      );
    }
    if (err instanceof TopicContentDbError) {
      return Response.json(
        { error: "We could not reach the content database. Please try again later." },
        { status: 500 }
      );
    }
    if (err instanceof TopicContentValidationError) {
      return Response.json({ error: "The stored content is invalid." }, { status: 500 });
    }
    return Response.json({ error: "Something went wrong while loading content." }, { status: 500 });
  }
}
