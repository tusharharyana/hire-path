/**
 * Thin server-side client for the OpenRouter chat completions API.
 * The API key is read from the server environment and is never exposed
 * to the browser.
 */
import {
  getOpenRouterApiKey,
  getOpenRouterMaxTokens,
  getOpenRouterTimeoutMs,
  OPENROUTER_API_BASE,
} from "@/lib/openrouter-config";
import { TopicContentConfigError } from "@/lib/topic-content-errors";

export interface OpenRouterMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

export class OpenRouterRequestError extends Error {
  status?: number;
  constructor(message: string, status?: number) {
    super(message);
    this.name = "OpenRouterRequestError";
    this.status = status;
  }
}

interface OpenRouterChatResponse {
  choices?: { message?: { content?: unknown } }[];
}

export async function callOpenRouterChat(
  model: string,
  messages: OpenRouterMessage[]
): Promise<string> {
  let apiKey: string;
  try {
    apiKey = getOpenRouterApiKey();
  } catch (err) {
    throw err instanceof TopicContentConfigError
      ? err
      : new TopicContentConfigError("OPENROUTER_API_KEY is not set");
  }

  let response: Response;
  try {
    response = await fetch(`${OPENROUTER_API_BASE}/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        messages,
        temperature: 0,
        max_tokens: getOpenRouterMaxTokens(),
      }),
      signal: AbortSignal.timeout(getOpenRouterTimeoutMs()),
    });
  } catch (err) {
    if (err instanceof DOMException && (err.name === "TimeoutError" || err.name === "AbortError")) {
      throw new OpenRouterRequestError("Model request timed out");
    }
    throw new OpenRouterRequestError("Model request failed");
  }

  if (!response.ok) {
    let detail = "";
    try {
      const body = (await response.json()) as { error?: { message?: unknown } };
      if (body && typeof body.error?.message === "string") {
        detail = body.error.message;
      }
    } catch {
      // ignore body parsing errors
    }
    if (response.status === 429) {
      throw new OpenRouterRequestError("Model rate limit reached (HTTP 429)");
    }
    if (response.status === 404) {
      throw new OpenRouterRequestError(`Model "${model}" is not available`);
    }
    throw new OpenRouterRequestError(
      `Model request failed with status ${response.status}${detail ? `: ${detail}` : ""}`
    );
  }

  let data: OpenRouterChatResponse;
  try {
    data = (await response.json()) as OpenRouterChatResponse;
  } catch {
    throw new OpenRouterRequestError("Model returned an invalid response");
  }
  const content = data.choices?.[0]?.message?.content;
  if (typeof content !== "string" || content.length === 0) {
    throw new OpenRouterRequestError("Model returned no content");
  }
  return content;
}
