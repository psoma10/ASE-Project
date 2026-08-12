import { useQuery } from "@tanstack/react-query";
import { getTestSelectionSummary, getTests, getTestsForRun } from "@/api/tests";
import type { TestFilters } from "@/types";

export function useTests(filters?: TestFilters) {
  return useQuery({ queryKey: ["tests", filters], queryFn: () => getTests(filters) });
}

export function useTestSelectionSummary() {
  return useQuery({ queryKey: ["tests", "selection-summary"], queryFn: getTestSelectionSummary });
}

export function useTestsForRun(runId: string) {
  return useQuery({ queryKey: ["tests", "for-run", runId], queryFn: () => getTestsForRun(runId), enabled: !!runId });
}
