import { Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Cpu, MemoryStick, Clock, Layers, Box, TrendingDown } from "lucide-react";
import { useResourceSummary, useResourceTimeseries } from "@/hooks/useResources";
import { ChartCard } from "@/components/ui/ChartCard";
import { MetricCard } from "@/components/ui/MetricCard";
import { QueryState } from "@/components/QueryState";
import { formatDate, formatNumber, formatPercent } from "@/utils/format";
import type { TimeseriesPoint } from "@/types";

const MODE_COLORS: Record<string, string> = {
  Traditional: "#64748b",
  "Dependency-Based": "#6366f1",
  "ML + Cache": "#0d9488",
};

function toChartPoints(points: TimeseriesPoint[]) {
  return points.map((p) => ({ timestamp: formatDate(p.timestamp), value: p.value }));
}

export default function Resources() {
  const summaryQuery = useResourceSummary();
  const timeseriesQuery = useResourceTimeseries();

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-lg font-semibold text-slate-900 dark:text-slate-50">Resource Analytics</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">Infrastructure usage and compute savings</p>
      </div>

      <QueryState
        isLoading={summaryQuery.isLoading}
        isError={summaryQuery.isError}
        error={summaryQuery.error}
        data={summaryQuery.data}
        onRetry={() => summaryQuery.refetch()}
      >
        {(summary) => (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
            <MetricCard label="CPU Usage" value={formatPercent(summary.cpuUsagePercent)} icon={Cpu} />
            <MetricCard label="Memory Usage" value={`${formatNumber(summary.memoryUsageMb)} MB`} icon={MemoryStick} />
            <MetricCard label="CI Execution Minutes" value={formatNumber(summary.ciExecutionMinutes)} icon={Clock} />
            <MetricCard label="Number of Jobs" value={formatNumber(summary.jobCount)} icon={Layers} />
            <MetricCard
              label="Container Execution Time"
              value={`${formatNumber(Math.round(summary.containerExecutionSeconds / 60))} min`}
              icon={Box}
            />
            <MetricCard
              label="Estimated Compute Savings"
              value={formatPercent(summary.estimatedComputeSavingsPercent)}
              deltaTone="positive"
              icon={TrendingDown}
            />
          </div>
        )}
      </QueryState>

      <QueryState
        isLoading={timeseriesQuery.isLoading}
        isError={timeseriesQuery.isError}
        error={timeseriesQuery.error}
        data={timeseriesQuery.data}
        onRetry={() => timeseriesQuery.refetch()}
      >
        {(timeseries) => (
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <ChartCard title="CPU Over Time" subtitle="CPU usage percentage">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={toChartPoints(timeseries.cpuOverTime)} margin={{ top: 8, right: 16, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="currentColor" className="text-border-light dark:text-border-dark" vertical={false} />
                  <XAxis dataKey="timestamp" tick={{ fontSize: 11 }} stroke="currentColor" className="text-slate-500 dark:text-slate-400" />
                  <YAxis tick={{ fontSize: 11 }} stroke="currentColor" className="text-slate-500 dark:text-slate-400" tickFormatter={(v: number) => `${v}%`} />
                  <Tooltip formatter={(value: number) => formatPercent(value)} contentStyle={{ fontSize: 12, borderRadius: 8 }} />
                  <Line type="monotone" dataKey="value" name="CPU Usage" stroke="#6366f1" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </ChartCard>

            <ChartCard title="Memory Over Time" subtitle="Memory usage in MB">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={toChartPoints(timeseries.memoryOverTime)} margin={{ top: 8, right: 16, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="currentColor" className="text-border-light dark:text-border-dark" vertical={false} />
                  <XAxis dataKey="timestamp" tick={{ fontSize: 11 }} stroke="currentColor" className="text-slate-500 dark:text-slate-400" />
                  <YAxis tick={{ fontSize: 11 }} stroke="currentColor" className="text-slate-500 dark:text-slate-400" tickFormatter={(v: number) => `${formatNumber(v)} MB`} />
                  <Tooltip formatter={(value: number) => `${formatNumber(value)} MB`} contentStyle={{ fontSize: 12, borderRadius: 8 }} />
                  <Line type="monotone" dataKey="value" name="Memory Usage" stroke="#0d9488" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </ChartCard>

            <ChartCard title="Resource Usage by CI Mode" subtitle="CPU usage percentage by execution mode">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={timeseries.usageByMode} margin={{ top: 8, right: 16, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="currentColor" className="text-border-light dark:text-border-dark" vertical={false} />
                  <XAxis dataKey="mode" tick={{ fontSize: 12 }} stroke="currentColor" className="text-slate-500 dark:text-slate-400" />
                  <YAxis tick={{ fontSize: 11 }} stroke="currentColor" className="text-slate-500 dark:text-slate-400" tickFormatter={(v: number) => `${v}%`} />
                  <Tooltip formatter={(value: number) => formatPercent(value)} contentStyle={{ fontSize: 12, borderRadius: 8 }} />
                  <Bar dataKey="cpu" name="CPU Usage" radius={[4, 4, 0, 0]} maxBarSize={72}>
                    {timeseries.usageByMode.map((entry) => (
                      <Cell key={entry.mode} fill={MODE_COLORS[entry.mode] ?? "#6366f1"} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>

            <ChartCard title="Resource Savings" subtitle="Estimated compute savings over time">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={toChartPoints(timeseries.savingsOverTime)} margin={{ top: 8, right: 16, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="savingsGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#0d9488" stopOpacity={0.35} />
                      <stop offset="100%" stopColor="#0d9488" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="currentColor" className="text-border-light dark:text-border-dark" vertical={false} />
                  <XAxis dataKey="timestamp" tick={{ fontSize: 11 }} stroke="currentColor" className="text-slate-500 dark:text-slate-400" />
                  <YAxis tick={{ fontSize: 11 }} stroke="currentColor" className="text-slate-500 dark:text-slate-400" tickFormatter={(v: number) => `${v}%`} />
                  <Tooltip formatter={(value: number) => formatPercent(value)} contentStyle={{ fontSize: 12, borderRadius: 8 }} />
                  <Area type="monotone" dataKey="value" name="Compute Savings" stroke="#0d9488" strokeWidth={2} fill="url(#savingsGradient)" />
                </AreaChart>
              </ResponsiveContainer>
            </ChartCard>
          </div>
        )}
      </QueryState>
    </div>
  );
}
