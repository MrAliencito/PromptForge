import { listProviderOptions } from "@promptforge/core";

import { PageHeader } from "@/components/app/page-header";
import { PlaygroundStudio } from "@/components/playground/playground-studio";
import { requireUserContext } from "@/lib/auth/session";
import { prisma } from "@/lib/db/prisma";
import { getServerI18n } from "@/lib/i18n/server";

export default async function PlaygroundPage() {
  const { workspace } = await requireUserContext();
  const { messages } = await getServerI18n();

  if (!workspace) {
    return <div className="text-sm text-slate-400">{messages.common.noWorkspace}</div>;
  }

  const prompts = await prisma.prompt.findMany({
    where: {
      workspaceId: workspace.id,
      isHidden: false
    },
    orderBy: {
      updatedAt: "desc"
    },
    select: {
      id: true,
      title: true,
      systemPrompt: true,
      userPrompt: true
    }
  });

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow={messages.playgroundPage.eyebrow}
        title={messages.playgroundPage.title}
        description={messages.playgroundPage.description}
      />
      <PlaygroundStudio prompts={prompts} providers={listProviderOptions()} />
    </div>
  );
}
