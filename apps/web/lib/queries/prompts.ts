import { prisma } from "@/lib/db/prisma";
import { parseJson } from "@/lib/utils";

export async function listPrompts(workspaceId: string, userId: string) {
  const prompts = await prisma.prompt.findMany({
    where: {
      workspaceId,
      isHidden: false
    },
    include: {
      project: true,
      collection: true,
      favorites: {
        where: { userId }
      },
      runs: {
        take: 1,
        orderBy: { createdAt: "desc" }
      }
    },
    orderBy: [{ isPinned: "desc" }, { updatedAt: "desc" }]
  });

  return prompts.map((prompt) => ({
    ...prompt,
    tags: prompt.tags ? prompt.tags.split(",").filter(Boolean) : [],
    parameters: parseJson(prompt.parametersJson, { temperature: 0.7, maxTokens: 512, topP: 1 }),
    isFavorite: prompt.favorites.length > 0
  }));
}

export async function getPromptDetail(promptId: string, userId: string, workspaceId: string) {
  const prompt = await prisma.prompt.findFirstOrThrow({
    where: {
      id: promptId,
      workspaceId
    },
    include: {
      project: true,
      collection: true,
      favorites: {
        where: { userId }
      },
      versions: {
        orderBy: { version: "desc" }
      },
      runs: {
        orderBy: { createdAt: "desc" },
        take: 12
      },
      shareSnapshots: {
        orderBy: { createdAt: "desc" }
      }
    }
  });

  return {
    ...prompt,
    tags: prompt.tags ? prompt.tags.split(",").filter(Boolean) : [],
    parameters: parseJson(prompt.parametersJson, { temperature: 0.7, maxTokens: 512, topP: 1 }),
    isFavorite: prompt.favorites.length > 0,
    versions: prompt.versions.map((version) => ({
      ...version,
      parameters: parseJson(version.parametersJson, { temperature: 0.7, maxTokens: 512, topP: 1 })
    }))
  };
}

export async function getPublicGallerySnapshots() {
  return prisma.shareSnapshot.findMany({
    where: {
      isListed: true,
      prompt: {
        isHidden: false
      }
    },
    include: {
      createdBy: true,
      prompt: true
    },
    orderBy: [{ views: "desc" }, { createdAt: "desc" }]
  });
}

export async function getShareSnapshot(slug: string) {
  return prisma.shareSnapshot.findFirstOrThrow({
    where: {
      slug,
      prompt: {
        isHidden: false
      }
    },
    include: {
      createdBy: true,
      prompt: {
        include: {
          project: true,
          versions: {
            orderBy: {
              version: "desc"
            },
            take: 3
          }
        }
      }
    }
  });
}
