import { httpClient, mockDelay, useMockData } from "./client";
import { mockCacheAnalytics, mockCacheEntries, mockCacheSummary } from "@/mocks/cache";
import type { CacheAnalytics, CacheEntry, CacheSummary } from "@/types";

export async function getCacheSummary(): Promise<CacheSummary> {
  if (useMockData) return mockDelay(mockCacheSummary);
  const { data } = await httpClient.get<CacheSummary>("/cache/summary");
  return data;
}

export async function getCacheAnalytics(): Promise<CacheAnalytics> {
  if (useMockData) return mockDelay(mockCacheAnalytics);
  const { data } = await httpClient.get<CacheAnalytics>("/cache/analytics");
  return data;
}

export async function getCacheEntries(): Promise<CacheEntry[]> {
  if (useMockData) return mockDelay(mockCacheEntries);
  const { data } = await httpClient.get<CacheEntry[]>("/cache/entries");
  return data;
}

export async function clearCache(): Promise<void> {
  if (useMockData) return mockDelay(undefined);
  await httpClient.post("/cache/clear");
}
