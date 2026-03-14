import { prisma } from "@/lib/db/prisma";

export async function getAdminOverview() {
  const [users, publicPrompts, reports, workspaces, runs] = await Promise.all([
    prisma.user.findMany({
      orderBy: { createdAt: "desc" },
      include: {
        ownedWorkspaces: true
      }
    }),
    prisma.prompt.findMany({
      where: {
        isPublic: true
      },
      include: {
        createdBy: true,
        reports: true
      },
      orderBy: [{ reportCount: "desc" }, { updatedAt: "desc" }]
    }),
    prisma.report.findMany({
      where: {
        resolvedAt: null
      },
      include: {
        prompt: true,
        user: true
      },
      orderBy: { createdAt: "desc" }
    }),
    prisma.workspace.count(),
    prisma.run.count()
  ]);

  return {
    users,
    publicPrompts,
    reports,
    systemMetrics: {
      workspaces,
      runs,
      publicPrompts: publicPrompts.length,
      flaggedPrompts: publicPrompts.filter((prompt) => prompt.reportCount > 0).length
    }
  };
}
