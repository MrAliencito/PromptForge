"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { runPromptSchema } from "@promptforge/core";
import { useMutation } from "@tanstack/react-query";
import { GitCompareArrows, LoaderCircle, Play, WandSparkles } from "lucide-react";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import type { z } from "zod";

import { CopyButton } from "@/components/ui/copy-button";
import { useI18n } from "@/components/providers/i18n-provider";

import { Badge, Button, Card, Input, Textarea } from "@promptforge/ui";

import { FormField } from "../forms/form-field";

type ProviderOption = {
  key: "mock" | "openai-compatible" | "ollama" | "anthropic" | "gemini";
  label: string;
  description: string;
  models: Array<{ id: string; label: string; family: string; latencyProfile: string }>;
};

type PromptOption = {
  id: string;
  title: string;
  systemPrompt: string;
  userPrompt: string;
};

type RunResult = {
  lane: "A" | "B";
  provider: string;
  model: string;
  output: string;
  latencyMs: number;
  usage: {
    tokens: number;
    estimatedCostUsd: number;
  };
};

async function runRequest(payload: z.infer<typeof runPromptSchema>, fallbackMessage: string) {
  const response = await fetch("/api/run", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(payload)
  });

  const body = await response.json();

  if (!response.ok || !body.ok) {
    throw new Error(body.message ?? fallbackMessage);
  }

  return body;
}

