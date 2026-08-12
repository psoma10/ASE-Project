import type { RunStatus } from "@/types";
import { Badge } from "./Badge";

const statusConfig: Record<RunStatus, { label: string; color: "green" | "red" | "blue" | "slate" }> = {
  success: { label: "SUCCESS", color: "green" },
  failed: { label: "FAILED", color: "red" },
  running: { label: "RUNNING", color: "blue" },
  cancelled: { label: "CANCELLED", color: "slate" },
};

export function StatusBadge({ status }: { status: RunStatus }) {
  const config = statusConfig[status];
  return <Badge color={config.color}>{config.label}</Badge>;
}
