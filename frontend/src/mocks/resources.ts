import type { ResourceSummary, ResourceTimeseries } from "@/types";
import { seededSeries } from "./utils";

export const mockResourceSummary: ResourceSummary = {
  cpuUsagePercent: 42,
  memoryUsageMb: 2380,
  ciExecutionMinutes: 3120,
  jobCount: 842,
  containerExecutionSeconds: 187200,
  estimatedComputeSavingsPercent: 58,
};

export const mockResourceTimeseries: ResourceTimeseries = {
  cpuOverTime: seededSeries(30, 45, 12),
  memoryOverTime: seededSeries(30, 2400, 400),
  usageByMode: [
    { mode: "Traditional", cpu: 78, memory: 4200 },
    { mode: "Dependency-Based", cpu: 52, memory: 2800 },
    { mode: "ML + Cache", cpu: 34, memory: 1900 },
  ],
  savingsOverTime: seededSeries(30, 50, 15),
};
