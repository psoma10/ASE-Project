import type { ReactNode } from "react";
import { PageSkeleton } from "./ui/LoadingSkeleton";
import { EmptyState } from "./ui/EmptyState";
import { ErrorState } from "./ui/ErrorState";
import { toApiError } from "@/api/client";

interface QueryStateProps<T> {
  isLoading: boolean;
  isError: boolean;
  error: unknown;
  data: T | undefined;
  onRetry?: () => void;
  isEmpty?: (data: T) => boolean;
  emptyMessage?: string;
  children: (data: T) => ReactNode;
}

export function QueryState<T>({
  isLoading,
  isError,
  error,
  data,
  onRetry,
  isEmpty,
  emptyMessage,
  children,
}: QueryStateProps<T>) {
  if (isLoading) return <PageSkeleton />;
  if (isError) return <ErrorState message={toApiError(error).message} onRetry={onRetry} />;
  if (data === undefined || (isEmpty && isEmpty(data))) {
    return <EmptyState message={emptyMessage} />;
  }
  return <>{children(data)}</>;
}
