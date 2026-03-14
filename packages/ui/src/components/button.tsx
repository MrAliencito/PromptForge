import * as React from "react";

import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "../lib/cn";

const buttonVariants = cva(
  "inline-flex items-center justify-center rounded-full text-sm font-medium transition duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary:
          "bg-cyan-400/90 px-4 py-2 text-slate-950 shadow-[0_0_40px_rgba(34,211,238,0.22)] hover:bg-cyan-300",
        secondary: "border border-white/12 bg-white/6 px-4 py-2 text-white hover:bg-white/10",
        ghost: "px-3 py-2 text-slate-300 hover:bg-white/6 hover:text-white",
        destructive: "bg-rose-500/90 px-4 py-2 text-white hover:bg-rose-400"
      },
      size: {
        sm: "h-9 text-xs",
        md: "h-11",
        lg: "h-12 px-5"
      }
    },
    defaultVariants: {
      variant: "primary",
      size: "md"
    }
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { className, variant, size, ...props },
  ref
) {
  return <button ref={ref} className={cn(buttonVariants({ variant, size }), className)} {...props} />;
});
