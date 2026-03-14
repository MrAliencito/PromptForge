"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { datasetSchema } from "@promptforge/core";
import { useMutation } from "@tanstack/react-query";
import { Download, LoaderCircle, Plus, TableProperties } from "lucide-react";
import { startTransition, useMemo, useState } from "react";
import { useFieldArray, useForm } from "react-hook-form";
import { toast } from "sonner";
import type { z } from "zod";

import { createDatasetAction, saveManualScoreAction } from "@/lib/actions/datasets";
import { useI18n } from "@/components/providers/i18n-provider";

import { Badge, Button, Card, Input, Textarea } from "@promptforge/ui";

import { FormField } from "../forms/form-field";

type ProviderOption = {
  key: string;
  label: string;
  description: string;
  models: Array<{ id: string; label: string }>;
};

type PromptOption = {
  id: string;
  title: string;
};

type DatasetPayload = Array<{
  id: string;
  name: string;
  description: string;
  rows: Array<{
    id: string;
    label: string;
    input: string;
    expectedOutput: string;
    notes: string;
  }>;
  evalRuns: Array<{
    id: string;
    provider: string;
    model: string;
    averageScore: number | null;
    createdAt: string;
    prompt: { title: string };
    results: Array<{
      id: string;
      output: string;
      score: number | null;
      notes: string;
      tokens: number;
      costUsd: number;
    }>;
  }>;
}>;

