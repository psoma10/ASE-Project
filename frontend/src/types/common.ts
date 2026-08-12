export type RunStatus = "success" | "failed" | "running" | "cancelled";

export type Priority = "HIGH" | "MEDIUM" | "LOW";

export type OptimizationMode = "SAFE" | "BALANCED" | "FAST";

export type TestSelectionMode = "FULL_SUITE" | "DEPENDENCY_BASED" | "INTELLIGENT";

export interface ApiError {
  message: string;
  code?: string;
  status?: number;
}

export interface Paginated<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
}

export interface TimeseriesPoint {
  timestamp: string;
  value: number;
}
