import { estimateCost } from "../../utils/cost";

import type { ProviderAdapter, ProviderExecutionInput, ProviderExecutionResult } from "../types";

async function requestOllama(input: ProviderExecutionInput, baseUrl: string): Promise<ProviderExecutionResult> {
  const startedAt = Date.now();
  const response = await fetch(`${baseUrl.replace(/\/$/, "")}/api/generate`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model: input.model,
      prompt: `${input.systemPrompt ? `System: ${input.systemPrompt}\n\n` : ""}${input.userPrompt}`,
      options: {
        temperature: input.temperature,
        num_predict: input.maxTokens
      },
      stream: false
    })
  });

  if (!response.ok) {
    throw new Error(`Ollama provider error (${response.status})`);
  }

  const payload = (await response.json()) as { response?: string };
  const output = payload.response?.trim() ?? "No output returned.";

  return {
    output,
    latencyMs: Date.now() - startedAt,
    usage: estimateCost(input.model, `${input.systemPrompt ?? ""}\n${input.userPrompt}`, output)
  };
}

export const ollamaAdapter: ProviderAdapter = {
  key: "ollama",
  label: "Ollama",
  description: "Connects to local models running on your machine.",
  models: [
    {
      id: "llama3.2",
      label: "Llama 3.2",
      family: "Local",
      contextWindow: 128000,
      latencyProfile: "balanced"
    },
    {
      id: "mistral",
      label: "Mistral",
      family: "Local",
      contextWindow: 32000,
      latencyProfile: "fast"
    }
  ],
  requiresKey: false,
  isConfigured(config) {
    return Boolean(config.ollamaBaseUrl);
  },
  async execute(input, config) {
    if (!config.ollamaBaseUrl) {
      throw new Error("Ollama adapter requires OLLAMA_BASE_URL.");
    }

    return requestOllama(input, config.ollamaBaseUrl);
  }
};
