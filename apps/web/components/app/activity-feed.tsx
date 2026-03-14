"use client";

import { useI18n } from "@/components/providers/i18n-provider";
import { formatRelativeDate } from "@/lib/utils";

import { Card } from "@promptforge/ui";

export function ActivityFeed({
  items
}: {
  items: Array<{
    id: string;
    kind: string;
    message: string;
    createdAt: Date;
  }>;
}) {
  const { locale, messages } = useI18n();

  return (
    <Card className="rounded-[32px]">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.24em] text-slate-500">{messages.activityFeed.eyebrow}</p>
          <h2 className="mt-2 text-2xl font-semibold text-white">{messages.activityFeed.title}</h2>
        </div>
      </div>
      <div className="space-y-4">
        {items.map((item) => (
          <div key={item.id} className="rounded-[24px] border border-white/8 bg-white/[0.03] p-4">
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm font-medium text-white">{item.message}</p>
              <span className="text-xs uppercase tracking-[0.16em] text-slate-500">
                {messages.activityFeed.kinds[item.kind as keyof typeof messages.activityFeed.kinds] ?? item.kind}
              </span>
            </div>
            <p className="mt-2 text-xs text-slate-500">{formatRelativeDate(item.createdAt, locale)}</p>
          </div>
        ))}
      </div>
    </Card>
  );
}
