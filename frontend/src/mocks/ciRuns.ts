import type { CiRun, CiRunDetails } from "@/types";
import { isoDaysAgo } from "./utils";

const branches = ["main", "feature/payment", "feature/auth", "bugfix/cache-ttl", "release/2.4"];
const authors = ["ppoorna", "bkumar", "svarma", "rgupta", "aiyer"];
const statuses: CiRun["status"][] = ["success", "success", "success", "failed", "running", "cancelled"];

export const mockCiRuns: CiRun[] = Array.from({ length: 48 }, (_, i) => {
  const runId = String(1000 + i);
  const testsExecuted = 120 + (i % 9) * 20;
  const cacheHits = 40 + (i % 7) * 8;
  const cacheMisses = 15 + (i % 5) * 4;
  return {
    runId,
    commit: Math.random().toString(16).slice(2, 9),
    branch: branches[i % branches.length],
    author: authors[i % authors.length],
    status: statuses[i % statuses.length],
    startTime: isoDaysAgo(48 - i),
    durationSeconds: 240 + (i % 12) * 45,
    testsSelected: testsExecuted + 30,
    testsExecuted,
    cacheHits,
    cacheMisses,
    timeSavedSeconds: 300 + (i % 10) * 40,
  };
});

export function mockCiRunDetails(runId: string): CiRunDetails {
  const run = mockCiRuns.find((r) => r.runId === runId) ?? mockCiRuns[0];
  return {
    runId: run.runId,
    commit: run.commit,
    branch: run.branch,
    author: run.author,
    status: run.status,
    totalDurationSeconds: run.durationSeconds,
    baselineEstimatedDurationSeconds: run.durationSeconds + run.timeSavedSeconds,
    timeSavedSeconds: run.timeSavedSeconds,
    pipeline: [
      { name: "Change Detection", durationSeconds: 4 },
      { name: "Dependency Analysis", durationSeconds: 9 },
      { name: "Test Selection", durationSeconds: 6 },
      { name: "ML Prioritization", durationSeconds: 5 },
      { name: "Cache Lookup", durationSeconds: 3 },
      { name: "Test Execution", durationSeconds: run.durationSeconds - 40 },
      { name: "Result Storage", durationSeconds: 2 },
    ],
    testSummary: {
      total: 1200,
      selected: run.testsSelected,
      executed: run.testsExecuted,
      cached: run.cacheHits,
      passed: Math.round(run.testsExecuted * 0.92),
      failed: Math.round(run.testsExecuted * 0.05),
      skipped: Math.round(run.testsExecuted * 0.03),
    },
    cacheSummary: {
      hits: run.cacheHits,
      misses: run.cacheMisses,
      timeSavedSeconds: Math.round(run.timeSavedSeconds * 0.6),
    },
    mlSummary: {
      highRisk: 12,
      mediumRisk: 34,
      lowRisk: 197,
      predictionConfidence: 0.87,
    },
  };
}
