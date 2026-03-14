import type { HTMLAttributes } from "react";

import { cn } from "../lib/cn";

export function EmptyState({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-[28px] border border-dashed border-white/12 bg-slate-950/30 p-8 text-center text-slate-300",
        className
      )}
      {...props}
    />
  );
}
