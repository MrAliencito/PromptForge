import { estimateCost, evalRunSchema, executeProviderRun } from "@promptforge/core";
import { NextResponse } from "next/server";

import { requireMutableUserContext } from "@/lib/auth/session";
import { prisma } from "@/lib/db/prisma";
import { env } from "@/lib/env";
import { formatLocalizedError } from "@/lib/i18n/feedback";
import { getRequestI18nFromRequest } from "@/lib/i18n";
import { assertTrustedOrigin, buildRequestRateLimitKey } from "@/lib/request-context";
import { assertRateLimit } from "@/lib/rate-limit";

export async function POST(request: Request) {
  try {
    const context = await requireMutableUserContext();
    assertTrustedOrigin(request);
    assertRateLimit(buildRequestRateLimitKey(request, "eval", context.user.id), 8, 60_000);

    if (!context.workspace) {
      throw new Error("Workspace context is missing.");
    }

    const payload = evalRunSchema.parse(await request.json());
    const [dataset, prompt] = await Promise.all([
      prisma.dataset.findUniqueOrThrow({
        where: { id: payload.datasetId },
        include: { rows: true }
      }),
      prisma.prompt.findUniqueOrThrow({
        where: { id: payload.promptId }
      })
    ]);

    if (dataset.workspaceId !== context.workspace.id || prompt.workspaceId !== context.workspace.id) {
      throw new Error("Resource access denied.");
    }

    const evalRun = await prisma.evalRun.create({
      data: {
        workspaceId: context.workspace.id,
        datasetId: dataset.id,
        promptId: prompt.id,
        createdById: context.user.id,
        provider: payload.provider,
        model: payload.model,
        temperature: payload.temperature,
        maxTokens: payload.maxTokens
      }
    });

    const results = [];

    for (const row of dataset.rows) {
      const userPrompt = `${prompt.userPrompt}\n\nInput:\n${row.input}\n\nExpected output:\n${row.expectedOutput || "N/A"}`;
      const runResult = await executeProviderRun(
        payload.provider as "mock" | "openai-compatible" | "ollama" | "anthropic" | "gemini",
        {
          systemPrompt: prompt.systemPrompt,
          userPrompt,
          model: payload.model,
          temperature: payload.temperature,
          maxTokens: payload.maxTokens
        },
        {
          openAiBaseUrl: env.OPENAI_BASE_URL,
          openAiApiKey: env.OPENAI_API_KEY,
          ollamaBaseUrl: env.OLLAMA_BASE_URL
        }
      );

      const heuristicScore = row.expectedOutput
        ? Math.max(1, Math.min(5, Math.round((Math.min(runResult.output.length, row.expectedOutput.length) / Math.max(row.expectedOutput.length, 1)) * 5)))
        : null;
      const usage = estimateCost(payload.model, userPrompt, runResult.output);

      const result = await prisma.evalResult.create({
        data: {
          evalRunId: evalRun.id,
          datasetRowId: row.id,
          inputSnapshot: row.input,
          output: runResult.output,
          score: heuristicScore,
          notes: heuristicScore ? "Auto-scored. Adjust manually if needed." : "",
          tokens: usage.tokens,
          costUsd: usage.estimatedCostUsd
        }
      });

      results.push(result);
    }

    const scores = results.map((result) => result.score).filter((value): value is number => typeof value === "number");
    const averageScore = scores.length ? scores.reduce((acc, value) => acc + value, 0) / scores.length : null;

    await prisma.evalRun.update({
      where: {
        id: evalRun.id
      },
      data: {
        averageScore
      }
    });

    return NextResponse.json({
      ok: true,
      evalRunId: evalRun.id,
      averageScore,
      count: results.length
    });
  } catch (error) {
    const { locale } = getRequestI18nFromRequest(request);

    return NextResponse.json(
      {
        ok: false,
        message: formatLocalizedError(error, locale, locale === "es" ? "No pudimos iniciar la evaluación." : "Unable to start evaluation.")
      },
      { status: 400 }
    );
  }
}
