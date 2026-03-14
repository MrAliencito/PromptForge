import { estimateCost } from "../../utils/cost";

import type { ProviderAdapter, ProviderExecutionInput, ProviderExecutionResult } from "../types";

async function requestOpenAiCompatible(
  input: ProviderExecutionInput,
  baseUrl: string,
  apiKey: string
): Promise<ProviderExecutionResult> {
  const startedAt = Date.now();
  const response = await fetch(`${baseUrl.replace(/\/$/, "")}/chat/completions`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model: input.model,
      temperature: input.temperature,
      max_tokens: input.maxTokens,
      messages: [
        input.systemPrompt ? { role: "system", content: input.systemPrompt } : null,
        { role: "user", content: input.userPrompt }
      ].filter(Boolean)
    })
  });

  if (!response.ok) {
    throw new Error(`OpenAI-compatible provider error (${response.status})`);
  }

  const payload = (await response.json()) as {
    choices?: Array<{ message?: { content?: string } }>;
  };
  const output = payload.choices?.[0]?.message?.content?.trim() ?? "No output returned.";

  return {
    output,
    latencyMs: Date.now() - startedAt,
    usage: estimateCost(input.model, `${input.systemPrompt ?? ""}\n${input.userPrompt}`, output)
  };
}

export const openAiCompatibleAdapter: ProviderAdapter = {
  key: "openai-compatible",
  label: "OpenAI-compatible",
  description: "Works with any compatible chat completion API base URL.",
  models: [
    {
      id: "gpt-4.1-mini",
      label: "GPT-4.1 mini",
      family: "OpenAI",
      contextWindow: 128000,
      latencyProfile: "balanced",
      requiresKey: true
    },
    {
      id: "gpt-4o-mini",
      label: "GPT-4o mini",
      family: "OpenAI",
      contextWindow: 128000,
      latencyProfile: "fast",
      requiresKey: true
    }
  ],
  requiresKey: true,
  isConfigured(config) {
    return Boolean(config.openAiBaseUrl && config.openAiApiKey);
  },
  async execute(input, config) {
    if (!config.openAiBaseUrl || !config.openAiApiKey) {
      throw new Error("OpenAI-compatible adapter requires OPENAI_BASE_URL and OPENAI_API_KEY.");
    }

    return requestOpenAiCompatible(input, config.openAiBaseUrl, config.openAiApiKey);
  }
};
