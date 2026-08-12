import { useQuery } from "@tanstack/react-query";
import { getAffected, getDependencyGraph } from "@/api/dependencies";

export function useDependencyGraph() {
  return useQuery({ queryKey: ["dependencies", "graph"], queryFn: getDependencyGraph });
}

export function useAffected(changedFile: string | null) {
  return useQuery({
    queryKey: ["dependencies", "affected", changedFile],
    queryFn: () => getAffected(changedFile as string),
    enabled: !!changedFile,
  });
}
