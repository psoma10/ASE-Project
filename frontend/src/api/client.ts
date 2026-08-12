import axios from "axios";
import type { ApiError } from "@/types";

export const httpClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:8000/api",
  timeout: 15_000,
});

export const useMockData = import.meta.env.VITE_USE_MOCK_DATA !== "false";

const MOCK_LATENCY_MS = 350;

export function mockDelay<T>(data: T): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(data), MOCK_LATENCY_MS));
}

export function toApiError(error: unknown): ApiError {
  if (axios.isAxiosError(error)) {
    return {
      message: error.response?.data?.message ?? error.message ?? "Request failed.",
      code: error.code,
      status: error.response?.status,
    };
  }
  return { message: error instanceof Error ? error.message : "Unexpected error." };
}
