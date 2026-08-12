import type { Priority, TestCase, TestSelectionSummary } from "@/types";

const modules = ["payment", "auth", "order", "profile", "home", "inventory", "shipping", "notifications"];

function priorityFor(prob: number): Priority {
  if (prob >= 0.7) return "HIGH";
  if (prob >= 0.3) return "MEDIUM";
  return "LOW";
}

export const mockTests: TestCase[] = Array.from({ length: 60 }, (_, i) => {
  const failureProbability = Math.max(0.01, Math.min(0.98, Math.abs(Math.sin(i * 1.7)) * 0.95));
  const priority = priorityFor(failureProbability);
  const selected = priority !== "LOW" || i % 6 === 0;
  return {
    testName: `${modules[i % modules.length]}.test${i}.ts`,
    module: modules[i % modules.length],
    failureProbability: Math.round(failureProbability * 100) / 100,
    priority,
    dependencyRelevance: Math.round(Math.random() * 100) / 100,
    executionTimeMs: 80 + (i % 15) * 45,
    historicalFailureRate: Math.round(Math.random() * 40) / 100,
    selected,
    status: selected ? (i % 11 === 0 ? "failed" : "passed") : "skipped",
  };
});

export const mockTestSelectionSummary: TestSelectionSummary = {
  totalTests: mockTests.length,
  selectedPercentage: Math.round((mockTests.filter((t) => t.selected).length / mockTests.length) * 1000) / 10,
  byPriority: (["HIGH", "MEDIUM", "LOW"] as Priority[]).map((priority) => ({
    priority,
    count: mockTests.filter((t) => t.priority === priority).length,
  })),
};