export function PlaygroundStudio({
  prompts,
  providers
}: {
  prompts: PromptOption[];
  providers: ProviderOption[];
}) {
  const { locale, messages, t } = useI18n();
  const form = useForm<z.input<typeof runPromptSchema>>({
    resolver: zodResolver(runPromptSchema),
    defaultValues: {
      promptId: prompts[0]?.id,
      provider: "mock",
      model: "mock-synth",
      systemPrompt:
        prompts[0]?.systemPrompt ??
        (locale === "es" ? "Eres una estratega de producto para IA con criterio editorial." : "You are a sharp AI product strategist."),
      userPrompt:
        prompts[0]?.userPrompt ??
        (locale === "es"
          ? "Redacta una nota de lanzamiento premium para una mejora de optimización de prompts."
          : "Draft a premium release note for a prompt optimization feature."),
      temperature: 0.7,
      maxTokens: 512,
      variables: {},
      saveRun: true
    }
  });

  const comparisonForm = useForm({
    defaultValues: {
      laneAProvider: "mock",
      laneAModel: "mock-synth",
      laneBProvider: "mock",
      laneBModel: "mock-critic"
    }
  });

  const mutation = useMutation({
    mutationFn: async () => {
      const baseValues = form.getValues();
      const normalizedBase = {
        ...baseValues,
        systemPrompt: baseValues.systemPrompt ?? "",
        variables: baseValues.variables ?? {},
        saveRun: baseValues.saveRun ?? true
      };
      const laneA = await runRequest({
        ...normalizedBase,
        provider: comparisonForm.getValues("laneAProvider") as z.infer<typeof runPromptSchema>["provider"],
        model: comparisonForm.getValues("laneAModel")
      }, locale === "es" ? "La corrida no pudo completarse." : "Run failed.");
      const laneB = await runRequest({
        ...normalizedBase,
        provider: comparisonForm.getValues("laneBProvider") as z.infer<typeof runPromptSchema>["provider"],
        model: comparisonForm.getValues("laneBModel")
      }, locale === "es" ? "La corrida no pudo completarse." : "Run failed.");

      return [
        {
          lane: "A" as const,
          provider: comparisonForm.getValues("laneAProvider"),
          model: comparisonForm.getValues("laneAModel"),
          output: laneA.output,
          latencyMs: laneA.latencyMs,
          usage: laneA.usage
        },
        {
          lane: "B" as const,
          provider: comparisonForm.getValues("laneBProvider"),
          model: comparisonForm.getValues("laneBModel"),
          output: laneB.output,
          latencyMs: laneB.latencyMs,
          usage: laneB.usage
        }
      ] satisfies RunResult[];
    },
    onSuccess: () => {
      toast.success(messages.toasts.comparisonComplete);
    },
    onError: (error) => {
      toast.error(error.message);
    }
  });

  const selectedPromptId = form.watch("promptId");

  useEffect(() => {
    const selected = prompts.find((item) => item.id === selectedPromptId);
    if (!selected) {
      return;
    }

    form.setValue("systemPrompt", selected.systemPrompt);
    form.setValue("userPrompt", selected.userPrompt);
  }, [form, prompts, selectedPromptId]);

  const providerModels = (key: string) => providers.find((provider) => provider.key === key)?.models ?? [];

  return (
    <div className="space-y-8">
      <div className="grid gap-6 xl:grid-cols-[1.08fr_0.92fr]">
        <Card className="rounded-[32px]">
          <div className="mb-6 flex items-center gap-3">
            <WandSparkles className="size-5 text-cyan-200" />
            <div>
              <h2 className="text-2xl font-semibold text-white">{messages.playground.editorTitle}</h2>
              <p className="text-sm text-slate-400">{messages.playground.editorDescription}</p>
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <FormField label={messages.playground.loadPrompt}>
              <select
                className="h-11 w-full rounded-2xl border border-white/12 bg-slate-950/40 px-4 text-sm text-white"
                value={form.watch("promptId") ?? ""}
                onChange={(event) => form.setValue("promptId", event.target.value || undefined)}
              >
                {prompts.map((prompt) => (
                  <option key={prompt.id} value={prompt.id}>
                    {prompt.title}
                  </option>
                ))}
              </select>
            </FormField>
            <FormField label={messages.playground.temperature}>
              <Input
                type="number"
                step="0.1"
                min="0"
                max="2"
                value={form.watch("temperature")}
                onChange={(event) => form.setValue("temperature", Number(event.target.value))}
              />
            </FormField>
            <div className="md:col-span-2">
              <FormField label={messages.playground.systemPrompt}>
                <Textarea className="prompt-editor" value={form.watch("systemPrompt")} onChange={(event) => form.setValue("systemPrompt", event.target.value)} />
              </FormField>
            </div>
            <div className="md:col-span-2">
              <FormField label={messages.playground.userPrompt}>
                <Textarea className="prompt-editor" value={form.watch("userPrompt")} onChange={(event) => form.setValue("userPrompt", event.target.value)} />
              </FormField>
            </div>
          </div>
        </Card>
        <Card className="rounded-[32px]">
          <div className="mb-6 flex items-center gap-3">
            <GitCompareArrows className="size-5 text-cyan-200" />
            <div>
              <h2 className="text-2xl font-semibold text-white">{messages.playground.comparisonTitle}</h2>
              <p className="text-sm text-slate-400">{messages.playground.comparisonDescription}</p>
            </div>
          </div>
          <div className="space-y-5">
            {(["A", "B"] as const).map((lane) => {
              const providerField = lane === "A" ? "laneAProvider" : "laneBProvider";
              const modelField = lane === "A" ? "laneAModel" : "laneBModel";
              const providerValue = comparisonForm.watch(providerField);

              return (
                <div key={lane} className="rounded-[24px] border border-white/10 bg-white/[0.03] p-4">
                  <div className="mb-3 flex items-center gap-2">
                    <Badge>{t("playground.lane", { lane })}</Badge>
                  </div>
                  <div className="grid gap-4 md:grid-cols-2">
                    <FormField label={messages.playground.provider}>
                      <select
                        className="h-11 w-full rounded-2xl border border-white/12 bg-slate-950/40 px-4 text-sm text-white"
                        value={providerValue}
                        onChange={(event) => {
                          comparisonForm.setValue(providerField, event.target.value);
                          comparisonForm.setValue(modelField, providerModels(event.target.value)[0]?.id ?? "");
                        }}
                      >
                        {providers.map((provider) => (
                          <option key={provider.key} value={provider.key}>
                            {provider.label}
                          </option>
                        ))}
                      </select>
                    </FormField>
                    <FormField label={messages.playground.model}>
                      <select
                        className="h-11 w-full rounded-2xl border border-white/12 bg-slate-950/40 px-4 text-sm text-white"
                        value={comparisonForm.watch(modelField)}
                        onChange={(event) => comparisonForm.setValue(modelField, event.target.value)}
                      >
                        {providerModels(providerValue).map((model) => (
                          <option key={model.id} value={model.id}>
                            {model.label}
                          </option>
                        ))}
                      </select>
                    </FormField>
                  </div>
                </div>
              );
            })}
            <Button className="w-full" onClick={() => mutation.mutate()} disabled={mutation.isPending}>
              {mutation.isPending ? <LoaderCircle className="mr-2 size-4 animate-spin" /> : <Play className="mr-2 size-4" />}
              {mutation.isPending ? messages.playground.running : messages.playground.run}
            </Button>
          </div>
        </Card>
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        {(mutation.data ?? []).map((result) => (
          <Card key={result.lane} className="rounded-[32px]">
            <div className="flex items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <Badge>{t("playground.lane", { lane: result.lane })}</Badge>
                  <Badge>{result.provider}</Badge>
                </div>
                <h3 className="mt-4 text-2xl font-semibold text-white">{result.model}</h3>
              </div>
              <CopyButton value={result.output} label={messages.playground.copyOutput} variant="secondary" />
            </div>
            <div className="mt-4 flex flex-wrap gap-4 text-sm text-slate-400">
              <span>{result.latencyMs} ms</span>
              <span>
                {result.usage.tokens} {messages.common.tokens}
              </span>
              <span>${result.usage.estimatedCostUsd.toFixed(4)}</span>
            </div>
            <pre className="mt-6 max-h-[520px] overflow-y-auto whitespace-pre-wrap rounded-[24px] border border-white/10 bg-slate-950/50 p-5 font-mono text-sm leading-7 text-slate-100 scrollbar-thin">
              {result.output}
            </pre>
          </Card>
        ))}
        {!mutation.data?.length ? (
          <Card className="rounded-[32px] lg:col-span-2">
            <div className="rounded-[24px] border border-dashed border-white/10 p-12 text-center">
              <h3 className="text-2xl font-semibold text-white">{messages.playground.emptyTitle}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-400">{messages.playground.emptyDescription}</p>
            </div>
          </Card>
        ) : null}
      </div>
    </div>
  );
}
