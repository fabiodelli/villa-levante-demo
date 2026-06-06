import { anthropic } from "@ai-sdk/anthropic"
import { openai } from "@ai-sdk/openai"

/**
 * Modello primario: Claude Haiku 4.5
 */
export const primaryModel = anthropic("claude-haiku-4-5-20251001")

/**
 * Modello fallback: GPT-4o-mini
 */
export const fallbackModel = openai("gpt-4o-mini")

/**
 * Nomi modelli per il logging nel DB
 */
export const MODEL_NAMES = {
  primary: "claude-haiku-4-5",
  fallback: "gpt-4o-mini",
} as const

export type ModelName = (typeof MODEL_NAMES)[keyof typeof MODEL_NAMES]
