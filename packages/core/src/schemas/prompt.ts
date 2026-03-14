import { z } from "zod";

export const promptParametersSchema = z.object({
  temperature: z.number().min(0).max(2),
  maxTokens: z.number().min(16).max(8192),
  topP: z.number().min(0).max(1).default(1)
});

export const projectSchema = z.object({
  name: z.string().trim().min(2).max(80),
  description: z.string().trim().min(8).max(240),
  color: z.string().trim().min(3).max(24).regex(/^[a-z0-9-]+$/),
  icon: z.string().trim().min(2).max(40).regex(/^[a-z0-9-]+$/)
});

export const collectionSchema = z.object({
  name: z.string().trim().min(2).max(80),
  description: z.string().trim().min(8).max(240),
  icon: z.string().trim().min(2).max(40).regex(/^[a-z0-9-]+$/),
  projectId: z.string().cuid().optional()
});

export const promptSchema = z.object({
  title: z.string().trim().min(3).max(80),
  summary: z.string().trim().min(8).max(220),
  systemPrompt: z.string().trim().max(6000).default(""),
  userPrompt: z.string().trim().min(10).max(12000),
  tags: z.array(z.string().trim().min(1).max(20)).max(8),
  projectId: z.string().cuid().optional(),
  collectionId: z.string().cuid().optional(),
  isPublic: z.boolean().default(false),
  parameters: promptParametersSchema
});

export const promptVersionSchema = z.object({
  title: z.string().trim().min(3).max(80),
  systemPrompt: z.string().trim().max(6000).default(""),
  userPrompt: z.string().trim().min(10).max(12000),
  changeNote: z.string().trim().min(3).max(140),
  parameters: promptParametersSchema
});

export const shareSnapshotSchema = z.object({
  title: z.string().trim().min(3).max(80),
  summary: z.string().trim().min(8).max(220),
  excerpt: z.string().trim().min(16).max(1200),
  isListed: z.boolean().default(true)
});

export const reportSchema = z.object({
  reason: z.string().trim().min(8).max(240)
});

export type ProjectInput = z.infer<typeof projectSchema>;
export type CollectionInput = z.infer<typeof collectionSchema>;
export type PromptInput = z.infer<typeof promptSchema>;
export type PromptVersionInput = z.infer<typeof promptVersionSchema>;
export type ShareSnapshotInput = z.infer<typeof shareSnapshotSchema>;
export type ReportInput = z.infer<typeof reportSchema>;
