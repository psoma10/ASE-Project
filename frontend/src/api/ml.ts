import { httpClient, mockDelay, useMockData } from "./client";
import { mockFeatureImportance, mockMlChartData, mockMlMetrics, mockMlModelStatus, mockMlPredictions } from "@/mocks/ml";
import type { FeatureImportance, MlChartData, MlMetrics, MlModelStatus, MlPrediction } from "@/types";

export async function getMlMetrics(): Promise<MlMetrics> {
  if (useMockData) return mockDelay(mockMlMetrics);
  const { data } = await httpClient.get<MlMetrics>("/ml/metrics");
  return data;
}

export async function getFeatureImportance(): Promise<FeatureImportance[]> {
  if (useMockData) return mockDelay(mockFeatureImportance);
  const { data } = await httpClient.get<FeatureImportance[]>("/ml/feature-importance");
  return data;
}

export async function getMlChartData(): Promise<MlChartData> {
  if (useMockData) return mockDelay(mockMlChartData);
  const { data } = await httpClient.get<MlChartData>("/ml/chart-data");
  return data;
}

export async function getMlPredictions(): Promise<MlPrediction[]> {
  if (useMockData) return mockDelay(mockMlPredictions);
  const { data } = await httpClient.get<MlPrediction[]>("/ml/predictions");
  return data;
}

export async function getMlModelStatus(): Promise<MlModelStatus> {
  if (useMockData) return mockDelay(mockMlModelStatus);
  const { data } = await httpClient.get<MlModelStatus>("/ml/model-status");
  return data;
}
