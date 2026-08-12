import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { clearCache, getCacheAnalytics, getCacheEntries, getCacheSummary } from "@/api/cache";

export function useCacheSummary() {
  return useQuery({ queryKey: ["cache", "summary"], queryFn: getCacheSummary });
}

export function useCacheAnalytics() {
  return useQuery({ queryKey: ["cache", "analytics"], queryFn: getCacheAnalytics });
}

export function useCacheEntries() {
  return useQuery({ queryKey: ["cache", "entries"], queryFn: getCacheEntries });
}

export function useClearCache() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: clearCache,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["cache"] }),
  });
}
