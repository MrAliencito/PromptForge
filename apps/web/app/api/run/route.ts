import { executeProviderRun, runPromptSchema } from "@promptforge/core";
import { NextResponse } from "next/server";

import { getCurrentUserContext, requireUserContext } from "@/lib/auth/session";
import { prisma } from "@/lib/db/prisma";
import { env } from "@/lib/env";
import { formatLocalizedError } from "@/lib/i18n/feedback";
import { getRequestI18nFromRequest } from "@/lib/i18n";
import { log } from "@/lib/logger";
import { assertTrustedOrigin, buildRequestRateLimitKey } from "@/lib/request-context";
import { assertRateLimit } from "@/lib/rate-limit";

export async function POST(request: Request) {
  try {
    const context = await requireUserContext();
    assertTrustedOrigin(request);
    assertRateLimit(buildRequestRateLimitKey(request, "run", context.user.id), 20, 60_000);

    const payload = runPromptSchema.parse(await request.json());
    const prompt = payload.promptId
      ? await prisma.prompt.findFirst({
          where: { id: payload.promptId }
        })
      : null;

    if (payload.promptId && prompt?.workspaceId !== context.workspace?.id) {
      throw new Error("Prompt access denied.");
    }

    const workspaceId = prompt?.workspaceId ?? context.workspace?.id;

    if (!workspaceId) {
      throw new Error("Workspace context is missing.");
    }

    const result = await executeProviderRun(payload.provider, {
      systemPrompt: payload.systemPrompt,
      userPrompt: payload.userPrompt,
      model: payload.model,
      temperature: payload.temperature,
      maxTokens: payload.maxTokens,
      variables: payload.variables
    }, {
      openAiBaseUrl: env.OPENAI_BASE_URL,
      openAiApiKey: env.OPENAI_API_KEY,
      ollamaBaseUrl: env.OLLAMA_BASE_URL
    });

    let runId: string | undefined;

    if (payload.saveRun) {
      const run = await prisma.run.create({
        data: {
          workspaceId,
          projectId: prompt?.projectId ?? null,
          promptId: payload.promptId ?? null,
          createdById: context.user.id,
          provider: payload.provider,
          model: payload.model,
          systemPrompt: payload.systemPrompt,
          userPrompt: payload.userPrompt,
          inputPreview: payload.userPrompt.slice(0, 200),
          output: result.output,
          parametersJson: JSON.stringify({
            temperature: payload.temperature,
            maxTokens: payload.maxTokens
          }),
          variablesJson: JSON.stringify(payload.variables),
          latencyMs: result.latencyMs,
          tokens: result.usage.tokens,
          costUsd: result.usage.estimatedCostUsd
        }
      });

      runId = run.id;
    }

    return NextResponse.json({
      ok: true,
      runId,
      ...result
    });
  } catch (error) {
    const { locale } = getRequestI18nFromRequest(request);

    log("error", "playground.run.failed", {
      error: error instanceof Error ? error.message : "unknown"
    });

    return NextResponse.json(
      {
        ok: false,
        message: formatLocalizedError(error, locale, locale === "es" ? "No pudimos ejecutar el prompt." : "Unable to run prompt.")
      },
      { status: 400 }
    );
  }
}

export async function GET() {
  const context = await getCurrentUserContext();

  return NextResponse.json({
    authenticated: Boolean(context)
  });
}
