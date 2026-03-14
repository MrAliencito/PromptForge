import * as React from "react";

import { cn } from "../lib/cn";

export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(function Input(
  { className, ...props },
  ref
) {
  return (
    <input
      ref={ref}
      className={cn(
        "h-11 w-full rounded-2xl border border-white/12 bg-slate-950/40 px-4 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-300/80 focus:ring-2 focus:ring-cyan-400/10",
        className
      )}
      {...props}
    />
  );
});
