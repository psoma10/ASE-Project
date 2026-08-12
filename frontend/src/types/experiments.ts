export type ExperimentMode = "TRADITIONAL" | "DEPENDENCY_BASED" | "ML_CACHE_OPTIMIZED";

export interface Experiment {
  experimentId: string;
  name: string;
  createdAt: string;
  modes: ExperimentMode[];
}

export interface ExperimentModeResult {
  mode: ExperimentMode;
  ciDurationSeconds: number;
  testsExecuted: number;
  testsSkipped: number;
  cacheHitRate: number;
  cpuUsagePercent: number;
  memoryUsageMb: number;
  failureDetectionRate: number;
  falseNegativeRate: number;
}

export interface ExperimentComparison {
  experimentId: string;
  results: ExperimentModeResult[];
}
