import { httpClient, mockDelay, useMockData } from "./client";
import { mockCiRunDetails, mockCiRuns } from "@/mocks/ciRuns";
import type { CiRun, CiRunDetails, CiRunFilters } from "@/types";

export async function getCiRuns(filters?: CiRunFilters): Promise<CiRun[]> {
  if (useMockData) {
    let results = mockCiRuns;
    if (filters?.status) results = results.filter((r) => r.status === filters.status);
    if (filters?.branch) results = results.filter((r) => r.branch === filters.branch);
    if (filters?.author) results = results.filter((r) => r.author === filters.author);
    if (filters?.commit) results = results.filter((r) => r.commit.includes(filters.commit!));
    return mockDelay(results);
  }
  const { data } = await httpClient.get<CiRun[]>("/ci/runs", { params: filters });
  return data;
}

export async function getCiRunById(runId: string): Promise<CiRunDetails> {
  if (useMockData) return mockDelay(mockCiRunDetails(runId));
  const { data } = await httpClient.get<CiRunDetails>(`/ci/runs/${runId}`);
  return data;
}
