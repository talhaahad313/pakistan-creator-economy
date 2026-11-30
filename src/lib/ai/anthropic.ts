import "server-only";
import Anthropic from "@anthropic-ai/sdk";
import { betaZodOutputFormat } from "@anthropic-ai/sdk/helpers/beta/zod";
import type { z } from "zod";
import { AiError, type AiProvider, type GenerateRequest } from "./provider";

/** Used when AI_MODEL is not set. */
export const DEFAULT_ANTHROPIC_MODEL = "claude-opus-5-5";

/**
 * Models that accept the server-side `fallbacks` parameter. With it, a request
 * the safety classifiers decline is retried on a fallback model inside the
 * same API call instead of simply failing.
 */
const FALLBACK_CAPABLE = new Set([
  "claude-fable-5-2",
  "claude-fable-5-1",
  "claude-opus-5-5",
  "claude-opus-5",
  "claude-sonnet-5-5",
]);

export function createAnthropicProvider(options: {
  apiKey: string;
  model?: string;
  baseUrl?: string;
}): AiProvider {
  const model = options.model || DEFAULT_ANTHROPIC_MODEL;
  const client = new Anthropic({
    apiKey: options.apiKey,
    baseURL: options.baseUrl || undefined,
    timeout: 240_000, // milliseconds
    maxRetries: 1,
  });

  return {
    name: "anthropic",
    model,

    async generate<S extends z.ZodType>(request: GenerateRequest<S>): Promise<z.infer<S>> {
      const useFallbacks = FALLBACK_CAPABLE.has(model);

      try {
        const response = await client.beta.messages.parse({
          model,
          max_tokens: request.maxTokens ?? 16000,
          system: request.system,
          messages: [{ role: "user", content: request.prompt }],
          output_config: {
            // Editorial summarising and drafting: thorough enough to be
            // accurate without the latency of the highest settings.
            effort: "medium",
            format: betaZodOutputFormat(request.schema),
          },
          ...(useFallbacks
            ? { betas: ["server-side-fallback-2026-07-01" as const], fallbacks: "default" as const }
            : {}),
        });

        if (response.stop_reason === "refusal") {
          throw new AiError(
            "The AI model declined this request. Check the source material and try again, or write this part by hand.",
            "refused",
          );
        }
        if (response.stop_reason === "max_tokens") {
          throw new AiError(
            "The AI response was cut off because it was too long. Try a shorter source or ask for less.",
            "too_long",
          );
        }
        if (response.parsed_output == null) {
          throw new AiError("The AI returned an answer in an unexpected format. Please try again.", "bad_output");
        }
        return response.parsed_output as z.infer<S>;
      } catch (error) {
        if (error instanceof AiError) throw error;
        // Most specific first. Never surface raw provider messages or keys.
        if (error instanceof Anthropic.AuthenticationError || error instanceof Anthropic.PermissionDeniedError) {
          throw new AiError("The AI API key was rejected. Check AI_API_KEY in the environment.", "auth");
        }
        if (error instanceof Anthropic.NotFoundError) {
          throw new AiError(`The AI model "${model}" was not found. Check AI_MODEL in the environment.`, "not_configured");
        }
        if (error instanceof Anthropic.RateLimitError) {
          throw new AiError("The AI service is rate limited right now. Wait a minute and try again.", "rate_limit");
        }
        if (error instanceof Anthropic.BadRequestError) {
          console.error("[ai] bad request:", error.message);
          throw new AiError(
            "The AI service rejected the request. The source may be too long, or the configured model may not support this feature.",
            "too_long",
          );
        }
        if (error instanceof Anthropic.APIConnectionError) {
          throw new AiError("Could not reach the AI service. Check your connection and try again.", "unavailable");
        }
        if (error instanceof Anthropic.APIError) {
          console.error("[ai] api error:", error.status, error.message);
          throw new AiError("The AI service had a problem. Please try again shortly.", "unavailable");
        }
        console.error("[ai] unexpected error:", error);
        throw new AiError("The AI assistant failed unexpectedly. Please try again.", "unavailable");
      }
    },
  };
}
