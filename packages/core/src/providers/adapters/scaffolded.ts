import type { ProviderAdapter } from "../types";

function createScaffoldedAdapter(
  key: "anthropic" | "gemini",
  label: string,
  description: string
): ProviderAdapter {
  return {
    key,
    label,
    description,
    models: [],
    requiresKey: true,
    isConfigured() {
      return false;
    },
    async execute() {
      throw new Error(`${label} adapter is scaffolded but not configured yet.`);
    }
  };
}

export const anthropicAdapter = createScaffoldedAdapter(
  "anthropic",
  "Anthropic",
  "Adapter contract is wired and ready for future provider-specific requests."
);

export const geminiAdapter = createScaffoldedAdapter(
  "gemini",
  "Gemini",
  "Adapter contract is wired and ready for future provider-specific requests."
);
