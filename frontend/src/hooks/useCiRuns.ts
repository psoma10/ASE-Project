import { useQuery } from "@tanstack/react-query";
import { getCiRunById, getCiRuns } from "@/api/ciRuns";
import type { CiRunFilters } from "@/types";

export function useCiRuns(filters?: CiRunFilters) {
  return useQuery({ queryKey: ["ciRuns", filters], queryFn: () => getCiRuns(filters) });
}

export function useCiRunDetails(runId: string) {
  return useQuery({ queryKey: ["ciRuns", runId], queryFn: () => getCiRunById(runId), enabled: !!runId });
}
