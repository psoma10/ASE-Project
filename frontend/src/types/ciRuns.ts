import type { RunStatus } from "./common";

export interface CiRun {
  runId: string;
  commit: string;
  branch: string;
  author: string;
  status: RunStatus;
  startTime: string;
  durationSeconds: number;
  testsSelected: number;
  testsExecuted: number;
  cacheHits: number;
  cacheMisses: number;
  timeSavedSeconds: number;
}

export interface PipelineStage {
  name: string;
  durationSeconds: number;
}

export interface CiRunDetails {
  runId: string;
  commit: string;
  branch: string;
  author: string;
  status: RunStatus;
  totalDurationSeconds: number;
  baselineEstimatedDurationSeconds: number;
  timeSavedSeconds: number;
  pipeline: PipelineStage[];
  testSummary: {
    total: number;
    selected: number;
    executed: number;
    cached: number;
    passed: number;
    failed: number;
    skipped: number;
  };
  cacheSummary: {
    hits: number;
    misses: number;
    timeSavedSeconds: number;
  };
  mlSummary: {
    highRisk: number;
    mediumRisk: number;
    lowRisk: number;
    predictionConfidence: number;
  };
}

export interface CiRunFilters {
  status?: string;
  branch?: string;
  author?: string;
  dateFrom?: string;
  dateTo?: string;
  commit?: string;
}
