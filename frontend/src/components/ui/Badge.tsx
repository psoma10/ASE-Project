import type { HTMLAttributes } from "react";
import { cn } from "@/utils/cn";

const colorClasses: Record<string, string> = {
  slate: "bg-slate-100 text-slate-700 dark:bg-white/10 dark:text-slate-200",
  green: "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400",
  red: "bg-red-100 text-red-700 dark:bg-red-500/15 dark:text-red-400",
  amber: "bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-400",
  blue: "bg-blue-100 text-blue-700 dark:bg-blue-500/15 dark:text-blue-400",
};

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  color?: keyof typeof colorClasses;
}

export function Badge({ color = "slate", className, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium",
        colorClasses[color],
        className,
      )}
      {...props}
    />
  );
}
