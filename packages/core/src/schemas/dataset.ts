import { z } from "zod";

export const datasetRowSchema = z.object({
  label: z.string().trim().min(2).max(80),
  input: z.string().trim().min(1).max(6000),
  expectedOutput: z.string().trim().max(6000).default(""),
  notes: z.string().trim().max(240).default("")
});

export const datasetSchema = z.object({
  name: z.string().trim().min(3).max(80),
  description: z.string().trim().min(8).max(240),
  rows: z.array(datasetRowSchema).min(1).max(128)
});

export const evalRunSchema = z.object({
  datasetId: z.string().cuid(),
  promptId: z.string().cuid(),
  provider: z.string().min(2),
  model: z.string().min(2),
  temperature: z.number().min(0).max(2),
  maxTokens: z.number().min(16).max(8192)
});

export const manualScoreSchema = z.object({
  resultId: z.string().cuid(),
  score: z.number().int().min(1).max(5),
  notes: z.string().trim().max(240).default("")
});

export type DatasetInput = z.infer<typeof datasetSchema>;
export type DatasetRowInput = z.infer<typeof datasetRowSchema>;
export type EvalRunInput = z.infer<typeof evalRunSchema>;
export type ManualScoreInput = z.infer<typeof manualScoreSchema>;
