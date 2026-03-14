"use client";

import { ShieldAlert, UserCog } from "lucide-react";
import { startTransition } from "react";
import { toast } from "sonner";

import { moderatePromptAction, resolveReportAction, setUserRoleAction } from "@/lib/actions/admin";
import { useI18n } from "@/components/providers/i18n-provider";

import { Badge, Button, Card } from "@promptforge/ui";

export function AdminPanel({
  overview
}: {
  overview: {
    users: Array<{
      id: string;
      name: string;
      email: string;
      role: "USER" | "ADMIN";
      ownedWorkspaces: Array<{ id: string }>;
    }>;
    publicPrompts: Array<{
      id: string;
      title: string;
      reportCount: number;
      isHidden: boolean;
      createdBy: { name: string };
    }>;
    reports: Array<{
      id: string;
      reason: string;
      prompt: { title: string };
      user: { name: string } | null;
    }>;
    systemMetrics: {
      workspaces: number;
      runs: number;
      publicPrompts: number;
      flaggedPrompts: number;
    };
  };
}) {
  const { messages, t } = useI18n();

  return (
    <div className="space-y-8">
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {Object.entries(overview.systemMetrics).map(([key, value]) => (
          <Card key={key} className="rounded-[32px]">
            <div className="text-xs uppercase tracking-[0.2em] text-slate-500">
              {messages.admin.systemMetrics[key as keyof typeof messages.admin.systemMetrics] ?? key}
            </div>
            <div className="mt-4 text-4xl font-semibold text-white">{value}</div>
          </Card>
        ))}
      </div>
      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <Card className="rounded-[32px]">
          <div className="mb-6 flex items-center gap-3">
            <UserCog className="size-5 text-cyan-200" />
            <h2 className="text-2xl font-semibold text-white">{messages.admin.users}</h2>
          </div>
          <div className="space-y-3">
            {overview.users.map((user) => (
              <div key={user.id} className="flex flex-wrap items-center justify-between gap-4 rounded-[24px] border border-white/10 bg-white/[0.03] p-4">
                <div>
                  <div className="font-medium text-white">{user.name}</div>
                  <div className="text-sm text-slate-400">{user.email}</div>
                </div>
                <div className="flex items-center gap-3">
                  <Badge>{t("admin.workspacesCount", { count: user.ownedWorkspaces.length })}</Badge>
                  <select
                    className="h-10 rounded-2xl border border-white/12 bg-slate-950/60 px-3 text-sm text-white"
                    value={user.role}
                    onChange={(event) => {
                      startTransition(async () => {
                        const result = await setUserRoleAction(user.id, event.target.value as "USER" | "ADMIN");
                        if (!result.ok) {
                          toast.error(result.message);
                          return;
                        }

                        toast.success(result.message);
                        window.location.reload();
                      });
                    }}
                  >
                    <option value="USER">{messages.common.user}</option>
                    <option value="ADMIN">{messages.common.admin}</option>
                  </select>
                </div>
              </div>
            ))}
          </div>
        </Card>
        <div className="space-y-6">
          <Card className="rounded-[32px]">
            <div className="mb-6 flex items-center gap-3">
              <ShieldAlert className="size-5 text-cyan-200" />
              <h2 className="text-2xl font-semibold text-white">{messages.admin.reports}</h2>
            </div>
            <div className="space-y-3">
              {overview.reports.map((report) => (
                <div key={report.id} className="rounded-[24px] border border-white/10 bg-white/[0.03] p-4">
                  <div className="font-medium text-white">{report.prompt.title}</div>
                  <div className="mt-2 text-sm text-slate-400">{report.reason}</div>
                  <div className="mt-4 flex items-center justify-between gap-3">
                    <span className="text-xs text-slate-500">
                      {t("admin.reportedBy", { name: report.user?.name ?? messages.admin.anonymous })}
                    </span>
                    <Button
                      variant="secondary"
                      onClick={() => {
                        startTransition(async () => {
                          const result = await resolveReportAction(report.id);
                          if (!result.ok) {
                            toast.error(result.message);
                            return;
                          }

                          toast.success(result.message);
                          window.location.reload();
                        });
                      }}
                    >
                      {messages.admin.resolve}
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </Card>
          <Card className="rounded-[32px]">
            <h2 className="text-2xl font-semibold text-white">{messages.admin.publicPrompts}</h2>
            <div className="mt-6 space-y-3">
              {overview.publicPrompts.map((prompt) => (
                <div key={prompt.id} className="rounded-[24px] border border-white/10 bg-white/[0.03] p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <div className="font-medium text-white">{prompt.title}</div>
                      <div className="text-sm text-slate-400">{t("admin.byAuthor", { name: prompt.createdBy.name })}</div>
                    </div>
                    <Badge>{t("admin.reportsCount", { count: prompt.reportCount })}</Badge>
                  </div>
                  <div className="mt-4">
                    <Button
                      variant={prompt.isHidden ? "secondary" : "destructive"}
                      onClick={() => {
                        startTransition(async () => {
                          const result = await moderatePromptAction(prompt.id, !prompt.isHidden);
                          if (!result.ok) {
                            toast.error(result.message);
                            return;
                          }

                          toast.success(result.message);
                          window.location.reload();
                        });
                      }}
                    >
                      {prompt.isHidden ? messages.admin.restorePrompt : messages.admin.hidePrompt}
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
