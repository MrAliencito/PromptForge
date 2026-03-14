import { PageHeader } from "@/components/app/page-header";
import { PromptsBoard } from "@/components/prompts/prompts-board";
import { requireUserContext } from "@/lib/auth/session";
import { prisma } from "@/lib/db/prisma";
import { getServerI18n } from "@/lib/i18n/server";
import { listPrompts } from "@/lib/queries/prompts";

export default async function PromptsPage() {
  const { user, workspace } = await requireUserContext();
  const { messages } = await getServerI18n();

  if (!workspace) {
    return <div className="text-sm text-slate-400">{messages.common.noWorkspace}</div>;
  }

  const [prompts, workspaceDetail] = await Promise.all([
    listPrompts(workspace.id, user.id),
    prisma.workspace.findUniqueOrThrow({
      where: {
        id: workspace.id
      },
      include: {
        projects: true,
        collections: true
      }
    })
  ]);

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow={messages.promptsPage.eyebrow}
        title={messages.promptsPage.title}
        description={messages.promptsPage.description}
      />
      <PromptsBoard
        prompts={prompts.map((prompt) => ({
          ...prompt,
          updatedAt: prompt.updatedAt.toISOString()
        }))}
        projects={workspaceDetail.projects.map((project) => ({ id: project.id, name: project.name }))}
        collections={workspaceDetail.collections.map((collection) => ({ id: collection.id, name: collection.name }))}
      />
    </div>
  );
}
