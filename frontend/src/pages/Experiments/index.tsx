import { useMemo, useState } from "react";
import { Bar, BarChart, CartesianGrid, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { useExperiments, useExperimentComparison } from "@/hooks/useExperiments";
import { Card } from "@/components/ui/Card";
import { ChartCard } from "@/components/ui/ChartCard";
import { DataTable, type DataTableColumn } from "@/components/ui/DataTable";
import { Dropdown } from "@/components/ui/Dropdown";
import { FilterBar } from "@/components/ui/FilterBar";
import { QueryState } from "@/components/QueryState";
import { formatDuration, formatNumber, formatPercent } from "@/utils/format";
import type { ExperimentModeResult } from "@/types";

const MODE_LABELS: Record<string, string> = {
  TRADITIONAL: "Traditional",
  DEPENDENCY_BASED: "Dependency-Based",
  ML_CACHE_OPTIMIZED: "ML + Cache Optimized",
};

const MODE_COLORS: Record<string, string> = {
  TRADITIONAL: "#64748b",
  DEPENDENCY_BASED: "#6366f1",
  ML_CACHE_OPTIMIZED: "#0d9488",
};

interface MetricRow {
  key: string;
  label: string;
  render: (result: ExperimentModeResult) => string;
}

const METRIC_ROWS: MetricRow[] = [
  { key: "ciDuration", label: "CI Duration", render: (r) => formatDuration(r.ciDurationSeconds) },
  { key: "testsExecuted", label: "Tests Executed", render: (r) => formatNumber(r.testsExecuted) },
  { key: "testsSkipped", label: "Tests Skipped", render: (r) => formatNumber(r.testsSkipped) },
  { key: "cacheHitRate", label: "Cache Hit Rate", render: (r) => formatPercent(r.cacheHitRate) },
  { key: "cpuUsage", label: "CPU Usage", render: (r) => formatPercent(r.cpuUsagePercent) },
  { key: "memoryUsage", label: "Memory Usage", render: (r) => `${formatNumber(r.memoryUsageMb)} MB` },
  { key: "detectionRate", label: "Failure Detection Rate", render: (r) => formatPercent(r.failureDetectionRate) },
  { key: "falseNegativeRate", label: "False-Negative Rate", render: (r) => formatPercent(r.falseNegativeRate) },
];

export default function Experiments() {
  const experimentsQuery = useExperiments();
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const experiments = experimentsQuery.data;
  const activeId = selectedId ?? experiments?.[0]?.experimentId ?? null;

  const comparisonQuery = useExperimentComparison(activeId);

  const tableColumns = useMemo<DataTableColumn<MetricRow>[]>(() => {
    const modes = comparisonQuery.data?.results ?? [];
    return [
      { key: "metric", header: "Metric", render: (row) => <span className="font-medium text-slate-900 dark:text-slate-100">{row.label}</span> },
      ...modes.map((result): DataTableColumn<MetricRow> => ({
        key: result.mode,
        header: MODE_LABELS[result.mode] ?? result.mode,
        render: (row) => row.render(result),
      })),
    ];
  }, [comparisonQuery.data]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h1 className="text-lg font-semibold text-slate-900 dark:text-slate-50">Experiment Comparison</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Traditional CI vs Dependency-Based CI vs ML + Cache Optimized CI
          </p>
        </div>
        <QueryState
          isLoading={experimentsQuery.isLoading}
          isError={experimentsQuery.isError}
          error={experimentsQuery.error}
          data={experiments}
          isEmpty={(data) => data.length === 0}
        >
          {(data) => (
            <FilterBar>
              <Dropdown
                options={data.map((exp) => ({ label: exp.name, value: exp.experimentId }))}
                value={activeId ?? undefined}
                onChange={(e) => setSelectedId(e.target.value)}
              />
            </FilterBar>
          )}
        </QueryState>
      </div>

      <QueryState
        isLoading={comparisonQuery.isLoading}
        isError={comparisonQuery.isError}
        error={comparisonQuery.error}
        data={comparisonQuery.data}
        onRetry={() => comparisonQuery.refetch()}
        isEmpty={(data) => data.results.length === 0}
        emptyMessage="No comparison data available for this experiment."
      >
        {(data) => {
          const chartData = data.results.map((r) => ({
            mode: MODE_LABELS[r.mode] ?? r.mode,
            modeKey: r.mode,
            ciDurationSeconds: r.ciDurationSeconds,
          }));

          return (
            <div className="space-y-4">
              <ChartCard title="CI Duration" subtitle="Total CI time by execution mode (lower is better)" height={300}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData} margin={{ top: 8, right: 16, left: 0, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="currentColor" className="text-border-light dark:text-border-dark" vertical={false} />
                    <XAxis dataKey="mode" tick={{ fontSize: 12 }} stroke="currentColor" className="text-slate-500 dark:text-slate-400" />
                    <YAxis
                      tick={{ fontSize: 12 }}
                      stroke="currentColor"
                      className="text-slate-500 dark:text-slate-400"
                      tickFormatter={(value: number) => formatDuration(value)}
                    />
                    <Tooltip
                      formatter={(value: number) => formatDuration(value)}
                      contentStyle={{ fontSize: 12, borderRadius: 8 }}
                    />
                    <Bar dataKey="ciDurationSeconds" name="CI Duration" radius={[4, 4, 0, 0]} maxBarSize={72}>
                      {chartData.map((entry) => (
                        <Cell key={entry.modeKey} fill={MODE_COLORS[entry.modeKey]} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </ChartCard>

              <Card className="p-4">
                <h3 className="mb-3 text-sm font-semibold text-slate-900 dark:text-slate-100">Comparison Table</h3>
                <DataTable columns={tableColumns} data={METRIC_ROWS} rowKey={(row) => row.key} />
              </Card>
            </div>
          );
        }}
      </QueryState>
    </div>
  );
}
