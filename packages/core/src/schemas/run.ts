import { z } from "zod";

export const runPromptSchema = z.object({
  promptId: z.string().cuid().optional(),
  provider: z.enum(["mock", "openai-compatible", "ollama", "anthropic", "gemini"]),
  model: z.string().trim().min(2).max(120),
  systemPrompt: z.string().trim().max(6000).default(""),
  userPrompt: z.string().trim().min(1).max(12000),
  temperature: z.number().min(0).max(2),
  maxTokens: z.number().min(16).max(8192),
  variables: z.record(z.string(), z.string()).default({}),
  saveRun: z.boolean().default(true)
});

export type RunPromptInput = z.infer<typeof runPromptSchema>;
