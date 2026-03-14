"use server";

import {
  collectionSchema,
  projectSchema,
  promptSchema,
  promptVersionSchema,
  reportSchema,
  sanitizeTags,
  sanitizeText,
  shareSnapshotSchema,
  slugify
} from "@promptforge/core";
import { revalidatePath } from "next/cache";

import { requireMutableUserContext, requireUserContext } from "@/lib/auth/session";
import { prisma } from "@/lib/db/prisma";
import { getRequestLocale } from "@/lib/i18n/server";
import { buildCurrentRequestRateLimitKey } from "@/lib/request-context";
import { assertRateLimit } from "@/lib/rate-limit";

import { actionError, actionSuccess, createActivity } from "./shared";

async function uniquePromptSlug(workspaceId: string, input: string) {
  const base = slugify(input);
  let candidate = base;
  let iteration = 1;

  while (await prisma.prompt.findFirst({ where: { workspaceId, slug: candidate } })) {
    iteration += 1;
    candidate = `${base}-${iteration}`;
  }

  return candidate;
}

async function uniqueProjectSlug(workspaceId: string, input: string) {
  const base = slugify(input);
  let candidate = base;
  let iteration = 1;

  while (await prisma.project.findFirst({ where: { workspaceId, slug: candidate } })) {
    iteration += 1;
    candidate = `${base}-${iteration}`;
  }

  return candidate;
}

async function uniqueShareSlug(input: string) {
  const base = slugify(input);
  let candidate = base;
  let iteration = 1;

  while (await prisma.shareSnapshot.findUnique({ where: { slug: candidate } })) {
    iteration += 1;
    candidate = `${base}-${iteration}`;
  }

  return candidate;
}

function localizedText(locale: "es" | "en", es: string, en: string) {
  return locale === "es" ? es : en;
}

export async function createProjectAction(rawInput: { name: string; description: string; color: string; icon: string }) {
  try {
    const { workspace, user } = await requireMutableUserContext();

    if (!workspace) {
      throw new Error("Workspace not found.");
    }

    const locale = await getRequestLocale();

    assertRateLimit(await buildCurrentRequestRateLimitKey("project-create", user.id), 12, 60_000);
    const input = projectSchema.parse(rawInput);

    const project = await prisma.project.create({
      data: {
        workspaceId: workspace.id,
        name: sanitizeText(input.name),
        slug: await uniqueProjectSlug(workspace.id, input.name),
        description: sanitizeText(input.description),
        color: input.color,
        icon: input.icon
      }
    });

    await createActivity({
      workspaceId: workspace.id,
      userId: user.id,
      kind: "project.created",
      message: localizedText(locale, `Proyecto ${project.name} creado.`, `${project.name} project created.`)
    });

    revalidatePath("/projects");
    return actionSuccess("Project created.", { id: project.id });
  } catch (error) {
    return actionError(error);
  }
}

export async function createCollectionAction(rawInput: { name: string; description: string; icon: string; projectId?: string }) {
  try {
    const { workspace, user } = await requireMutableUserContext();

    if (!workspace) {
      throw new Error("Workspace not found.");
    }

    const locale = await getRequestLocale();

    assertRateLimit(await buildCurrentRequestRateLimitKey("collection-create", user.id), 16, 60_000);
    const input = collectionSchema.parse(rawInput);

    if (input.projectId) {
      await prisma.project.findFirstOrThrow({
        where: {
          id: input.projectId,
          workspaceId: workspace.id
        },
        select: {
          id: true
        }
      });
    }

    await prisma.collection.create({
      data: {
        workspaceId: workspace.id,
        projectId: input.projectId ?? null,
        name: sanitizeText(input.name),
        description: sanitizeText(input.description),
        icon: input.icon
      }
    });

    await createActivity({
      workspaceId: workspace.id,
      userId: user.id,
      kind: "collection.created",
      message: localizedText(locale, `Colección ${input.name} creada.`, `${input.name} collection created.`)
    });

    revalidatePath("/projects");
    revalidatePath("/prompts");
    return actionSuccess("Collection created.");
  } catch (error) {
    return actionError(error);
  }
}

