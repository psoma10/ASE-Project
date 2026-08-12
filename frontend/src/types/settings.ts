import type { OptimizationMode, TestSelectionMode } from "./common";

export interface AppSettings {
  testSelectionMode: TestSelectionMode;
  optimizationMode: OptimizationMode;
  mlFailureProbabilityThreshold: number;
  cacheEnabled: boolean;
  cacheRetentionDays: number;
  notifications: {
    ciFailure: boolean;
    modelPerformanceWarning: boolean;
    cacheIssues: boolean;
  };
}
