import type { TimeseriesPoint } from "./common";

export interface MlMetrics {
  accuracy: number;
  precision: number;
  recall: number;
  f1Score: number;
  rocAuc: number;
  predictionCount: number;
}

export interface FeatureImportance {
  feature: string;
  importance: number;
}

export interface MlChartData {
  precisionRecallCurve: { recall: number; precision: number }[];
  accuracyOverTime: TimeseriesPoint[];
  failureProbabilityDistribution: { bucket: string; count: number }[];
  predictedVsActual: { timestamp: string; predicted: number; actual: number }[];
}

export interface MlPrediction {
  testName: string;
  predictedFailureProbability: number;
  actualOutcome: "passed" | "failed" | null;
  confidence: number;
}

export interface MlModelStatus {
  modelName: string;
  version: string;
  trainedAt: string;
  status: "active" | "training" | "stale";
}
