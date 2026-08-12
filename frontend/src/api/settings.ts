import { httpClient, mockDelay, useMockData } from "./client";
import { mockSettings } from "@/mocks/settings";
import type { AppSettings } from "@/types";

let currentMockSettings: AppSettings = { ...mockSettings };

export async function getSettings(): Promise<AppSettings> {
  if (useMockData) return mockDelay(currentMockSettings);
  const { data } = await httpClient.get<AppSettings>("/settings");
  return data;
}

export async function updateSettings(settings: AppSettings): Promise<AppSettings> {
  if (useMockData) {
    currentMockSettings = settings;
    return mockDelay(currentMockSettings);
  }
  const { data } = await httpClient.put<AppSettings>("/settings", settings);
  return data;
}
