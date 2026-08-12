import type { HTMLAttributes } from "react";
import { cn } from "@/utils/cn";

export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-lg border border-border-light bg-surface-light dark:border-border-dark dark:bg-surface-dark",
        className,
      )}
      {...props}
    />
  );
}
