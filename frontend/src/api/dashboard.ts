import { httpClient, mockDelay, useMockData } from "./client";
import { mockDashboardSummary, mockDashboardTimeseries } from "@/mocks/dashboard";
import type { DashboardSummary, DashboardTimeseries } from "@/types";

export async function getDashboardSummary(): Promise<DashboardSummary> {
  if (useMockData) return mockDelay(mockDashboardSummary);
  const { data } = await httpClient.get<DashboardSummary>("/dashboard/summary");
  return data;
}

export async function getDashboardTimeseries(): Promise<DashboardTimeseries> {
  if (useMockData) return mockDelay(mockDashboardTimeseries);
  const { data } = await httpClient.get<DashboardTimeseries>("/dashboard/timeseries");
  return data;
}
