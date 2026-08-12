import { httpClient, mockDelay, useMockData } from "./client";
import { mockAffected, mockDependencyGraph } from "@/mocks/dependencies";
import type { AffectedResult, DependencyGraph } from "@/types";

export async function getDependencyGraph(): Promise<DependencyGraph> {
  if (useMockData) return mockDelay(mockDependencyGraph);
  const { data } = await httpClient.get<DependencyGraph>("/dependencies/graph");
  return data;
}

export async function getAffected(changedFile: string): Promise<AffectedResult> {
  if (useMockData) return mockDelay(mockAffected(changedFile));
  const { data } = await httpClient.get<AffectedResult>("/dependencies/affected", { params: { changedFile } });
  return data;
}
