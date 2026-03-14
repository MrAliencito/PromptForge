import { describe, expect, it } from "vitest";

import { bundleToMarkdown, markdownToBundle } from "./markdown";

describe("markdown prompt conversion", () => {
  it("round-trips basic content", () => {
    const markdown = bundleToMarkdown({
      meta: {
        exportedAt: "2026-03-13T00:00:00.000Z",
        formatVersion: "1",
        source: "promptforge"
      },
      prompt: {
        title: "Prompt title",
        summary: "Useful summary",
        systemPrompt: "system",
        userPrompt: "user",
        tags: ["sales"],
        parameters: {
          temperature: 0.7,
          maxTokens: 512
        }
      },
      history: []
    });

    expect(markdown).toContain("# Prompt title");
    expect(markdownToBundle(markdown).prompt.userPrompt).toContain("user");
  });
});
