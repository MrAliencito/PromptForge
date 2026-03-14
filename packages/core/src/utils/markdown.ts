import type { ExportedPromptBundle } from "@promptforge/types";

export function bundleToMarkdown(bundle: ExportedPromptBundle) {
  const tags = bundle.prompt.tags.map((tag) => `\`${tag}\``).join(" ");
  const history = bundle.history.map((item) => `- v${item.version} · ${item.createdAt} · ${item.note}`).join("\n");

  return [
    `# ${bundle.prompt.title}`,
    "",
    bundle.prompt.summary,
    "",
    `Tags: ${tags || "none"}`,
    "",
    "## System Prompt",
    "",
    "```txt",
    bundle.prompt.systemPrompt,
    "```",
    "",
    "## User Prompt",
    "",
    "```txt",
    bundle.prompt.userPrompt,
    "```",
    "",
    "## Parameters",
    "",
    `- temperature: ${bundle.prompt.parameters.temperature}`,
    `- maxTokens: ${bundle.prompt.parameters.maxTokens}`,
    "",
    "## History",
    "",
    history || "- initial"
  ].join("\n");
}

export function markdownToBundle(markdown: string): ExportedPromptBundle {
  const title = markdown.match(/^# (.+)$/m)?.[1] ?? "Imported prompt";
  const summary = markdown.split("\n").slice(2, 5).join(" ").trim();
  const systemPrompt = markdown.match(/## System Prompt[\s\S]*?```txt\n([\s\S]*?)\n```/)?.[1] ?? "";
  const userPrompt = markdown.match(/## User Prompt[\s\S]*?```txt\n([\s\S]*?)\n```/)?.[1] ?? "";

  return {
    meta: {
      exportedAt: new Date().toISOString(),
      formatVersion: "1",
      source: "promptforge"
    },
    prompt: {
      title,
      summary,
      systemPrompt,
      userPrompt,
      tags: [],
      parameters: {
        temperature: 0.7,
        maxTokens: 512
      }
    },
    history: []
  };
}
