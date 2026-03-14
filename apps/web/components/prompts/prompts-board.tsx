"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { promptSchema } from "@promptforge/core";
import { Eye, Plus, Search } from "lucide-react";
import Link from "next/link";
import { startTransition, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import type { z } from "zod";

import { createPromptAction } from "@/lib/actions/prompts";
import { localizePath } from "@/lib/i18n";
import { formatRelativeDate } from "@/lib/utils";

import { FormField } from "@/components/forms/form-field";
import { FavoriteButton } from "@/components/prompts/favorite-button";
import { useI18n } from "@/components/providers/i18n-provider";

import { Badge, Button, Card, EmptyState, Input, Textarea } from "@promptforge/ui";

type PromptListItem = {
  id: string;
  title: string;
  slug: string;
  summary: string;
  tags: string[];
  project?: { name: string } | null;
  collection?: { name: string } | null;
  isPublic: boolean;
  isFavorite: boolean;
  latestVersion: number;
  updatedAt: string | Date;
  runs: Array<{ model: string }>;
};

interface PromptsBoardProps {
  prompts: PromptListItem[];
  projects: Array<{ id: string; name: string }>;
  collections: Array<{ id: string; name: string }>;
}

export function PromptsBoard({ prompts, projects, collections }: PromptsBoardProps) {
  const { locale, messages, t } = useI18n();
  const [query, setQuery] = useState("");
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [pending, setPending] = useState(false);
  const form = useForm<z.input<typeof promptSchema>>({
    resolver: zodResolver(promptSchema),
    defaultValues: {
      title: "",
      summary: "",
      systemPrompt: locale === "es" ? "Eres una asistente de IA precisa, clara y elegante." : "You are a precise and elegant AI assistant.",
      userPrompt: "",
      tags: [locale === "es" ? "produccion" : "production"],
      projectId: undefined,
      collectionId: undefined,
      isPublic: false,
      parameters: {
        temperature: 0.7,
        maxTokens: 512,
        topP: 1
      }
    }
  });

  const filtered = useMemo(() => {
    return prompts.filter((prompt) => {
      const haystack = [prompt.title, prompt.summary, prompt.tags.join(" "), prompt.project?.name ?? ""].join(" ").toLowerCase();
      const matchesQuery = haystack.includes(query.toLowerCase());
      const matchesFavorite = favoritesOnly ? prompt.isFavorite : true;
      return matchesQuery && matchesFavorite;
    });
  }, [favoritesOnly, prompts, query]);

  return (
    <div className="space-y-8">
      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <Card className="rounded-[32px]">
          <div className="mb-6 flex items-center gap-3">
            <Plus className="size-5 text-cyan-200" />
            <div>
              <h2 className="text-2xl font-semibold text-white">{messages.promptsBoard.createTitle}</h2>
              <p className="text-sm text-slate-400">{messages.promptsBoard.createDescription}</p>
            </div>
          </div>
          <form
            className="grid gap-4 md:grid-cols-2"
            onSubmit={form.handleSubmit((values) => {
              setPending(true);
              startTransition(async () => {
                const result = await createPromptAction({
                  ...values,
                  tags: values.tags.filter(Boolean)
                });
                setPending(false);

                if (!result.ok) {
                  toast.error(result.message);
                  return;
                }

                toast.success(result.message);
                form.reset();
                window.location.assign(localizePath(`/prompts/${result.data?.id}`, locale));
              });
            })}
          >
            <FormField label={messages.promptsBoard.title}>
              <Input {...form.register("title")} placeholder={messages.promptsBoard.titlePlaceholder} />
            </FormField>
            <FormField label={messages.promptsBoard.summary}>
              <Input {...form.register("summary")} placeholder={messages.promptsBoard.summaryPlaceholder} />
            </FormField>
            <FormField label={messages.promptsBoard.project}>
              <select
                className="h-11 w-full rounded-2xl border border-white/12 bg-slate-950/40 px-4 text-sm text-white"
                value={form.watch("projectId") ?? ""}
                onChange={(event) => form.setValue("projectId", event.target.value || undefined)}
              >
                <option value="">{messages.promptsBoard.noProjectOption}</option>
                {projects.map((project) => (
                  <option key={project.id} value={project.id}>
                    {project.name}
                  </option>
                ))}
              </select>
            </FormField>
            <FormField label={messages.promptsBoard.collection}>
              <select
                className="h-11 w-full rounded-2xl border border-white/12 bg-slate-950/40 px-4 text-sm text-white"
                value={form.watch("collectionId") ?? ""}
                onChange={(event) => form.setValue("collectionId", event.target.value || undefined)}
              >
                <option value="">{messages.promptsBoard.noCollectionOption}</option>
                {collections.map((collection) => (
                  <option key={collection.id} value={collection.id}>
                    {collection.name}
                  </option>
                ))}
              </select>
            </FormField>
            <div className="md:col-span-2">
              <FormField label={messages.promptsBoard.systemPrompt}>
                <Textarea {...form.register("systemPrompt")} className="prompt-editor" />
              </FormField>
            </div>
            <div className="md:col-span-2">
              <FormField label={messages.promptsBoard.userPrompt}>
                <Textarea {...form.register("userPrompt")} className="prompt-editor" placeholder={messages.promptsBoard.userPromptPlaceholder} />
              </FormField>
            </div>
            <div className="md:col-span-2 flex flex-col gap-4 md:flex-row">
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
                  placeholder={messages.promptsBoard.tagsPlaceholder}
                />
              </FormField>
              <FormField label={messages.promptsBoard.temperature}>
                <Input
                  type="number"
                  step="0.1"
                  min="0"
                  max="2"
                  value={form.watch("parameters.temperature")}
                  onChange={(event) => form.setValue("parameters.temperature", Number(event.target.value))}
                />
              </FormField>
              <FormField label={messages.promptsBoard.maxTokens}>
                <Input
                  type="number"
                  min="16"
                  max="8192"
                  value={form.watch("parameters.maxTokens")}
                  onChange={(event) => form.setValue("parameters.maxTokens", Number(event.target.value))}
                />
              </FormField>
            </div>
            <div className="md:col-span-2 flex items-center justify-between gap-4">
              <label className="flex items-center gap-3 text-sm text-slate-300">
                <input
                  type="checkbox"
                  checked={form.watch("isPublic")}
                  onChange={(event) => form.setValue("isPublic", event.target.checked)}
                />
                {messages.promptsBoard.publish}
              </label>
              <Button type="submit" disabled={pending}>
                {pending ? messages.promptsBoard.creating : messages.promptsBoard.create}
              </Button>
            </div>
          </form>
        </Card>
        <Card className="rounded-[32px]">
          <div className="mb-6">
            <h2 className="text-2xl font-semibold text-white">{messages.promptsBoard.filterTitle}</h2>
            <p className="mt-2 text-sm text-slate-400">{messages.promptsBoard.filterDescription}</p>
          </div>
          <div className="space-y-4">
            <div className="flex items-center gap-3 rounded-[24px] border border-white/10 bg-white/[0.03] px-4 py-3">
              <Search className="size-4 text-slate-500" />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={messages.promptsBoard.searchPlaceholder}
                className="w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-500"
              />
            </div>
            <label className="flex items-center gap-3 rounded-[24px] border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-slate-300">
              <input type="checkbox" checked={favoritesOnly} onChange={(event) => setFavoritesOnly(event.target.checked)} />
              {messages.promptsBoard.favoritesOnly}
            </label>
            <div className="rounded-[24px] border border-white/10 bg-white/[0.03] p-4 text-sm text-slate-400">
              {t("promptsBoard.results", { count: filtered.length })}
            </div>
          </div>
        </Card>
      </div>
      {filtered.length === 0 ? (
        <EmptyState>
          <h3 className="text-2xl font-semibold text-white">{messages.promptsBoard.emptyTitle}</h3>
          <p className="mt-3 text-sm leading-7 text-slate-400">{messages.promptsBoard.emptyDescription}</p>
        </EmptyState>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((prompt) => (
            <Card key={prompt.id} className="rounded-[32px]">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <Link href={localizePath(`/prompts/${prompt.id}`, locale)} className="text-2xl font-semibold text-white transition hover:text-cyan-100">
                    {prompt.title}
                  </Link>
                  <p className="mt-3 text-sm leading-7 text-slate-300">{prompt.summary}</p>
                </div>
                <FavoriteButton promptId={prompt.id} initial={prompt.isFavorite} />
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {prompt.tags.map((tag) => (
                  <Badge key={tag}>{tag}</Badge>
                ))}
              </div>
              <div className="mt-6 flex flex-wrap gap-4 text-sm text-slate-400">
                <span>{prompt.project?.name ?? messages.common.noProject}</span>
                <span>v{prompt.latestVersion}</span>
                <span>{prompt.isPublic ? messages.common.public : messages.common.private}</span>
              </div>
              <div className="mt-6 flex items-center justify-between">
                <span className="text-xs uppercase tracking-[0.18em] text-slate-500">{formatRelativeDate(prompt.updatedAt, locale)}</span>
                <Link href={localizePath(`/prompts/${prompt.id}`, locale)}>
                  <Button variant="secondary">
                    <Eye className="mr-2 size-4" />
                    {messages.promptsBoard.open}
                  </Button>
                </Link>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
