import type { CostBreakdown } from "@promptforge/types";

const pricingTable: Record<
  string,
  {
    input: number;
    output: number;
  }
> = {
  "gpt-4.1-mini": { input: 0.0004, output: 0.0016 },
  "gpt-4o-mini": { input: 0.00015, output: 0.0006 },
  "llama3.2": { input: 0, output: 0 },
  "mock-synth": { input: 0, output: 0 }
};

export function estimateTokens(input: string) {
  return Math.max(1, Math.ceil(input.length / 4));
}

export function estimateCost(model: string, prompt: string, output: string): CostBreakdown {
  const inputTokens = estimateTokens(prompt);
  const outputTokens = estimateTokens(output);
  const pricing = pricingTable[model] ?? { input: 0, output: 0 };
  const estimatedCostUsd = Number(
    ((inputTokens / 1000) * pricing.input + (outputTokens / 1000) * pricing.output).toFixed(6)
  );

  return {
    tokens: inputTokens + outputTokens,
    inputTokens,
    outputTokens,
    estimatedCostUsd
  };
}
