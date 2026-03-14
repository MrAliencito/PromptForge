import { anthropicAdapter, geminiAdapter } from "./adapters/scaffolded";
import { mockAdapter } from "./adapters/mock";
import { ollamaAdapter } from "./adapters/ollama";
import { openAiCompatibleAdapter } from "./adapters/openai-compatible";
import type { ProviderAdapter, ProviderConfig, ProviderExecutionInput } from "./types";

export * from "./types";

export const providerRegistry: Record<string, ProviderAdapter> = {
  [mockAdapter.key]: mockAdapter,
  [openAiCompatibleAdapter.key]: openAiCompatibleAdapter,
  [ollamaAdapter.key]: ollamaAdapter,
  [anthropicAdapter.key]: anthropicAdapter,
  [geminiAdapter.key]: geminiAdapter
};

export function listProviderOptions() {
  return Object.values(providerRegistry).map((provider) => ({
    key: provider.key,
    label: provider.label,
    description: provider.description,
    models: provider.models
  }));
}

export async function executeProviderRun(
  providerKey: keyof typeof providerRegistry,
  input: ProviderExecutionInput,
  config: ProviderConfig
) {
  const provider = providerRegistry[providerKey];

  if (!provider) {
    throw new Error(`Unknown provider: ${providerKey}`);
  }

  return provider.execute(input, config);
}
