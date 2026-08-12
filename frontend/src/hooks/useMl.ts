import { useQuery } from "@tanstack/react-query";
import { getFeatureImportance, getMlChartData, getMlMetrics, getMlModelStatus, getMlPredictions } from "@/api/ml";

export function useMlMetrics() {
  return useQuery({ queryKey: ["ml", "metrics"], queryFn: getMlMetrics });
}

export function useFeatureImportance() {
  return useQuery({ queryKey: ["ml", "feature-importance"], queryFn: getFeatureImportance });
}

export function useMlChartData() {
  return useQuery({ queryKey: ["ml", "chart-data"], queryFn: getMlChartData });
}

export function useMlPredictions() {
  return useQuery({ queryKey: ["ml", "predictions"], queryFn: getMlPredictions });
}

export function useMlModelStatus() {
  return useQuery({ queryKey: ["ml", "model-status"], queryFn: getMlModelStatus });
}
