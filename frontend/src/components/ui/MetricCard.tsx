import type { LucideIcon } from "lucide-react";
import { Card } from "./Card";
import { cn } from "@/utils/cn";

interface MetricCardProps {
  label: string;
  value: string;
  delta?: string;
  deltaTone?: "positive" | "negative" | "neutral";
  icon?: LucideIcon;
}

const toneClasses: Record<string, string> = {
  positive: "text-emerald-600 dark:text-emerald-400",
  negative: "text-red-600 dark:text-red-400",
  neutral: "text-slate-500 dark:text-slate-400",
};

export function MetricCard({ label, value, delta, deltaTone = "neutral", icon: Icon }: MetricCardProps) {
  return (
    <Card className="p-4">
      <div className="flex items-start justify-between">
        <span className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
          {label}
        </span>
        {Icon && <Icon className="h-4 w-4 text-slate-400" />}
      </div>
      <div className="mt-2 text-2xl font-semibold text-slate-900 dark:text-slate-50">{value}</div>
      {delta && <div className={cn("mt-1 text-xs font-medium", toneClasses[deltaTone])}>{delta}</div>}
    </Card>
  );
}