export async function createPromptAction(rawInput: unknown) {
  try {
    const { workspace, user } = await requireMutableUserContext();

    if (!workspace) {
      throw new Error("Workspace not found.");
    }

    const locale = await getRequestLocale();

    assertRateLimit(await buildCurrentRequestRateLimitKey("prompt-create", user.id), 18, 60_000);

    const normalized = typeof rawInput === "object" && rawInput ? { ...rawInput } : {};
    const input = promptSchema.parse({
      ...normalized,
      projectId: (normalized as { projectId?: string }).projectId || undefined,
      collectionId: (normalized as { collectionId?: string }).collectionId || undefined
    });

    const tags = sanitizeTags(input.tags);

    if (input.projectId) {
      await prisma.project.findFirstOrThrow({
        where: {
          id: input.projectId,
          workspaceId: workspace.id
        },
        select: {
          id: true
        }
      });
    }

    if (input.collectionId) {
      await prisma.collection.findFirstOrThrow({
        where: {
          id: input.collectionId,
          workspaceId: workspace.id
        },
        select: {
          id: true
        }
      });
    }

    const slug = await uniquePromptSlug(workspace.id, input.title);

    const prompt = await prisma.prompt.create({
      data: {
        workspaceId: workspace.id,
        projectId: input.projectId ?? null,
        collectionId: input.collectionId ?? null,
        createdById: user.id,
        title: sanitizeText(input.title),
        slug,
        summary: sanitizeText(input.summary),
        systemPrompt: sanitizeText(input.systemPrompt),
        userPrompt: sanitizeText(input.userPrompt),
        tags: tags.join(","),
        parametersJson: JSON.stringify(input.parameters),
        isPublic: input.isPublic,
        versions: {
          create: {
            version: 1,
            title: sanitizeText(input.title),
            systemPrompt: sanitizeText(input.systemPrompt),
            userPrompt: sanitizeText(input.userPrompt),
            parametersJson: JSON.stringify(input.parameters),
            changeNote: localizedText(locale, "Borrador inicial", "Initial draft"),
            createdById: user.id
          }
        }
      }
    });

    await createActivity({
      workspaceId: workspace.id,
      userId: user.id,
      kind: "prompt.created",
      message: localizedText(locale, `Prompt ${prompt.title} creado.`, `${prompt.title} prompt created.`),
      meta: { promptId: prompt.id }
    });

    revalidatePath("/dashboard");
    revalidatePath("/prompts");
    return actionSuccess("Prompt created.", { id: prompt.id });
  } catch (error) {
    return actionError(error);
  }
}

export async function updatePromptAction(promptId: string, rawInput: unknown) {
  try {
    const { user, workspace } = await requireMutableUserContext();
    const input = promptVersionSchema.extend({
      summary: promptSchema.shape.summary,
      tags: promptSchema.shape.tags,
      isPublic: promptSchema.shape.isPublic
    }).parse(rawInput);
    assertRateLimit(await buildCurrentRequestRateLimitKey("prompt-update", user.id, promptId), 24, 60_000);

    if (!workspace) {
      throw new Error("Workspace not found.");
    }

    const locale = await getRequestLocale();

    const prompt = await prisma.prompt.findFirstOrThrow({
      where: {
        id: promptId,
        workspaceId: workspace.id
      }
    });

    const nextVersion = prompt.latestVersion + 1;

    await prisma.prompt.update({
      where: { id: promptId },
      data: {
        title: sanitizeText(input.title),
        summary: sanitizeText(input.summary),
        systemPrompt: sanitizeText(input.systemPrompt),
        userPrompt: sanitizeText(input.userPrompt),
        tags: sanitizeTags(input.tags).join(","),
        isPublic: input.isPublic,
        parametersJson: JSON.stringify(input.parameters),
        latestVersion: nextVersion,
        versions: {
          create: {
            version: nextVersion,
            title: sanitizeText(input.title),
            systemPrompt: sanitizeText(input.systemPrompt),
            userPrompt: sanitizeText(input.userPrompt),
            parametersJson: JSON.stringify(input.parameters),
            changeNote: sanitizeText(input.changeNote),
            createdById: user.id
          }
        }
      }
    });

    await createActivity({
      workspaceId: prompt.workspaceId,
      userId: user.id,
      kind: "prompt.updated",
      message: localizedText(locale, `${prompt.title} se actualizó a v${nextVersion}.`, `${prompt.title} updated to v${nextVersion}.`),
      meta: { promptId }
    });

    revalidatePath(`/prompts/${promptId}`);
    revalidatePath("/prompts");
    revalidatePath("/dashboard");
    return actionSuccess("Version saved.");
  } catch (error) {
    return actionError(error);
  }
}

