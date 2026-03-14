import type { CostBreakdown } from "@promptforge/types";

export interface ProviderModel {
  id: string;
  label: string;
  family: string;
  contextWindow: number;
  latencyProfile: "fast" | "balanced" | "quality";
  requiresKey?: boolean;
}

export interface ProviderExecutionInput {
  systemPrompt?: string;
  userPrompt: string;
  model: string;
  temperature: number;
  maxTokens: number;
  variables?: Record<string, string>;
}

export interface ProviderExecutionResult {
  output: string;
  reasoning?: string;
  latencyMs: number;
  usage: CostBreakdown;
}

export interface ProviderConfig {
  openAiBaseUrl?: string;
  openAiApiKey?: string;
  ollamaBaseUrl?: string;
  anthropicApiKey?: string;
  geminiApiKey?: string;
}

export interface ProviderAdapter {
  key: "mock" | "openai-compatible" | "ollama" | "anthropic" | "gemini";
  label: string;
  description: string;
  models: ProviderModel[];
  requiresKey: boolean;
  isConfigured(config: ProviderConfig): boolean;
  execute(input: ProviderExecutionInput, config: ProviderConfig): Promise<ProviderExecutionResult>;
}
