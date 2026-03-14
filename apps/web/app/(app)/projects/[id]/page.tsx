import { Layers3, Sparkles } from "lucide-react";
import Link from "next/link";

import { PageHeader } from "@/components/app/page-header";
import { requireUserContext } from "@/lib/auth/session";
import { localizePath } from "@/lib/i18n";
import { getServerI18n } from "@/lib/i18n/server";
import { getProjectDetail } from "@/lib/queries/workspace";

import { Badge, Button, Card } from "@promptforge/ui";

export default async function ProjectDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { workspace } = await requireUserContext();
  const { locale, messages, t } = await getServerI18n();

  if (!workspace) {
    return <div className="text-sm text-slate-400">{messages.common.noWorkspace}</div>;
  }

  const project = await getProjectDetail((await params).id, workspace.id);

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow={messages.projectDetail.eyebrow}
        title={project.name}
        description={project.description}
        actions={
          <Link href={localizePath("/playground", locale)}>
            <Button>{messages.projectDetail.action}</Button>
          </Link>
        }
      />
      <div className="grid gap-6 xl:grid-cols-[1.08fr_0.92fr]">
        <Card className="rounded-[32px]">
          <div className="mb-6 flex items-center gap-3">
            <Sparkles className="size-5 text-cyan-200" />
            <h2 className="text-2xl font-semibold text-white">{messages.projectDetail.promptsTitle}</h2>
          </div>
          <div className="space-y-4">
            {project.prompts.map((prompt) => (
              <div key={prompt.id} className="rounded-[24px] border border-white/10 bg-white/[0.03] p-4">
                <Link href={localizePath(`/prompts/${prompt.id}`, locale)} className="text-xl font-semibold text-white transition hover:text-cyan-100">
                  {prompt.title}
                </Link>
                <p className="mt-2 text-sm leading-7 text-slate-300">{prompt.summary}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {prompt.tags.split(",").filter(Boolean).map((tag) => (
                    <Badge key={tag}>{tag}</Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Card>
        <Card className="rounded-[32px]">
          <div className="mb-6 flex items-center gap-3">
            <Layers3 className="size-5 text-cyan-200" />
            <h2 className="text-2xl font-semibold text-white">{messages.projectDetail.collectionsTitle}</h2>
          </div>
          <div className="space-y-4">
            {project.collections.map((collection) => (
              <div key={collection.id} className="rounded-[24px] border border-white/10 bg-white/[0.03] p-4">
                <div className="text-lg font-semibold text-white">{collection.name}</div>
                <div className="mt-2 text-sm text-slate-400">{collection.description}</div>
                <div className="mt-4 text-sm text-slate-500">{t("projectDetail.collectionPromptCount", { count: collection.prompts.length })}</div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
