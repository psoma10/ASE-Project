import type { TimeseriesPoint } from "./common";

export interface ResourceSummary {
  cpuUsagePercent: number;
  memoryUsageMb: number;
  ciExecutionMinutes: number;
  jobCount: number;
  containerExecutionSeconds: number;
  estimatedComputeSavingsPercent: number;
}

export interface ResourceTimeseries {
  cpuOverTime: TimeseriesPoint[];
  memoryOverTime: TimeseriesPoint[];
  usageByMode: { mode: string; cpu: number; memory: number }[];
  savingsOverTime: TimeseriesPoint[];
}
