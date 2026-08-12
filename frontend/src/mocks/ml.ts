import type { FeatureImportance, MlChartData, MlMetrics, MlModelStatus, MlPrediction } from "@/types";
import { isoDaysAgo, seededSeries } from "./utils";

export const mockMlMetrics: MlMetrics = {
  accuracy: 0.91,
  precision: 0.88,
  recall: 0.85,
  f1Score: 0.865,
  rocAuc: 0.94,
  predictionCount: 18240,
};

export const mockFeatureImportance: FeatureImportance[] = [
  { feature: "Historical Failure Rate", importance: 0.32 },
  { feature: "Dependency Distance", importance: 0.24 },
  { feature: "Changed Lines", importance: 0.18 },
  { feature: "Execution Frequency", importance: 0.14 },
  { feature: "Test Execution Time", importance: 0.08 },
];

export const mockMlChartData: MlChartData = {
  precisionRecallCurve: Array.from({ length: 20 }, (_, i) => ({
    recall: i / 20,
    precision: 1 - Math.pow(i / 20, 2) * 0.5,
  })),
  accuracyOverTime: seededSeries(30, 90, 4).map((p) => ({ ...p, value: p.value / 100 })),
  failureProbabilityDistribution: Array.from({ length: 10 }, (_, i) => ({
    bucket: `${i * 10}-${i * 10 + 10}%`,
    count: Math.round(50 + Math.abs(Math.sin(i)) * 200),
  })),
  predictedVsActual: Array.from({ length: 30 }, (_, i) => ({
    timestamp: isoDaysAgo(30 - i),
    predicted: 10 + (i % 6) * 2,
    actual: 9 + (i % 7) * 2,
  })),
};

export const mockMlPredictions: MlPrediction[] = Array.from({ length: 40 }, (_, i) => ({
  testName: `module${i % 6}.test${i}.ts`,
  predictedFailureProbability: Math.round(Math.abs(Math.sin(i * 1.3)) * 100) / 100,
  actualOutcome: i % 4 === 0 ? "failed" : "passed",
  confidence: Math.round((0.6 + Math.abs(Math.cos(i))) * 100) / 100,
}));

export const mockMlModelStatus: MlModelStatus = {
  modelName: "XGBoost Failure Predictor",
  version: "v2.3.1",
  trainedAt: isoDaysAgo(4),
  status: "active",
};
