import Anthropic from "@anthropic-ai/sdk";

export const DEFAULT_MODEL = "claude-opus-4-7";

let cached: Anthropic | null = null;

/**
 * Returns a singleton Anthropic client, or null if no API key is configured.
 * We return null rather than throwing so the API routes can respond with a
 * clean 500 and a useful message instead of crashing the process.
 */
export function getAnthropicClient(): Anthropic | null {
  if (cached) return cached;

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) return null;

  cached = new Anthropic({ apiKey });
  return cached;
}
