import { useQuery } from "@tanstack/react-query";
import { getDashboardSummary, getDashboardTimeseries } from "@/api/dashboard";

export function useDashboardSummary() {
  return useQuery({ queryKey: ["dashboard", "summary"], queryFn: getDashboardSummary });
}

export function useDashboardTimeseries() {
  return useQuery({ queryKey: ["dashboard", "timeseries"], queryFn: getDashboardTimeseries });
}