export async function restorePromptVersionAction(promptId: string, versionId: string) {
  try {
    const { user, workspace } = await requireMutableUserContext();

    if (!workspace) {
      throw new Error("Workspace not found.");
    }

    const locale = await getRequestLocale();

    assertRateLimit(await buildCurrentRequestRateLimitKey("prompt-restore", user.id, promptId), 12, 60_000);
    const version = await prisma.promptVersion.findFirstOrThrow({
      where: {
        id: versionId,
        promptId,
        prompt: {
          workspaceId: workspace.id
        }
      },
      include: {
        prompt: true
      }
    });

    const nextVersion = version.prompt.latestVersion + 1;

    await prisma.prompt.update({
      where: { id: promptId },
      data: {
        title: version.title,
        systemPrompt: version.systemPrompt,
        userPrompt: version.userPrompt,
        parametersJson: version.parametersJson,
        latestVersion: nextVersion,
        versions: {
          create: {
            version: nextVersion,
            title: version.title,
            systemPrompt: version.systemPrompt,
            userPrompt: version.userPrompt,
            parametersJson: version.parametersJson,
            changeNote: localizedText(locale, `Restaurado desde v${version.version}`, `Restored from v${version.version}`),
            createdById: user.id
          }
        }
      }
    });

    await createActivity({
      workspaceId: version.prompt.workspaceId,
      userId: user.id,
      kind: "prompt.restored",
      message: localizedText(
        locale,
        `${version.prompt.title} se restauró desde v${version.version}.`,
        `${version.prompt.title} restored from v${version.version}.`
      )
    });

    revalidatePath(`/prompts/${promptId}`);
    return actionSuccess("Version restored.");
  } catch (error) {
    return actionError(error);
  }
}

export async function duplicatePromptAction(promptId: string) {
  try {
    const { user, workspace } = await requireMutableUserContext();

    if (!workspace) {
      throw new Error("Workspace not found.");
    }

    const locale = await getRequestLocale();

    assertRateLimit(await buildCurrentRequestRateLimitKey("prompt-duplicate", user.id, promptId), 12, 60_000);
    const prompt = await prisma.prompt.findFirstOrThrow({
      where: {
        id: promptId,
        workspaceId: workspace.id
      }
    });

    const title = `${prompt.title} ${localizedText(locale, "Copia", "Copy")}`;
    const slug = await uniquePromptSlug(prompt.workspaceId, title);

    const duplicated = await prisma.prompt.create({
      data: {
        workspaceId: prompt.workspaceId,
        projectId: prompt.projectId,
        collectionId: prompt.collectionId,
        createdById: user.id,
        title,
        slug,
        summary: prompt.summary,
        systemPrompt: prompt.systemPrompt,
        userPrompt: prompt.userPrompt,
        tags: prompt.tags,
        parametersJson: prompt.parametersJson,
        versions: {
          create: {
            version: 1,
            title,
            systemPrompt: prompt.systemPrompt,
            userPrompt: prompt.userPrompt,
            parametersJson: prompt.parametersJson,
            changeNote: localizedText(locale, `Duplicado desde ${prompt.title}`, `Duplicated from ${prompt.title}`),
            createdById: user.id
          }
        }
      }
    });

    revalidatePath("/prompts");
    return actionSuccess("Prompt duplicated.", { id: duplicated.id });
  } catch (error) {
    return actionError(error);
  }
}

