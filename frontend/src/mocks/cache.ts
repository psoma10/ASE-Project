import type { CacheAnalytics, CacheEntry, CacheSummary } from "@/types";
import { isoDaysAgo, seededSeries } from "./utils";

export const mockCacheSummary: CacheSummary = {
  cacheHitRate: 68.4,
  cacheMissRate: 31.6,
  cachedTests: 823,
  cacheTimeSavedSeconds: 41200,
  totalCacheEntries: 5230,
};

export const mockCacheAnalytics: CacheAnalytics = {
  hitVsMissOverTime: Array.from({ length: 30 }, (_, i) => ({
    timestamp: isoDaysAgo(30 - i),
    hits: 60 + (i % 8) * 3,
    misses: 25 - (i % 5) * 2,
  })),
  hitRateOverTime: seededSeries(30, 65, 8),
  storageUsageOverTime: seededSeries(30, 1200, 300),
  timeSavedOverTime: seededSeries(30, 1300, 400),
};

const cacheStatuses: CacheEntry["status"][] = ["valid", "valid", "stale", "evicted"];

export const mockCacheEntries: CacheEntry[] = Array.from({ length: 40 }, (_, i) => ({
  cacheKey: `ck_${Math.random().toString(16).slice(2, 10)}`,
  test: `module${i % 6}.test${i}.ts`,
  createdAt: isoDaysAgo(30 - (i % 30)),
  lastUsed: isoDaysAgo(i % 10),
  status: cacheStatuses[i % cacheStatuses.length],
  executionTimeSavedMs: 400 + (i % 12) * 120,
}));
