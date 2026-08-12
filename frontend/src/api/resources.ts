import { httpClient, mockDelay, useMockData } from "./client";
import { mockResourceSummary, mockResourceTimeseries } from "@/mocks/resources";
import type { ResourceSummary, ResourceTimeseries } from "@/types";

export async function getResourceSummary(): Promise<ResourceSummary> {
  if (useMockData) return mockDelay(mockResourceSummary);
  const { data } = await httpClient.get<ResourceSummary>("/resources/summary");
  return data;
}

export async function getResourceTimeseries(): Promise<ResourceTimeseries> {
  if (useMockData) return mockDelay(mockResourceTimeseries);
  const { data } = await httpClient.get<ResourceTimeseries>("/resources/timeseries");
  return data;
}