async function runEval(payload: {
  datasetId: string;
  promptId: string;
  provider: string;
  model: string;
  temperature: number;
  maxTokens: number;
}, fallbackMessage: string) {
  const response = await fetch("/api/evals", {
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

export function DatasetStudio({
  datasets,
  prompts,
  providers
}: {
  datasets: DatasetPayload;
  prompts: PromptOption[];
  providers: ProviderOption[];
}) {
  const { locale, messages, t } = useI18n();
  const [activeDatasetId, setActiveDatasetId] = useState(datasets[0]?.id ?? "");
  const [providerKey, setProviderKey] = useState("mock");
  const [model, setModel] = useState("mock-synth");
  const [promptId, setPromptId] = useState(prompts[0]?.id ?? "");
  const form = useForm<z.input<typeof datasetSchema>>({
    resolver: zodResolver(datasetSchema),
    defaultValues: {
      name: "",
      description: "",
      rows: [
        {
          label: "Caso 01",
          input: "El pedido 8923 se retrasó dos veces y la persona usuaria está molesta.",
          expectedOutput: "Una respuesta calma que reconozca la frustración y proponga dos próximos pasos concretos.",
          notes: ""
        }
      ]
    }
  });
  const rows = useFieldArray({
    control: form.control,
    name: "rows"
  });

  const activeDataset = useMemo(
    () => datasets.find((dataset) => dataset.id === activeDatasetId) ?? datasets[0],
    [activeDatasetId, datasets]
  );

  const providerModels = providers.find((provider) => provider.key === providerKey)?.models ?? [];
  const evalMutation = useMutation({
    mutationFn: () =>
      runEval({
        datasetId: activeDataset.id,
        promptId,
        provider: providerKey,
        model,
        temperature: 0.7,
        maxTokens: 512
      }, locale === "es" ? "La evaluación no pudo completarse." : "Evaluation failed."),
    onSuccess: () => {
      toast.success(messages.toasts.evaluationComplete);
      window.location.reload();
    },
    onError: (error) => {
      toast.error(error.message);
    }
  });

  return (
    <div className="space-y-8">
      <div className="grid gap-6 xl:grid-cols-[1.04fr_0.96fr]">
        <Card className="rounded-[32px]">
          <div className="mb-6 flex items-center gap-3">
            <Plus className="size-5 text-cyan-200" />
            <div>
              <h2 className="text-2xl font-semibold text-white">{messages.datasets.createTitle}</h2>
              <p className="text-sm text-slate-400">{messages.datasets.createDescription}</p>
            </div>
          </div>
          <form
            className="space-y-4"
            onSubmit={form.handleSubmit((values) => {
              startTransition(async () => {
                const result = await createDatasetAction(values);

                if (!result.ok) {
                  toast.error(result.message);
                  return;
                }

                toast.success(result.message);
                window.location.reload();
              });
            })}
          >
            <FormField label={messages.datasets.datasetName}>
              <Input {...form.register("name")} placeholder={messages.datasets.datasetPlaceholder} />
            </FormField>
            <FormField label={messages.datasets.description}>
              <Textarea {...form.register("description")} placeholder={messages.datasets.descriptionPlaceholder} />
            </FormField>
            <div className="space-y-4 rounded-[24px] border border-white/10 bg-white/[0.03] p-4">
              {rows.fields.map((field, index) => (
                <div key={field.id} className="grid gap-3 rounded-[24px] border border-white/10 bg-slate-950/40 p-4">
                  <Input {...form.register(`rows.${index}.label`)} placeholder={messages.datasets.rowLabelPlaceholder} />
                  <Textarea {...form.register(`rows.${index}.input`)} placeholder={messages.datasets.inputPlaceholder} />
                  <Textarea {...form.register(`rows.${index}.expectedOutput`)} placeholder={messages.datasets.expectedOutputPlaceholder} />
                  <Textarea {...form.register(`rows.${index}.notes`)} placeholder={messages.datasets.notesPlaceholder} />
                </div>
              ))}
              <div className="flex gap-3">
                <Button
                  type="button"
                  variant="secondary"
                  onClick={() =>
                    rows.append({
                      label: t("datasets.caseLabel", { index: rows.fields.length + 1 }),
                      input: "",
                      expectedOutput: "",
                      notes: ""
                    })
                  }
                >
                  {messages.datasets.addRow}
                </Button>
                <Button type="submit">{messages.datasets.saveDataset}</Button>
              </div>
            </div>
          </form>
        </Card>
        <Card className="rounded-[32px]">
          <div className="mb-6 flex items-center gap-3">
            <TableProperties className="size-5 text-cyan-200" />
            <div>
              <h2 className="text-2xl font-semibold text-white">{messages.datasets.runTitle}</h2>
              <p className="text-sm text-slate-400">{messages.datasets.runDescription}</p>
            </div>
          </div>
          {activeDataset ? (
            <div className="space-y-4">
              <FormField label={messages.datasets.selectDataset}>
                <select
                  className="h-11 w-full rounded-2xl border border-white/12 bg-slate-950/40 px-4 text-sm text-white"
                  value={activeDatasetId}
                  onChange={(event) => setActiveDatasetId(event.target.value)}
                >
                  {datasets.map((dataset) => (
                    <option key={dataset.id} value={dataset.id}>
                      {dataset.name}
                    </option>
                  ))}
                </select>
              </FormField>
              <FormField label={messages.datasets.selectPrompt}>
                <select
                  className="h-11 w-full rounded-2xl border border-white/12 bg-slate-950/40 px-4 text-sm text-white"
                  value={promptId}
                  onChange={(event) => setPromptId(event.target.value)}
                >
                  {prompts.map((prompt) => (
                    <option key={prompt.id} value={prompt.id}>
                      {prompt.title}
                    </option>
                  ))}
                </select>
              </FormField>
              <div className="grid gap-4 md:grid-cols-2">
                <FormField label={messages.datasets.provider}>
                  <select
                    className="h-11 w-full rounded-2xl border border-white/12 bg-slate-950/40 px-4 text-sm text-white"
                    value={providerKey}
                    onChange={(event) => {
                      setProviderKey(event.target.value);
                      setModel(providers.find((provider) => provider.key === event.target.value)?.models[0]?.id ?? "");
                    }}
                  >
                    {providers.map((provider) => (
                      <option key={provider.key} value={provider.key}>
                        {provider.label}
                      </option>
                    ))}
                  </select>
                </FormField>
                <FormField label={messages.datasets.model}>
                  <select
                    className="h-11 w-full rounded-2xl border border-white/12 bg-slate-950/40 px-4 text-sm text-white"
                    value={model}
                    onChange={(event) => setModel(event.target.value)}
                  >
                    {providerModels.map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.label}
                      </option>
                    ))}
                  </select>
                </FormField>
              </div>
              <Button className="w-full" disabled={evalMutation.isPending} onClick={() => evalMutation.mutate()}>
                {evalMutation.isPending ? <LoaderCircle className="mr-2 size-4 animate-spin" /> : null}
                {evalMutation.isPending ? messages.datasets.runningEval : messages.datasets.runEval}
              </Button>
              <div className="rounded-[24px] border border-white/10 bg-white/[0.03] p-4 text-sm text-slate-300">
                {t("datasets.rowsReady", { count: activeDataset.rows.length })}
              </div>
            </div>
          ) : (
            <div className="rounded-[24px] border border-dashed border-white/10 p-8 text-sm text-slate-400">
              {messages.datasets.createFirst}
            </div>
          )}
        </Card>
      </div>
      {activeDataset ? (
        <div className="space-y-6">
          <Card className="rounded-[32px]">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <Badge>
                    {activeDataset.rows.length} {messages.common.rows}
                  </Badge>
                  <Badge>{t("datasets.evalRunsCount", { count: activeDataset.evalRuns.length })}</Badge>
                </div>
                <h2 className="mt-4 text-2xl font-semibold text-white">{activeDataset.name}</h2>
                <p className="mt-2 text-sm text-slate-400">{activeDataset.description}</p>
              </div>
              <div className="flex gap-3">
                <Button
                  variant="secondary"
                  onClick={() => {
                    const blob = new Blob([JSON.stringify(activeDataset, null, 2)], { type: "application/json" });
                    const url = URL.createObjectURL(blob);
                    const anchor = document.createElement("a");
                    anchor.href = url;
                    anchor.download = `${activeDataset.name}.json`;
                    anchor.click();
                    URL.revokeObjectURL(url);
                  }}
                >
                  <Download className="mr-2 size-4" />
                  {messages.datasets.exportJson}
                </Button>
                <Button
                  variant="secondary"
                  onClick={() => {
                    const rowsCsv = [
                      ["label", "input", "expectedOutput", "notes"].join(","),
                      ...activeDataset.rows.map((row) =>
                        [row.label, row.input, row.expectedOutput, row.notes]
                          .map((value) => `"${String(value).replace(/"/g, '""')}"`)
                          .join(",")
                      )
                    ].join("\n");
                    const blob = new Blob([rowsCsv], { type: "text/csv" });
                    const url = URL.createObjectURL(blob);
                    const anchor = document.createElement("a");
                    anchor.href = url;
                    anchor.download = `${activeDataset.name}.csv`;
                    anchor.click();
                    URL.revokeObjectURL(url);
                  }}
                >
                  <Download className="mr-2 size-4" />
                  {messages.datasets.exportCsv}
                </Button>
              </div>
            </div>
            <div className="mt-6 overflow-hidden rounded-[24px] border border-white/10">
              <div className="grid grid-cols-[1.2fr_1fr_1fr] bg-white/[0.03] px-4 py-3 text-xs uppercase tracking-[0.16em] text-slate-500">
                <span>{messages.datasets.tableRow}</span>
                <span>{messages.datasets.tableExpected}</span>
                <span>{messages.datasets.tableNotes}</span>
              </div>
              {activeDataset.rows.map((row) => (
                <div key={row.id} className="grid grid-cols-[1.2fr_1fr_1fr] gap-4 border-t border-white/10 px-4 py-4 text-sm text-slate-300">
                  <div>
                    <div className="font-medium text-white">{row.label}</div>
                    <div className="mt-2 whitespace-pre-wrap text-xs leading-6 text-slate-400">{row.input}</div>
                  </div>
                  <div className="whitespace-pre-wrap text-xs leading-6">{row.expectedOutput}</div>
                  <div className="text-xs leading-6 text-slate-400">{row.notes || messages.common.noNotes}</div>
                </div>
              ))}
            </div>
          </Card>
          {activeDataset.evalRuns.map((evalRun) => (
            <Card key={evalRun.id} className="rounded-[32px]">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <Badge>{evalRun.provider}</Badge>
                    <Badge>{evalRun.model}</Badge>
                    <Badge>{evalRun.averageScore ? `${evalRun.averageScore.toFixed(1)}/5` : messages.common.unscored}</Badge>
                  </div>
                  <h3 className="mt-4 text-2xl font-semibold text-white">{evalRun.prompt.title}</h3>
                </div>
              </div>
              <div className="mt-6 grid gap-4 lg:grid-cols-2">
                {evalRun.results.map((result) => (
                  <div key={result.id} className="rounded-[24px] border border-white/10 bg-white/[0.03] p-4">
                    <div className="flex items-center justify-between gap-3">
                      <div className="text-sm text-slate-400">
                        {result.tokens} {messages.common.tokens}
                      </div>
                      <Badge>{result.score ? `${result.score}/5` : messages.common.pending}</Badge>
                    </div>
                    <pre className="mt-4 max-h-48 overflow-y-auto whitespace-pre-wrap rounded-2xl border border-white/10 bg-slate-950/50 p-4 font-mono text-xs leading-6 text-slate-200 scrollbar-thin">
                      {result.output}
                    </pre>
                    <div className="mt-4 flex flex-wrap items-center gap-3">
                      {[1, 2, 3, 4, 5].map((score) => (
                        <button
                          key={score}
                          className={`rounded-full px-3 py-2 text-xs ${result.score === score ? "bg-cyan-400 text-slate-950" : "bg-white/6 text-slate-300"}`}
                          onClick={() => {
                            startTransition(async () => {
                              const response = await saveManualScoreAction({
                                resultId: result.id,
                                score,
                                notes: messages.datasets.scoreNote
                              });
                              if (!response.ok) {
                                toast.error(response.message);
                                return;
                              }

                              toast.success(response.message);
                              window.location.reload();
                            });
                          }}
                        >
                          {score}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>
      ) : null}
    </div>
  );
}
