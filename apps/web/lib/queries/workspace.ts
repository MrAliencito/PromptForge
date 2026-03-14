import { prisma } from "@/lib/db/prisma";
import { parseJson } from "@/lib/utils";

export async function getWorkspaceOverview(workspaceId: string, userId: string) {
  const [workspace, prompts, runs, datasets, shareCount, activity, favorites, evalRuns] = await Promise.all([
    prisma.workspace.findUniqueOrThrow({
      where: { id: workspaceId },
      include: {
        projects: {
          orderBy: { updatedAt: "desc" }
        },
        collections: true
      }
    }),
    prisma.prompt.findMany({
      where: { workspaceId, isHidden: false },
      include: {
        project: true,
        favorites: {
          where: { userId }
        }
      },
      orderBy: { updatedAt: "desc" },
      take: 6
    }),
    prisma.run.findMany({
      where: { workspaceId },
      orderBy: { createdAt: "desc" },
      take: 8
    }),
    prisma.dataset.findMany({
      where: { workspaceId },
      include: {
        rows: true
      },
      orderBy: { updatedAt: "desc" }
    }),
    prisma.shareSnapshot.count({
      where: { workspaceId }
    }),
    prisma.activityEvent.findMany({
      where: { workspaceId },
      orderBy: { createdAt: "desc" },
      take: 10
    }),
    prisma.promptFavorite.count({
      where: {
        userId,
        prompt: {
          workspaceId
        }
      }
    }),
    prisma.evalRun.findMany({
      where: { workspaceId },
      orderBy: { createdAt: "desc" },
      take: 6
    })
  ]);

  const usageByModel = runs.reduce<Record<string, { runs: number; cost: number }>>((acc, run) => {
    acc[run.model] ??= { runs: 0, cost: 0 };
    acc[run.model].runs += 1;
    acc[run.model].cost += run.costUsd;
    return acc;
  }, {});

  return {
    workspace,
    metrics: {
      promptCount: prompts.length,
      runCount: runs.length,
      datasetCount: datasets.length,
      shareCount,
      favorites
    },
    recentPrompts: prompts.map((prompt) => ({
      ...prompt,
      tags: prompt.tags ? prompt.tags.split(",").filter(Boolean) : [],
      parameters: parseJson(prompt.parametersJson, {
        temperature: 0.7,
        maxTokens: 512,
        topP: 1
      }),
      isFavorite: prompt.favorites.length > 0
    })),
    recentRuns: runs,
    datasets,
    activity,
    evalRuns,
    usageByModel: Object.entries(usageByModel)
      .map(([model, value]) => ({ model, ...value }))
      .sort((a, b) => b.runs - a.runs)
  };
}

export async function listProjects(workspaceId: string) {
  return prisma.project.findMany({
    where: { workspaceId },
    include: {
      prompts: true,
      collections: true
    },
    orderBy: { updatedAt: "desc" }
  });
}

export async function getProjectDetail(projectId: string, workspaceId: string) {
  return prisma.project.findFirstOrThrow({
    where: {
      id: projectId,
      workspaceId
    },
    include: {
      workspace: true,
      prompts: {
        include: {
          runs: {
            take: 3,
            orderBy: { createdAt: "desc" }
          }
        },
        orderBy: { updatedAt: "desc" }
      },
      collections: {
        include: {
          prompts: true
        }
      }
    }
  });
}
