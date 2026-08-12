import type { AppSettings } from "@/types";

export const mockSettings: AppSettings = {
  testSelectionMode: "INTELLIGENT",
  optimizationMode: "BALANCED",
  mlFailureProbabilityThreshold: 0.75,
  cacheEnabled: true,
  cacheRetentionDays: 14,
  notifications: {
    ciFailure: true,
    modelPerformanceWarning: true,
    cacheIssues: false,
  },
};
