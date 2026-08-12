import { useQuery } from "@tanstack/react-query";
import { getResourceSummary, getResourceTimeseries } from "@/api/resources";

export function useResourceSummary() {
  return useQuery({ queryKey: ["resources", "summary"], queryFn: getResourceSummary });
}

export function useResourceTimeseries() {
  return useQuery({ queryKey: ["resources", "timeseries"], queryFn: getResourceTimeseries });
}
