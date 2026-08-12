import type { TimeseriesPoint } from "./common";

export interface DashboardSummary {
  totalCiRuns: number;
  avgCiDurationSeconds: number;
  optimizedCiDurationSeconds: number;
  timeSavedSeconds: number;
  testsAvailable: number;
  testsExecuted: number;
  testsAvoided: number;
  cacheHitRate: number;
  defectDetectionRate: number;
}

export interface DashboardTimeseries {
  ciDuration: TimeseriesPoint[];
  testsExecutedVsAvailable: { timestamp: string; executed: number; available: number }[];
  cacheHitVsMiss: { timestamp: string; hits: number; misses: number }[];
  timeSaved: TimeseriesPoint[];
  failureDetectionRate: TimeseriesPoint[];
  resourceConsumption: { timestamp: string; cpu: number; memory: number }[];
}

export interface DashboardMetrics {
  metrics: Record<string, number>;
}