export async function deletePromptAction(promptId: string) {
  try {
    const { user, workspace } = await requireMutableUserContext();

    if (!workspace) {
      throw new Error("Workspace not found.");
    }

    assertRateLimit(await buildCurrentRequestRateLimitKey("prompt-delete", user.id, promptId), 10, 60_000);
    await prisma.prompt.deleteMany({
      where: {
        id: promptId,
        workspaceId: workspace.id
      }
    });

    revalidatePath("/prompts");
    revalidatePath("/dashboard");
    return actionSuccess("Prompt deleted.");
  } catch (error) {
    return actionError(error);
  }
}

export async function toggleFavoriteAction(promptId: string) {
  try {
    const { user, workspace } = await requireUserContext();

    if (!workspace) {
      throw new Error("Workspace not found.");
    }

    await prisma.prompt.findFirstOrThrow({
      where: {
        id: promptId,
        workspaceId: workspace.id,
        isHidden: false
      },
      select: {
        id: true
      }
    });

    const existing = await prisma.promptFavorite.findUnique({
      where: {
        userId_promptId: {
          userId: user.id,
          promptId
        }
      }
    });

    if (existing) {
      await prisma.promptFavorite.delete({
        where: {
          userId_promptId: {
            userId: user.id,
            promptId
          }
        }
      });
    } else {
      await prisma.promptFavorite.create({
        data: {
          userId: user.id,
          promptId
        }
      });
    }

    revalidatePath("/prompts");
    revalidatePath(`/prompts/${promptId}`);
    revalidatePath("/dashboard");
    return actionSuccess(existing ? "Removed from favorites." : "Added to favorites.");
  } catch (error) {
    return actionError(error);
  }
}

export async function createShareSnapshotAction(promptId: string, rawInput: unknown) {
  try {
    const { user, workspace } = await requireMutableUserContext();

    if (!workspace) {
      throw new Error("Workspace not found.");
    }

    const locale = await getRequestLocale();

    assertRateLimit(await buildCurrentRequestRateLimitKey("prompt-share", user.id, promptId), 12, 60_000);
    const input = shareSnapshotSchema.parse(rawInput);
    const prompt = await prisma.prompt.findFirstOrThrow({
      where: {
        id: promptId,
        workspaceId: workspace.id
      },
      include: {
        runs: {
          orderBy: { createdAt: "desc" },
          take: 1
        }
      }
    });

    const slug = await uniqueShareSlug(`${prompt.title}-${Date.now().toString(36).slice(-4)}`);
    const lastRun = prompt.runs[0];

    const snapshot = await prisma.shareSnapshot.create({
      data: {
        workspaceId: prompt.workspaceId,
        promptId: prompt.id,
        createdById: user.id,
        slug,
        title: sanitizeText(input.title),
        summary: sanitizeText(input.summary),
        excerpt: sanitizeText(input.excerpt),
        provider: lastRun?.provider ?? "mock",
        model: lastRun?.model ?? "mock-synth",
        isListed: input.isListed
      }
    });

    await createActivity({
      workspaceId: prompt.workspaceId,
      userId: user.id,
      kind: "prompt.shared",
      message: localizedText(locale, `${prompt.title} se compartió públicamente.`, `${prompt.title} shared publicly.`),
      meta: { snapshotId: snapshot.id }
    });

    revalidatePath(`/prompts/${promptId}`);
    revalidatePath("/gallery");
    return actionSuccess("Share link created.", { slug: snapshot.slug });
  } catch (error) {
    return actionError(error);
  }
}

export async function reportPromptAction(promptId: string, reason: string) {
  try {
    const { user } = await requireUserContext();
    const input = reportSchema.parse({ reason });
    assertRateLimit(await buildCurrentRequestRateLimitKey("prompt-report", user.id, promptId), 6, 60_000);

    await prisma.prompt.findFirstOrThrow({
      where: {
        id: promptId,
        isPublic: true,
        isHidden: false
      },
      select: {
        id: true
      }
    });

    await prisma.$transaction([
      prisma.report.create({
        data: {
          promptId,
          userId: user.id,
          reason: sanitizeText(input.reason)
        }
      }),
      prisma.prompt.update({
        where: { id: promptId },
        data: {
          reportCount: {
            increment: 1
          }
        }
      })
    ]);

    return actionSuccess("Prompt reported.");
  } catch (error) {
    return actionError(error);
  }
}
