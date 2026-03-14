import type { LucideIcon } from "lucide-react";

import { Card, CardDescription, CardTitle } from "@promptforge/ui";

export function MetricCard({
  label,
  value,
  helper,
  icon: Icon
}: {
  label: string;
  value: string;
  helper: string;
  icon: LucideIcon;
}) {
  return (
    <Card className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/10 via-transparent to-transparent" />
      <div className="relative flex items-start justify-between gap-4">
        <div>
          <CardDescription>{label}</CardDescription>
          <CardTitle className="mt-4 text-4xl">{value}</CardTitle>
          <p className="mt-3 text-sm text-slate-400">{helper}</p>
        </div>
        <div className="flex size-12 items-center justify-center rounded-2xl bg-white/8 text-cyan-200">
          <Icon className="size-5" />
        </div>
      </div>
    </Card>
  );
}
