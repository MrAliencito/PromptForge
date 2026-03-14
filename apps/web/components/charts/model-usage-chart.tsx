"use client";

import { useI18n } from "@/components/providers/i18n-provider";
import { formatCurrency } from "@/lib/utils";

import { Card } from "@promptforge/ui";

export function ModelUsageChart({
  items
}: {
  items: Array<{
    model: string;
    runs: number;
    cost: number;
  }>;
}) {
  const maxRuns = Math.max(...items.map((item) => item.runs), 1);
  const { locale, messages } = useI18n();

  return (
    <Card className="rounded-[32px]">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.24em] text-slate-500">{messages.usageChart.eyebrow}</p>
          <h2 className="mt-2 text-2xl font-semibold text-white">{messages.usageChart.title}</h2>
        </div>
      </div>
      <div className="space-y-4">
        {items.length === 0 ? (
          <div className="rounded-[24px] border border-dashed border-white/10 p-8 text-sm text-slate-400">
            {messages.usageChart.empty}
          </div>
        ) : (
          items.map((item) => (
            <div key={item.model} className="rounded-[24px] border border-white/8 bg-white/[0.03] p-4">
              <div className="flex items-center justify-between gap-3 text-sm">
                <span className="font-medium text-white">{item.model}</span>
                <span className="text-slate-400">
                  {item.runs} {messages.common.runs.toLowerCase()} · {formatCurrency(item.cost, locale)}
                </span>
              </div>
              <div className="mt-3 h-2 rounded-full bg-white/6">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-cyan-300 to-fuchsia-300"
                  style={{ width: `${(item.runs / maxRuns) * 100}%` }}
                />
              </div>
            </div>
          ))
        )}
      </div>
    </Card>
  );
}
