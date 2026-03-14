import type { HTMLAttributes } from "react";

import { cn } from "../lib/cn";

export function Kbd({ className, ...props }: HTMLAttributes<HTMLElement>) {
  return (
    <kbd
      className={cn(
        "inline-flex h-7 min-w-7 items-center justify-center rounded-xl border border-white/10 bg-white/6 px-2 text-[11px] font-medium uppercase tracking-[0.2em] text-slate-300",
        className
      )}
      {...props}
    />
  );
}
