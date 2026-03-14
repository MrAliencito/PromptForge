"use client";

import React from "react";
import { computeTextDiff } from "@promptforge/core";

import { useI18n } from "@/components/providers/i18n-provider";

export function VersionDiffViewer({
  previous,
  current
}: {
  previous: string;
  current: string;
}) {
  const lines = computeTextDiff(previous, current);
  const { messages } = useI18n();

  return (
    <div className="overflow-hidden rounded-[28px] border border-white/10 bg-slate-950/40">
      <div className="grid grid-cols-[auto_1fr] gap-x-4 border-b border-white/10 px-4 py-3 text-xs uppercase tracking-[0.18em] text-slate-500">
        <span>{messages.versionDiff.type}</span>
        <span>{messages.versionDiff.content}</span>
      </div>
      <div className="max-h-[420px] overflow-y-auto scrollbar-thin">
        {lines.map((line, index) => (
          <div
            key={`${line.kind}-${index}`}
            className={
              line.kind === "added"
                ? "grid grid-cols-[auto_1fr] gap-x-4 bg-emerald-400/8 px-4 py-2 text-sm"
                : line.kind === "removed"
                  ? "grid grid-cols-[auto_1fr] gap-x-4 bg-rose-400/8 px-4 py-2 text-sm"
                  : "grid grid-cols-[auto_1fr] gap-x-4 px-4 py-2 text-sm"
            }
          >
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-slate-500">{line.kind}</span>
            <pre className="whitespace-pre-wrap font-mono text-xs leading-6 text-slate-200">{line.content || " "}</pre>
          </div>
        ))}
      </div>
    </div>
  );
}
