import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium tracking-tight transition-colors",
  {
    variants: {
      variant: {
        default:
          "bg-slate-100 text-slate-700 border border-slate-200/80 dark:bg-slate-800/80 dark:text-slate-300 dark:border-slate-700/60",
        accent:
          "bg-teal-50 text-teal-800 border border-teal-200/80 dark:bg-teal-400/10 dark:text-teal-300 dark:border-teal-400/25",
        amber:
          "bg-amber-50 text-amber-800 border border-amber-200/80 dark:bg-amber-400/10 dark:text-amber-300 dark:border-amber-400/25",
        sky:
          "bg-sky-50 text-sky-800 border border-sky-200/80 dark:bg-sky-400/10 dark:text-sky-300 dark:border-sky-400/25",
        rose:
          "bg-rose-50 text-rose-800 border border-rose-200/80 dark:bg-rose-400/10 dark:text-rose-300 dark:border-rose-400/25",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}
