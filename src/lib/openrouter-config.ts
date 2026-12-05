/**
 * OpenRouter model configuration.
 *
 * - OPENROUTER_MODEL (required): primary model, e.g. "openai/gpt-4o-mini"
 * - OPENROUTER_FALLBACK_MODELS (optional): comma-separated list of fallback
 *   model identifiers tried in order after the primary model.
 *
 * The model list is resolved on every request so changes to the
 * environment take effect without code changes.
 */
import { TopicContentConfigError } from "@/lib/topic-content-errors";

export const OPENROUTER_API_BASE = "https://openrouter.ai/api/v1";

/** Default request timeout for a single model call. */
export const OPENROUTER_TIMEOUT_MS = 180_000;

/** Resolves the request timeout, allowing OPENROUTER_TIMEOUT_MS to override. */
export function getOpenRouterTimeoutMs(): number {
  const raw = process.env.OPENROUTER_TIMEOUT_MS;
  const parsed = raw ? Number(raw) : NaN;
  return Number.isFinite(parsed) && parsed > 0 ? parsed : OPENROUTER_TIMEOUT_MS;
}

/** Max tokens for a model response (override with OPENROUTER_MAX_TOKENS). */
export function getOpenRouterMaxTokens(): number {
  const raw = process.env.OPENROUTER_MAX_TOKENS;
  const parsed = raw ? Number(raw) : NaN;
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 32000;
}

export function getOpenRouterApiKey(): string {
  const key = process.env.OPENROUTER_API_KEY;
  if (!key || key.trim().length === 0) {
    throw new TopicContentConfigError("OPENROUTER_API_KEY is not set");
  }
  return key;
}

export function getModelChain(): string[] {
  const primary = process.env.OPENROUTER_MODEL;
  if (!primary || primary.trim().length === 0) {
    throw new TopicContentConfigError("OPENROUTER_MODEL is not set");
  }
  const chain: string[] = [primary.trim()];
  const rawFallbacks = process.env.OPENROUTER_FALLBACK_MODELS ?? "";
  for (const part of rawFallbacks.split(",")) {
    const model = part.trim();
    if (model && !chain.includes(model)) {
      chain.push(model);
    }
  }
  return chain;
}
