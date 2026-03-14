import { BookMarked, FolderKanban, GalleryVerticalEnd, Rocket, Sparkles } from "lucide-react";
import Link from "next/link";

import { ActivityFeed } from "@/components/app/activity-feed";
import { MetricCard } from "@/components/app/metric-card";
import { PageHeader } from "@/components/app/page-header";
import { ModelUsageChart } from "@/components/charts/model-usage-chart";
import { FavoriteButton } from "@/components/prompts/favorite-button";
import { requireUserContext } from "@/lib/auth/session";
import { localizePath } from "@/lib/i18n";
import { getServerI18n } from "@/lib/i18n/server";
import { getWorkspaceOverview } from "@/lib/queries/workspace";

import { Badge, Button, Card } from "@promptforge/ui";

export default async function DashboardPage() {
  const { user, workspace, session } = await requireUserContext();
  const { locale, messages, t } = await getServerI18n();

  if (!workspace) {
    return <div className="text-sm text-slate-400">{messages.common.noWorkspace}</div>;
  }

  const overview = await getWorkspaceOverview(workspace.id, user.id);

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow={messages.dashboard.eyebrow}
        title={t("dashboard.title", { name: user.name.split(" ")[0] })}
        description={messages.dashboard.description}
        actions={
          <>
            <Link href={localizePath("/playground", locale)}>
              <Button variant="secondary">{messages.dashboard.openPlayground}</Button>
            </Link>
            <Link href={localizePath("/prompts", locale)}>
              <Button>{messages.dashboard.newPromptFlow}</Button>
            </Link>
          </>
        }
      />
      {session.readOnly ? (
        <Card className="rounded-[32px] border-cyan-300/15 bg-cyan-400/8">
          <div className="flex items-center gap-3">
            <Badge>{messages.dashboard.guestBadge}</Badge>
            <p className="text-sm text-cyan-100">{messages.dashboard.guestMessage}</p>
          </div>
        </Card>
      ) : null}
      {!user.completedOnboarding ? (
        <Card className="rounded-[32px] border-white/12 bg-white/[0.04]">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <Badge>{messages.dashboard.onboardingBadge}</Badge>
              <h2 className="mt-4 text-2xl font-semibold text-white">{messages.dashboard.onboardingTitle}</h2>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-300">
                {messages.dashboard.onboardingDescription}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href={localizePath("/settings", locale)}>
                <Button variant="secondary">{messages.dashboard.updateProfile}</Button>
              </Link>
              <Link href={localizePath("/prompts", locale)}>
                <Button>{messages.dashboard.createFirstPrompt}</Button>
              </Link>
            </div>
          </div>
        </Card>
      ) : null}
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        <MetricCard label={messages.dashboard.metrics.recentPrompts.label} value={String(overview.metrics.promptCount)} helper={messages.dashboard.metrics.recentPrompts.helper} icon={BookMarked} />
        <MetricCard label={messages.dashboard.metrics.runs.label} value={String(overview.metrics.runCount)} helper={messages.dashboard.metrics.runs.helper} icon={Sparkles} />
        <MetricCard label={messages.dashboard.metrics.datasets.label} value={String(overview.metrics.datasetCount)} helper={messages.dashboard.metrics.datasets.helper} icon={GalleryVerticalEnd} />
        <MetricCard label={messages.dashboard.metrics.shares.label} value={String(overview.metrics.shareCount)} helper={messages.dashboard.metrics.shares.helper} icon={Rocket} />
      </div>
      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <Card className="rounded-[32px]">
          <div className="mb-6 flex items-center justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.24em] text-slate-500">{messages.dashboard.recentPromptsEyebrow}</p>
              <h2 className="mt-2 text-2xl font-semibold text-white">{messages.dashboard.recentPromptsTitle}</h2>
            </div>
            <Link href={localizePath("/projects", locale)}>
              <Button variant="ghost">
                <FolderKanban className="mr-2 size-4" />
                {messages.dashboard.viewProjects}
              </Button>
            </Link>
          </div>
          <div className="space-y-4">
            {overview.recentPrompts.map((prompt) => (
              <Card key={prompt.id} className="rounded-[28px] border-white/8 bg-white/[0.03]">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <Link href={localizePath(`/prompts/${prompt.id}`, locale)} className="text-xl font-semibold text-white transition hover:text-cyan-100">
                      {prompt.title}
                    </Link>
                    <p className="mt-2 text-sm leading-7 text-slate-300">{prompt.summary}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {prompt.tags.map((tag) => (
                        <Badge key={tag}>{tag}</Badge>
                      ))}
                    </div>
                  </div>
                  <FavoriteButton promptId={prompt.id} initial={prompt.isFavorite} />
                </div>
              </Card>
            ))}
          </div>
        </Card>
        <div className="space-y-6">
          <ModelUsageChart items={overview.usageByModel} />
          <ActivityFeed items={overview.activity} />
        </div>
      </div>
    </div>
  );
}
