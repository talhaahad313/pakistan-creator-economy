import "server-only";
import type { z } from "zod";
import { getAiConfig } from "../env";
import { createAnthropicProvider } from "./anthropic";

/**
 * AI service layer.
 *
 * The rest of the app talks to this interface only (through src/lib/ai/tasks.ts),
 * never to a vendor SDK. To add another provider, implement AiProvider in a new
 * file and register it in `getAiProvider` below; nothing else changes.
 *
 * Configuration comes from environment variables (see .env.example):
 *   AI_PROVIDER  which implementation to use (default "anthropic")
 *   AI_API_KEY   the provider's API key (server-side only)
 *   AI_MODEL     optional model override
 */

export type GenerateRequest<S extends z.ZodType> = {
  /** Standing instructions: role and editorial rules. */
  system: string;
  /** The task and the material to work from. */
  prompt: string;
  /** Shape of the answer. The provider must return JSON matching it. */
  schema: S;
  maxTokens?: number;
};

export interface AiProvider {
  readonly name: string;
  readonly model: string;
  generate<S extends z.ZodType>(request: GenerateRequest<S>): Promise<z.infer<S>>;
}

/** An AI failure with a message that is safe and useful to show an editor. */
export class AiError extends Error {
  constructor(
    message: string,
    readonly kind:
      | "not_configured"
      | "auth"
      | "rate_limit"
      | "refused"
      | "too_long"
      | "bad_output"
      | "unavailable"
      | "insufficient_source" = "unavailable",
  ) {
    super(message);
    this.name = "AiError";
  }
}

export function isAiConfigured(): boolean {
  return getAiConfig().configured;
}

export function getAiProvider(): AiProvider {
  const config = getAiConfig();
  if (!config.configured) {
    throw new AiError(
      "The AI assistant is not configured. Add AI_API_KEY to the environment to enable it.",
      "not_configured",
    );
  }
  switch (config.provider) {
    case "anthropic":
      return createAnthropicProvider({ apiKey: config.apiKey, model: config.model, baseUrl: config.baseUrl });
    default:
      throw new AiError(
        `AI_PROVIDER "${config.provider}" is not supported yet. Supported: anthropic.`,
        "not_configured",
      );
  }
}
