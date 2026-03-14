import { PageHeader } from "@/components/app/page-header";
import { requireUserContext } from "@/lib/auth/session";
import { getServerI18n } from "@/lib/i18n/server";
import { listRuns } from "@/lib/queries/datasets";
import { formatCurrency, formatRelativeDate } from "@/lib/utils";

import { Badge, Card } from "@promptforge/ui";

export default async function RunsPage() {
  const { workspace } = await requireUserContext();
  const { locale, messages } = await getServerI18n();

  if (!workspace) {
    return <div className="text-sm text-slate-400">{messages.common.noWorkspace}</div>;
  }

  const { runs, evalRuns } = await listRuns(workspace.id);

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow={messages.runsPage.eyebrow}
        title={messages.runsPage.title}
        description={messages.runsPage.description}
      />
      <div className="grid gap-6 xl:grid-cols-[1.08fr_0.92fr]">
        <Card className="rounded-[32px]">
          <h2 className="text-2xl font-semibold text-white">{messages.runsPage.playgroundRuns}</h2>
          <div className="mt-6 space-y-4">
            {runs.map((run) => (
              <div key={run.id} className="rounded-[24px] border border-white/10 bg-white/[0.03] p-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="font-medium text-white">{run.model}</div>
                    <div className="text-sm text-slate-400">{run.provider}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge>{run.tokens} tokens</Badge>
                    <Badge>{formatCurrency(run.costUsd, locale)}</Badge>
                  </div>
                </div>
                <div className="mt-3 text-xs uppercase tracking-[0.18em] text-slate-500">{formatRelativeDate(run.createdAt, locale)}</div>
                <pre className="mt-4 max-h-40 overflow-y-auto whitespace-pre-wrap rounded-2xl border border-white/10 bg-slate-950/50 p-4 font-mono text-xs leading-6 text-slate-200 scrollbar-thin">
                  {run.output}
                </pre>
              </div>
            ))}
          </div>
        </Card>
        <Card className="rounded-[32px]">
          <h2 className="text-2xl font-semibold text-white">{messages.runsPage.evalRuns}</h2>
          <div className="mt-6 space-y-4">
            {evalRuns.map((evalRun) => (
              <div key={evalRun.id} className="rounded-[24px] border border-white/10 bg-white/[0.03] p-4">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge>{evalRun.provider}</Badge>
                  <Badge>{evalRun.model}</Badge>
                  <Badge>{evalRun.averageScore ? `${evalRun.averageScore.toFixed(1)}/5` : messages.common.unscored}</Badge>
                </div>
                <div className="mt-4 font-medium text-white">{evalRun.prompt.title}</div>
                <div className="text-sm text-slate-400">{evalRun.dataset.name}</div>
                <div className="mt-3 text-xs uppercase tracking-[0.18em] text-slate-500">{formatRelativeDate(evalRun.createdAt, locale)}</div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
