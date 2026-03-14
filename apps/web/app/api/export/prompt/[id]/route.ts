import { bundleToMarkdown } from "@promptforge/core";
import type { ExportedPromptBundle } from "@promptforge/types";
import { NextResponse } from "next/server";

import { requireUserContext } from "@/lib/auth/session";
import { prisma } from "@/lib/db/prisma";
import { formatLocalizedError } from "@/lib/i18n/feedback";
import { getRequestI18nFromRequest } from "@/lib/i18n";
import { parseJson } from "@/lib/utils";

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { locale } = getRequestI18nFromRequest(request);

  try {
    const { id } = await params;
    const { workspace } = await requireUserContext();

    if (!workspace) {
      return NextResponse.json(
        {
          ok: false,
          message: formatLocalizedError(new Error("Workspace context is missing."), locale)
        },
        { status: 400 }
      );
    }

    const prompt = await prisma.prompt.findFirstOrThrow({
      where: {
        id,
        workspaceId: workspace.id
      },
      include: {
        versions: {
          orderBy: {
            version: "desc"
          }
        }
      }
    });

    const bundle: ExportedPromptBundle = {
      meta: {
        exportedAt: new Date().toISOString(),
        formatVersion: "1",
        source: "promptforge"
      },
      prompt: {
        title: prompt.title,
        summary: prompt.summary,
        systemPrompt: prompt.systemPrompt,
        userPrompt: prompt.userPrompt,
        tags: prompt.tags ? prompt.tags.split(",").filter(Boolean) : [],
        parameters: parseJson(prompt.parametersJson, { temperature: 0.7, maxTokens: 512 })
      },
      history: prompt.versions.map((version) => ({
        version: version.version,
        note: version.changeNote,
        createdAt: version.createdAt.toISOString()
      }))
    };

    const markdown = bundleToMarkdown(bundle);

    return NextResponse.json({
      ok: true,
      json: bundle,
      markdown
    });
  } catch (error) {
    return NextResponse.json(
      {
        ok: false,
        message: formatLocalizedError(
          error,
          locale,
          locale === "es" ? "No pudimos exportar ese prompt." : "We couldn't export that prompt."
        )
      },
      { status: 400 }
    );
  }
}
