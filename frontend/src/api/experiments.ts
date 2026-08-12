import { httpClient, mockDelay, useMockData } from "./client";
import { mockExperimentComparison, mockExperiments } from "@/mocks/experiments";
import type { Experiment, ExperimentComparison } from "@/types";

export async function getExperiments(): Promise<Experiment[]> {
  if (useMockData) return mockDelay(mockExperiments);
  const { data } = await httpClient.get<Experiment[]>("/experiments");
  return data;
}

export async function getExperimentById(experimentId: string): Promise<Experiment> {
  if (useMockData) return mockDelay(mockExperiments.find((e) => e.experimentId === experimentId) ?? mockExperiments[0]);
  const { data } = await httpClient.get<Experiment>(`/experiments/${experimentId}`);
  return data;
}

export async function compareExperiment(experimentId: string): Promise<ExperimentComparison> {
  if (useMockData) return mockDelay(mockExperimentComparison(experimentId));
  const { data } = await httpClient.get<ExperimentComparison>("/experiments/compare", { params: { experimentId } });
  return data;
}
