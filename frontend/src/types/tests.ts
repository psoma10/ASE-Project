import type { Priority } from "./common";

export interface TestCase {
  testName: string;
  module: string;
  failureProbability: number;
  priority: Priority;
  dependencyRelevance: number;
  executionTimeMs: number;
  historicalFailureRate: number;
  selected: boolean;
  status?: "passed" | "failed" | "skipped";
}

export interface TestSelectionSummary {
  totalTests: number;
  selectedPercentage: number;
  byPriority: { priority: Priority; count: number }[];
}

export interface TestFilters {
  priority?: Priority;
  selected?: boolean;
  module?: string;
  status?: "passed" | "failed" | "skipped";
}
