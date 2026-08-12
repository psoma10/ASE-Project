import { httpClient, mockDelay, useMockData } from "./client";
import { mockTestSelectionSummary, mockTests } from "@/mocks/tests";
import type { TestCase, TestFilters, TestSelectionSummary } from "@/types";

export async function getTests(filters?: TestFilters): Promise<TestCase[]> {
  if (useMockData) {
    let results = mockTests;
    if (filters?.priority) results = results.filter((t) => t.priority === filters.priority);
    if (filters?.selected !== undefined) results = results.filter((t) => t.selected === filters.selected);
    if (filters?.module) results = results.filter((t) => t.module === filters.module);
    if (filters?.status) results = results.filter((t) => t.status === filters.status);
    return mockDelay(results);
  }
  const { data } = await httpClient.get<TestCase[]>("/tests", { params: filters });
  return data;
}

export async function getTestSelectionSummary(): Promise<TestSelectionSummary> {
  if (useMockData) return mockDelay(mockTestSelectionSummary);
  const { data } = await httpClient.get<TestSelectionSummary>("/tests/selection");
  return data;
}

export async function getTestsForRun(runId: string): Promise<TestCase[]> {
  if (useMockData) return mockDelay(mockTests.slice(0, 20));
  const { data } = await httpClient.get<TestCase[]>(`/ci/runs/${runId}/tests`);
  return data;
}
