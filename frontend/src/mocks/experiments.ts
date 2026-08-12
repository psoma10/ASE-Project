import type { Experiment, ExperimentComparison } from "@/types";
import { isoDaysAgo } from "./utils";

export const mockExperiments: Experiment[] = [
  {
    experimentId: "exp-001",
    name: "Payment Service Regression Suite",
    createdAt: isoDaysAgo(12),
    modes: ["TRADITIONAL", "DEPENDENCY_BASED", "ML_CACHE_OPTIMIZED"],
  },
  {
    experimentId: "exp-002",
    name: "Full Monorepo CI Comparison",
    createdAt: isoDaysAgo(5),
    modes: ["TRADITIONAL", "DEPENDENCY_BASED", "ML_CACHE_OPTIMIZED"],
  },
];

export function mockExperimentComparison(experimentId: string): ExperimentComparison {
  return {
    experimentId,
    results: [
      {
        mode: "TRADITIONAL",
        ciDurationSeconds: 1080,
        testsExecuted: 1200,
        testsSkipped: 0,
        cacheHitRate: 0,
        cpuUsagePercent: 78,
        memoryUsageMb: 4200,
        failureDetectionRate: 96.5,
        falseNegativeRate: 3.5,
      },
      {
        mode: "DEPENDENCY_BASED",
        ciDurationSeconds: 640,
        testsExecuted: 480,
        testsSkipped: 720,
        cacheHitRate: 22,
        cpuUsagePercent: 52,
        memoryUsageMb: 2800,
        failureDetectionRate: 95.1,
        falseNegativeRate: 4.9,
      },
      {
        mode: "ML_CACHE_OPTIMIZED",
        ciDurationSeconds: 420,
        testsExecuted: 243,
        testsSkipped: 957,
        cacheHitRate: 68.4,
        cpuUsagePercent: 34,
        memoryUsageMb: 1900,
        failureDetectionRate: 94.8,
        falseNegativeRate: 5.2,
      },
    ],
  };
}
