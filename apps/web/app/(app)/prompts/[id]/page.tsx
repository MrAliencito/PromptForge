import { PageHeader } from "@/components/app/page-header";
import { PromptWorkbench } from "@/components/prompts/prompt-workbench";
import { requireUserContext } from "@/lib/auth/session";
import { getServerI18n } from "@/lib/i18n/server";
import { getPromptDetail } from "@/lib/queries/prompts";

export default async function PromptDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { user, workspace } = await requireUserContext();
  const { messages } = await getServerI18n();

  if (!workspace) {
    return <div className="text-sm text-slate-400">{messages.common.noWorkspace}</div>;
  }

  const prompt = await getPromptDetail((await params).id, user.id, workspace.id);

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow={messages.promptDetail.eyebrow}
        title={prompt.title}
        description={messages.promptDetail.description}
      />
      <PromptWorkbench prompt={prompt} />
    </div>
  );
}
