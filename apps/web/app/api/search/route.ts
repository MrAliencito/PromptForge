import { NextResponse } from "next/server";

import { requireUserContext } from "@/lib/auth/session";
import { prisma } from "@/lib/db/prisma";
import { formatLocalizedError } from "@/lib/i18n/feedback";
import { getRequestI18nFromRequest } from "@/lib/i18n";
import { buildRequestRateLimitKey } from "@/lib/request-context";
import { assertRateLimit } from "@/lib/rate-limit";

export async function GET(request: Request) {
  try {
    const context = await requireUserContext();

    if (!context.workspace) {
      throw new Error("Workspace context is missing.");
    }

    const { searchParams } = new URL(request.url);
    const query = searchParams.get("q")?.trim() ?? "";

    assertRateLimit(buildRequestRateLimitKey(request, "search", context.user.id), 45, 60_000);

    if (!query) {
      return NextResponse.json({ ok: true, items: [] });
    }

    const [prompts, projects, datasets] = await Promise.all([
      prisma.prompt.findMany({
        where: {
          workspaceId: context.workspace.id,
          isHidden: false,
          OR: [
            { title: { contains: query } },
            { summary: { contains: query } },
            { tags: { contains: query } }
          ]
        },
        take: 6
      }),
      prisma.project.findMany({
        where: {
          workspaceId: context.workspace.id,
          OR: [{ name: { contains: query } }, { description: { contains: query } }]
        },
        take: 4
      }),
      prisma.dataset.findMany({
        where: {
          workspaceId: context.workspace.id,
          OR: [{ name: { contains: query } }, { description: { contains: query } }]
        },
        take: 4
      })
    ]);

    const items = [
      ...prompts.map((prompt) => ({
        type: "prompt",
        id: prompt.id,
        title: prompt.title,
        href: `/prompts/${prompt.id}`
      })),
      ...projects.map((project) => ({
        type: "project",
        id: project.id,
        title: project.name,
        href: `/projects/${project.id}`
      })),
      ...datasets.map((dataset) => ({
        type: "dataset",
        id: dataset.id,
        title: dataset.name,
        href: "/datasets"
      }))
    ];

    return NextResponse.json({
      ok: true,
      items
    });
  } catch (error) {
    const { locale } = getRequestI18nFromRequest(request);

    return NextResponse.json(
      {
        ok: false,
        message: formatLocalizedError(error, locale, locale === "es" ? "La búsqueda no pudo completarse." : "Search failed.")
      },
      { status: 400 }
    );
  }
}
