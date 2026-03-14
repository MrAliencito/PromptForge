import { prisma } from "@/lib/db/prisma";

export async function listDatasets(workspaceId: string) {
  return prisma.dataset.findMany({
    where: { workspaceId },
    include: {
      rows: true,
      evalRuns: {
        include: {
          prompt: true,
          results: true
        },
        orderBy: { createdAt: "desc" }
      }
    },
    orderBy: { updatedAt: "desc" }
  });
}

export async function listRuns(workspaceId: string) {
  const [runs, evalRuns] = await Promise.all([
    prisma.run.findMany({
      where: { workspaceId },
      include: {
        prompt: true
      },
      orderBy: { createdAt: "desc" }
    }),
    prisma.evalRun.findMany({
      where: { workspaceId },
      include: {
        dataset: true,
        prompt: true,
        results: true
      },
      orderBy: { createdAt: "desc" }
    })
  ]);

  return { runs, evalRuns };
}
