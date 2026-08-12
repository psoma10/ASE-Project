import type { TimeseriesPoint } from "./common";

export interface CacheSummary {
  cacheHitRate: number;
  cacheMissRate: number;
  cachedTests: number;
  cacheTimeSavedSeconds: number;
  totalCacheEntries: number;
}

export interface CacheAnalytics {
  hitVsMissOverTime: { timestamp: string; hits: number; misses: number }[];
  hitRateOverTime: TimeseriesPoint[];
  storageUsageOverTime: TimeseriesPoint[];
  timeSavedOverTime: TimeseriesPoint[];
}

export interface CacheEntry {
  cacheKey: string;
  test: string;
  createdAt: string;
  lastUsed: string;
  status: "valid" | "stale" | "evicted";
  executionTimeSavedMs: number;
}
