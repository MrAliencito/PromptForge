import { listProviderOptions } from "@promptforge/core";

import { DatasetStudio } from "@/components/datasets/dataset-studio";
import { PageHeader } from "@/components/app/page-header";
import { requireUserContext } from "@/lib/auth/session";
import { prisma } from "@/lib/db/prisma";
import { getServerI18n } from "@/lib/i18n/server";
import { listDatasets } from "@/lib/queries/datasets";

export default async function DatasetsPage() {
  const { workspace } = await requireUserContext();
  const { messages } = await getServerI18n();

  if (!workspace) {
    return <div className="text-sm text-slate-400">{messages.common.noWorkspace}</div>;
  }

  const [datasets, prompts] = await Promise.all([
    listDatasets(workspace.id),
    prisma.prompt.findMany({
      where: { workspaceId: workspace.id, isHidden: false },
      select: {
        id: true,
        title: true
      },
      orderBy: { updatedAt: "desc" }
    })
  ]);

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow={messages.datasetsPage.eyebrow}
        title={messages.datasetsPage.title}
        description={messages.datasetsPage.description}
      />
      <DatasetStudio
        datasets={datasets.map((dataset) => ({
          ...dataset,
          evalRuns: dataset.evalRuns.map((evalRun) => ({
            ...evalRun,
            createdAt: evalRun.createdAt.toISOString()
          }))
        }))}
        prompts={prompts}
        providers={listProviderOptions()}
      />
    </div>
  );
}
