import type { DashboardSummary, DashboardTimeseries } from "@/types";
import { isoDaysAgo, seededSeries } from "./utils";

export const mockDashboardSummary: DashboardSummary = {
  totalCiRuns: 4821,
  avgCiDurationSeconds: 1080,
  optimizedCiDurationSeconds: 420,
  timeSavedSeconds: 660,
  testsAvailable: 1200,
  testsExecuted: 243,
  testsAvoided: 957,
  cacheHitRate: 68.4,
  defectDetectionRate: 96.2,
};

export const mockDashboardTimeseries: DashboardTimeseries = {
  ciDuration: seededSeries(30, 700, 220),
  testsExecutedVsAvailable: Array.from({ length: 30 }, (_, i) => ({
    timestamp: isoDaysAgo(30 - i),
    executed: 200 + (i % 6) * 12,
    available: 1200,
  })),
  cacheHitVsMiss: Array.from({ length: 30 }, (_, i) => ({
    timestamp: isoDaysAgo(30 - i),
    hits: 60 + (i % 8) * 3,
    misses: 25 - (i % 5) * 2,
  })),
  timeSaved: seededSeries(30, 500, 150),
  failureDetectionRate: seededSeries(30, 94, 4),
  resourceConsumption: Array.from({ length: 30 }, (_, i) => ({
    timestamp: isoDaysAgo(30 - i),
    cpu: 40 + (i % 10) * 3,
    memory: 55 + (i % 7) * 2,
  })),
};
