import { useQuery } from "@tanstack/react-query";
import { compareExperiment, getExperimentById, getExperiments } from "@/api/experiments";

export function useExperiments() {
  return useQuery({ queryKey: ["experiments"], queryFn: getExperiments });
}

export function useExperiment(experimentId: string | null) {
  return useQuery({
    queryKey: ["experiments", experimentId],
    queryFn: () => getExperimentById(experimentId as string),
    enabled: !!experimentId,
  });
}

export function useExperimentComparison(experimentId: string | null) {
  return useQuery({
    queryKey: ["experiments", experimentId, "compare"],
    queryFn: () => compareExperiment(experimentId as string),
    enabled: !!experimentId,
  });
}
