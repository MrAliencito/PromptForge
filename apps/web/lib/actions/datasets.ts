"use server";

import { datasetRowSchema, datasetSchema, manualScoreSchema, sanitizeText, slugify } from "@promptforge/core";
import { revalidatePath } from "next/cache";

import { requireMutableUserContext } from "@/lib/auth/session";
import { prisma } from "@/lib/db/prisma";
import { buildCurrentRequestRateLimitKey } from "@/lib/request-context";
import { assertRateLimit } from "@/lib/rate-limit";

import { actionError, actionSuccess, createActivity } from "./shared";

export async function createDatasetAction(rawInput: unknown) {
  try {
    const { workspace, user } = await requireMutableUserContext();

    if (!workspace) {
      throw new Error("Workspace not found.");
    }

    assertRateLimit(await buildCurrentRequestRateLimitKey("dataset-create", user.id), 10, 60_000);
    const input = datasetSchema.parse(rawInput);
    const dataset = await prisma.dataset.create({
      data: {
        workspaceId: workspace.id,
        createdById: user.id,
        name: sanitizeText(input.name),
        slug: `${slugify(input.name)}-${Math.random().toString(36).slice(2, 6)}`,
        description: sanitizeText(input.description),
        rows: {
          create: input.rows.map((row) => ({
            label: sanitizeText(row.label),
            input: sanitizeText(row.input),
            expectedOutput: sanitizeText(row.expectedOutput),
            notes: sanitizeText(row.notes)
          }))
        }
      }
    });

    await createActivity({
      workspaceId: workspace.id,
      userId: user.id,
      kind: "dataset.created",
      message: `${dataset.name} dataset created.`
    });

    revalidatePath("/datasets");
    revalidatePath("/dashboard");
    return actionSuccess("Dataset created.", { id: dataset.id });
  } catch (error) {
    return actionError(error);
  }
}

export async function addDatasetRowAction(datasetId: string, rawInput: unknown) {
  try {
    const { workspace, user } = await requireMutableUserContext();

    if (!workspace) {
      throw new Error("Workspace not found.");
    }

    assertRateLimit(await buildCurrentRequestRateLimitKey("dataset-row-create", user.id, datasetId), 18, 60_000);
    const input = datasetRowSchema.parse(rawInput);

    await prisma.dataset.findFirstOrThrow({
      where: {
        id: datasetId,
        workspaceId: workspace.id
      },
      select: {
        id: true
      }
    });

    await prisma.datasetRow.create({
      data: {
        datasetId,
        label: sanitizeText(input.label),
        input: sanitizeText(input.input),
        expectedOutput: sanitizeText(input.expectedOutput),
        notes: sanitizeText(input.notes)
      }
    });

    revalidatePath("/datasets");
    return actionSuccess("Dataset row added.");
  } catch (error) {
    return actionError(error);
  }
}

export async function saveManualScoreAction(rawInput: unknown) {
  try {
    const { workspace, user } = await requireMutableUserContext();

    if (!workspace) {
      throw new Error("Workspace not found.");
    }

    assertRateLimit(await buildCurrentRequestRateLimitKey("eval-score-save", user.id), 30, 60_000);
    const input = manualScoreSchema.parse(rawInput);

    const result = await prisma.evalResult.findFirstOrThrow({
      where: {
        id: input.resultId,
        evalRun: {
          workspaceId: workspace.id
        }
      },
      select: {
        id: true
      }
    });

    await prisma.evalResult.update({
      where: {
        id: result.id
      },
      data: {
        score: input.score,
        notes: sanitizeText(input.notes)
      }
    });

    revalidatePath("/datasets");
    revalidatePath("/runs");
    return actionSuccess("Manual score updated.");
  } catch (error) {
    return actionError(error);
  }
}
