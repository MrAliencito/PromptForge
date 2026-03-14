export type PromptVisibility = "private" | "unlisted" | "public";

export type ActivityKind =
  | "prompt.created"
  | "prompt.updated"
  | "prompt.shared"
  | "run.completed"
  | "eval.completed"
  | "dataset.created"
  | "user.joined";

export interface NavigationItem {
  href: string;
  label: string;
  description: string;
}

export interface ModelDescriptor {
  id: string;
  provider: string;
  label: string;
  family: string;
  contextWindow: number;
  inputCostPer1k?: number;
  outputCostPer1k?: number;
  latencyProfile: "fast" | "balanced" | "quality";
  requiresKey?: boolean;
}

export interface PromptSummary {
  id: string;
  title: string;
  slug: string;
  summary: string;
  tags: string[];
  projectName?: string;
  isFavorite?: boolean;
  isPublic: boolean;
  updatedAt: string;
  latestVersion: number;
}

export interface VersionDiffLine {
  kind: "added" | "removed" | "unchanged";
  content: string;
}

export interface CostBreakdown {
  tokens: number;
  inputTokens: number;
  outputTokens: number;
  estimatedCostUsd: number;
}

export interface ExportedPromptBundle {
  meta: {
    exportedAt: string;
    formatVersion: "1";
    source: "promptforge";
  };
  prompt: {
    title: string;
    summary: string;
    systemPrompt: string;
    userPrompt: string;
    tags: string[];
    parameters: {
      temperature: number;
      maxTokens: number;
    };
  };
  history: Array<{
    version: number;
    note: string;
    createdAt: string;
  }>;
}
