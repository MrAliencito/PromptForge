"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { promptVersionSchema } from "@promptforge/core";
import { Download, GitCompareArrows, RotateCcw, Share2, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { startTransition, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

import {
  createShareSnapshotAction,
  deletePromptAction,
  duplicatePromptAction,
  restorePromptVersionAction,
  updatePromptAction
} from "@/lib/actions/prompts";
import { localizePath } from "@/lib/i18n";

import { CopyButton } from "@/components/ui/copy-button";

import { Badge, Button, Card, Input, Textarea } from "@promptforge/ui";

import { useI18n } from "../providers/i18n-provider";
import { FormField } from "../forms/form-field";
import { FavoriteButton } from "./favorite-button";
import { VersionDiffViewer } from "./version-diff";

const promptWorkbenchSchema = promptVersionSchema.extend({
  summary: z.string().trim().min(8).max(220),
  tags: z.array(z.string().trim().min(1).max(20)).max(8),
  isPublic: z.boolean()
});

interface PromptWorkbenchProps {
  prompt: {
    id: string;
    title: string;
    summary: string;
    systemPrompt: string;
    userPrompt: string;
    tags: string[];
    isPublic: boolean;
    latestVersion: number;
    parameters: {
      temperature: number;
      maxTokens: number;
      topP: number;
    };
    isFavorite: boolean;
    versions: Array<{
      id: string;
      version: number;
      title: string;
      systemPrompt: string;
      userPrompt: string;
      changeNote: string;
      createdAt: Date;
      parameters: {
        temperature: number;
        maxTokens: number;
        topP: number;
      };
    }>;
    runs: Array<{
      id: string;
      model: string;
      provider: string;
      latencyMs: number;
      tokens: number;
      costUsd: number;
      output: string;
      createdAt: Date;
    }>;
    shareSnapshots: Array<{
      id: string;
      slug: string;
      title: string;
      createdAt: Date;
    }>;
  };
}

export function PromptWorkbench({ prompt }: PromptWorkbenchProps) {
  const router = useRouter();
  const { locale, messages } = useI18n();
  const [pending, setPending] = useState(false);
  const [sharePending, setSharePending] = useState(false);
  const [shareForm, setShareForm] = useState({
    title: locale === "es" ? `${prompt.title} snapshot público` : `${prompt.title} public snapshot`,
    summary: prompt.summary,
    excerpt: prompt.userPrompt.slice(0, 320),
    isListed: true
  });
  const form = useForm<z.input<typeof promptWorkbenchSchema>>({
    resolver: zodResolver(promptWorkbenchSchema),
    defaultValues: {
      title: prompt.title,
      summary: prompt.summary,
      systemPrompt: prompt.systemPrompt,
      userPrompt: prompt.userPrompt,
      changeNote: locale === "es" ? "Ajusté la estructura y los ejemplos" : "Tightened structure and examples",
      tags: prompt.tags,
      isPublic: prompt.isPublic,
      parameters: {
        temperature: prompt.parameters.temperature,
        maxTokens: prompt.parameters.maxTokens,
        topP: prompt.parameters.topP
      }
    }
  });

  const latestTwo = prompt.versions.slice(0, 2);

  return (
    <div className="space-y-8">
      <div className="grid gap-6 xl:grid-cols-[1.08fr_0.92fr]">
        <Card className="rounded-[32px]">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <Badge>{prompt.isPublic ? messages.common.public : messages.common.private}</Badge>
                <Badge>v{prompt.latestVersion}</Badge>
              </div>
              <h2 className="mt-4 text-3xl font-semibold text-white">{prompt.title}</h2>
              <p className="mt-3 text-sm leading-7 text-slate-300">{prompt.summary}</p>
            </div>
            <FavoriteButton promptId={prompt.id} initial={prompt.isFavorite} />
          </div>
          <form
            className="space-y-5"
            onSubmit={form.handleSubmit((values) => {
              setPending(true);
              startTransition(async () => {
                const result = await updatePromptAction(prompt.id, values);
                setPending(false);

                if (!result.ok) {
                  toast.error(result.message);
                  return;
                }

                toast.success(result.message);
                router.refresh();
              });
            })}
          >
            <div className="grid gap-4 md:grid-cols-2">
              <FormField label={messages.promptsBoard.title}>
                <Input {...form.register("title")} />
              </FormField>
              <FormField label={messages.promptWorkbench.changeNote}>
                <Input {...form.register("changeNote")} placeholder={messages.promptWorkbench.changeNotePlaceholder} />
              </FormField>
              <div className="md:col-span-2">
                <FormField label={messages.promptsBoard.summary}>
                  <Input {...form.register("summary")} />
                </FormField>
              </div>
              <div className="md:col-span-2">
                <FormField label={messages.promptsBoard.systemPrompt}>
                  <Textarea {...form.register("systemPrompt")} className="prompt-editor" />
                </FormField>
              </div>
              <div className="md:col-span-2">
                <FormField label={messages.promptsBoard.userPrompt}>
                  <Textarea {...form.register("userPrompt")} className="prompt-editor" />
                </FormField>
              </div>
              <FormField label={messages.promptsBoard.tags}>
                <Input
                  value={(form.watch("tags") ?? []).join(", ")}
                  onChange={(event) =>
                    form.setValue(
                      "tags",
                      event.target.value
                        .split(",")
                        .map((tag) => tag.trim())
                        .filter(Boolean)
                    )
                  }
                />
              </FormField>
              <FormField label={messages.promptsBoard.temperature}>
                <Input
                  type="number"
                  step="0.1"
                  value={form.watch("parameters.temperature")}
                  onChange={(event) => form.setValue("parameters.temperature", Number(event.target.value))}
                />
              </FormField>
              <FormField label={messages.promptsBoard.maxTokens}>
                <Input
                  type="number"
                  value={form.watch("parameters.maxTokens")}
                  onChange={(event) => form.setValue("parameters.maxTokens", Number(event.target.value))}
                />
              </FormField>
              <label className="flex items-center gap-3 rounded-[24px] border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-slate-300">
                <input
                  type="checkbox"
                  checked={form.watch("isPublic")}
                  onChange={(event) => form.setValue("isPublic", event.target.checked)}
                />
                {messages.promptWorkbench.publicGallery}
              </label>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button type="submit" disabled={pending}>
                {pending ? messages.promptWorkbench.savingVersion : messages.promptWorkbench.saveVersion}
              </Button>
              <Button
                type="button"
                variant="secondary"
                onClick={() => {
                  startTransition(async () => {
                    const result = await duplicatePromptAction(prompt.id);
                    if (!result.ok) {
                      toast.error(result.message);
                      return;
                    }

                    window.location.assign(localizePath(`/prompts/${result.data?.id}`, locale));
                  });
                }}
              >
                {messages.promptWorkbench.duplicate}
              </Button>
              <Button
                type="button"
                variant="destructive"
                onClick={() => {
                  startTransition(async () => {
                    const result = await deletePromptAction(prompt.id);
                    if (!result.ok) {
                      toast.error(result.message);
                      return;
                    }

                    router.push(localizePath("/prompts", locale));
                    router.refresh();
                  });
                }}
              >
                <Trash2 className="mr-2 size-4" />
                {messages.promptWorkbench.delete}
              </Button>
            </div>
          </form>
        </Card>
        <Card className="rounded-[32px]">
          <h2 className="text-2xl font-semibold text-white">{messages.promptWorkbench.sharingTitle}</h2>
          <p className="mt-3 text-sm leading-7 text-slate-300">{messages.promptWorkbench.sharingDescription}</p>
          <div className="mt-6 space-y-4">
            <CopyButton value={prompt.userPrompt} label={messages.promptWorkbench.copyPrompt} variant="secondary" />
            <CopyButton
              value={JSON.stringify(
                {
                  systemPrompt: prompt.systemPrompt,
                  userPrompt: prompt.userPrompt,
                  parameters: prompt.parameters
                },
                null,
                2
              )}
              label={messages.promptWorkbench.copyPayload}
              variant="secondary"
            />
            <Button
              variant="secondary"
              onClick={async () => {
                const payload = await fetch(`/api/export/prompt/${prompt.id}`).then((response) => response.json());
                await navigator.clipboard.writeText(payload.markdown);
                toast.success(messages.toasts.copiedToClipboard);
              }}
            >
              <Download className="mr-2 size-4" />
              {messages.promptWorkbench.copyMarkdown}
            </Button>
            <div className="rounded-[24px] border border-white/10 bg-white/[0.03] p-4">
              <div className="mb-4 flex items-center gap-3">
                <Share2 className="size-4 text-cyan-200" />
                <span className="text-sm font-medium text-white">{messages.promptWorkbench.snapshotTitle}</span>
              </div>
              <div className="space-y-3">
                <Input value={shareForm.title} onChange={(event) => setShareForm((current) => ({ ...current, title: event.target.value }))} placeholder={messages.promptWorkbench.snapshotTitlePlaceholder} />
                <Input value={shareForm.summary} onChange={(event) => setShareForm((current) => ({ ...current, summary: event.target.value }))} placeholder={messages.promptWorkbench.snapshotSummaryPlaceholder} />
                <Textarea value={shareForm.excerpt} onChange={(event) => setShareForm((current) => ({ ...current, excerpt: event.target.value }))} placeholder={messages.promptWorkbench.snapshotExcerptPlaceholder} />
                <label className="flex items-center gap-3 text-sm text-slate-300">
                  <input type="checkbox" checked={shareForm.isListed} onChange={(event) => setShareForm((current) => ({ ...current, isListed: event.target.checked }))} />
                  {messages.promptWorkbench.includeInGallery}
                </label>
                <Button
                  disabled={sharePending}
                  onClick={() => {
                    setSharePending(true);
                    startTransition(async () => {
                      const result = await createShareSnapshotAction(prompt.id, shareForm);
                      setSharePending(false);

                      if (!result.ok) {
                        toast.error(result.message);
                        return;
                      }

                      toast.success(result.message);
                      router.refresh();
                    });
                  }}
                >
                  {sharePending ? messages.promptWorkbench.snapshotCreating : messages.promptWorkbench.snapshotButton}
                </Button>
              </div>
            </div>
            <div className="space-y-3">
              {prompt.shareSnapshots.map((snapshot) => (
                <div key={snapshot.id} className="rounded-[24px] border border-white/10 bg-white/[0.03] px-4 py-3 text-sm">
                  <div className="font-medium text-white">{snapshot.title}</div>
                  <div className="mt-1 text-slate-400">{localizePath(`/share/${snapshot.slug}`, locale)}</div>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>
      <div className="grid gap-6 xl:grid-cols-[1.08fr_0.92fr]">
        <Card className="rounded-[32px]">
          <div className="mb-6 flex items-center gap-3">
            <GitCompareArrows className="size-5 text-cyan-200" />
            <div>
              <h2 className="text-2xl font-semibold text-white">{messages.promptWorkbench.versionDiffTitle}</h2>
              <p className="text-sm text-slate-400">{messages.promptWorkbench.versionDiffDescription}</p>
            </div>
          </div>
          {latestTwo.length >= 2 ? (
            <VersionDiffViewer previous={latestTwo[1].userPrompt} current={latestTwo[0].userPrompt} />
          ) : (
            <div className="rounded-[24px] border border-dashed border-white/10 p-8 text-sm text-slate-400">
              {messages.promptWorkbench.versionDiffEmpty}
            </div>
          )}
        </Card>
        <Card className="rounded-[32px]">
          <h2 className="text-2xl font-semibold text-white">{messages.promptWorkbench.versionTimelineTitle}</h2>
          <div className="mt-6 space-y-3">
            {prompt.versions.map((version) => (
              <div key={version.id} className="rounded-[24px] border border-white/8 bg-white/[0.03] p-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <div className="text-sm font-medium text-white">v{version.version}</div>
                    <div className="mt-1 text-sm text-slate-400">{version.changeNote}</div>
                  </div>
                  <Button
                    variant="ghost"
                    onClick={() => {
                      startTransition(async () => {
                        const result = await restorePromptVersionAction(prompt.id, version.id);
                        if (!result.ok) {
                          toast.error(result.message);
                          return;
                        }

                        toast.success(result.message);
                        router.refresh();
                      });
                    }}
                  >
                    <RotateCcw className="mr-2 size-4" />
                    {messages.promptWorkbench.restore}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
      <Card className="rounded-[32px]">
        <h2 className="text-2xl font-semibold text-white">{messages.promptWorkbench.runHistoryTitle}</h2>
        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          {prompt.runs.map((run) => (
            <div key={run.id} className="rounded-[24px] border border-white/10 bg-white/[0.03] p-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <div className="font-medium text-white">{run.model}</div>
                  <div className="text-sm text-slate-400">{run.provider}</div>
                </div>
                <div className="text-xs uppercase tracking-[0.16em] text-slate-500">
                  {run.tokens} {messages.common.tokens}
                </div>
              </div>
              <pre className="mt-4 max-h-40 overflow-y-auto whitespace-pre-wrap rounded-2xl border border-white/10 bg-slate-950/50 p-4 font-mono text-xs leading-6 text-slate-300 scrollbar-thin">
                {run.output}
              </pre>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
