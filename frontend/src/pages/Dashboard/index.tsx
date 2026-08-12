import {
  Activity,
  Database,
  Gauge,
  ListChecks,
  PlayCircle,
  ShieldCheck,
  Timer,
  TimerReset,
  Zap,
} from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useDashboardSummary, useDashboardTimeseries } from "@/hooks/useDashboard";
import { useTheme } from "@/hooks/useTheme";
import { QueryState } from "@/components/QueryState";
import { ChartCard } from "@/components/ui/ChartCard";
import { MetricCard } from "@/components/ui/MetricCard";
import { formatDate, formatDuration, formatNumber, formatPercent } from "@/utils/format";

const COLORS = {
  primary: "#6366f1",
  secondary: "#10b981",
  tertiary: "#f59e0b",
  quaternary: "#0ea5e9",
};

const axisTick = { fontSize: 11, fill: "#94a3b8" };

export default function Dashboard() {
  const summary = useDashboardSummary();
  const timeseries = useDashboardTimeseries();
  const { theme } = useTheme();

  const tooltipStyle = {
    fontSize: 12,
    borderRadius: 8,
    border: `1px solid ${theme === "dark" ? "#262a33" : "#e2e8f0"}`,
    background: theme === "dark" ? "#171a21" : "#ffffff",
    color: theme === "dark" ? "#f1f5f9" : "#0f172a",
  };

  return (
    <div className="space-y-6">
      <QueryState
        isLoading={summary.isLoading}
        isError={summary.isError}
        error={summary.error}
        data={summary.data}
        onRetry={summary.refetch}
      >
        {(data) => (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <MetricCard label="Total CI Runs" value={formatNumber(data.totalCiRuns)} icon={PlayCircle} />
            <MetricCard
              label="Average CI Duration"
              value={formatDuration(data.avgCiDurationSeconds)}
              icon={Timer}
            />
            <MetricCard
              label="Optimized CI Duration"
              value={formatDuration(data.optimizedCiDurationSeconds)}
              delta={`-${formatDuration(data.timeSavedSeconds)} vs baseline`}
              deltaTone="positive"
              icon={TimerReset}
            />
            <MetricCard
              label="Time Saved"
              value={formatDuration(data.timeSavedSeconds)}
              deltaTone="positive"
              icon={Zap}
            />
            <MetricCard label="Tests Available" value={formatNumber(data.testsAvailable)} icon={ListChecks} />
            <MetricCard label="Tests Executed" value={formatNumber(data.testsExecuted)} icon={Activity} />
            <MetricCard
              label="Tests Avoided"
              value={formatNumber(data.testsAvoided)}
              deltaTone="positive"
              icon={ShieldCheck}
            />
            <MetricCard label="Cache Hit Rate" value={formatPercent(data.cacheHitRate)} icon={Database} />
            <MetricCard
              label="Defect Detection Rate"
              value={formatPercent(data.defectDetectionRate)}
              icon={Gauge}
            />
          </div>
        )}
      </QueryState>

      <QueryState
        isLoading={timeseries.isLoading}
        isError={timeseries.isError}
        error={timeseries.error}
        data={timeseries.data}
        onRetry={timeseries.refetch}
      >
        {(data) => (
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <ChartCard title="CI Duration Over Time" subtitle="Actual pipeline duration per day">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data.ciDuration}>
                  <CartesianGrid vertical={false} stroke="rgba(148,163,184,0.2)" />
                  <XAxis dataKey="timestamp" tickFormatter={formatDate} tick={axisTick} tickLine={false} axisLine={false} />
                  <YAxis tickFormatter={(v) => formatDuration(v)} tick={axisTick} tickLine={false} axisLine={false} width={56} />
                  <Tooltip
                    contentStyle={tooltipStyle}
                    labelFormatter={(v) => formatDate(String(v))}
                    formatter={(v: number) => [formatDuration(v), "Duration"]}
                  />
                  <Line type="monotone" dataKey="value" stroke={COLORS.primary} strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </ChartCard>

            <ChartCard title="Tests Executed vs Available" subtitle="Suite coverage per run day">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data.testsExecutedVsAvailable}>
                  <CartesianGrid vertical={false} stroke="rgba(148,163,184,0.2)" />
                  <XAxis dataKey="timestamp" tickFormatter={formatDate} tick={axisTick} tickLine={false} axisLine={false} />
                  <YAxis tickFormatter={formatNumber} tick={axisTick} tickLine={false} axisLine={false} width={48} />
                  <Tooltip contentStyle={tooltipStyle} labelFormatter={(v) => formatDate(String(v))} />
                  <Legend wrapperStyle={{ fontSize: 11 }} />
                  <Area type="monotone" dataKey="available" name="Available" stroke={COLORS.quaternary} fill={COLORS.quaternary} fillOpacity={0.15} strokeWidth={2} />
                  <Area type="monotone" dataKey="executed" name="Executed" stroke={COLORS.primary} fill={COLORS.primary} fillOpacity={0.25} strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </ChartCard>

            <ChartCard title="Cache Hit vs Miss" subtitle="Cache lookups per run day">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data.cacheHitVsMiss}>
                  <CartesianGrid vertical={false} stroke="rgba(148,163,184,0.2)" />
                  <XAxis dataKey="timestamp" tickFormatter={formatDate} tick={axisTick} tickLine={false} axisLine={false} />
                  <YAxis tickFormatter={formatNumber} tick={axisTick} tickLine={false} axisLine={false} width={40} />
                  <Tooltip contentStyle={tooltipStyle} labelFormatter={(v) => formatDate(String(v))} />
                  <Legend wrapperStyle={{ fontSize: 11 }} />
                  <Bar dataKey="hits" name="Hits" fill={COLORS.secondary} radius={[4, 4, 0, 0]} />
                  <Bar dataKey="misses" name="Misses" fill={COLORS.tertiary} radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>

            <ChartCard title="Time Saved Over Time" subtitle="Estimated CI time reclaimed per day">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data.timeSaved}>
                  <CartesianGrid vertical={false} stroke="rgba(148,163,184,0.2)" />
                  <XAxis dataKey="timestamp" tickFormatter={formatDate} tick={axisTick} tickLine={false} axisLine={false} />
                  <YAxis tickFormatter={(v) => formatDuration(v)} tick={axisTick} tickLine={false} axisLine={false} width={56} />
                  <Tooltip
                    contentStyle={tooltipStyle}
                    labelFormatter={(v) => formatDate(String(v))}
                    formatter={(v: number) => [formatDuration(v), "Time Saved"]}
                  />
                  <Area type="monotone" dataKey="value" stroke={COLORS.secondary} fill={COLORS.secondary} fillOpacity={0.2} strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </ChartCard>

            <ChartCard title="Failure Detection Rate" subtitle="Defects caught by the optimized suite">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data.failureDetectionRate}>
                  <CartesianGrid vertical={false} stroke="rgba(148,163,184,0.2)" />
                  <XAxis dataKey="timestamp" tickFormatter={formatDate} tick={axisTick} tickLine={false} axisLine={false} />
                  <YAxis tickFormatter={(v) => formatPercent(v, 0)} tick={axisTick} tickLine={false} axisLine={false} width={48} domain={[0, 100]} />
                  <Tooltip
                    contentStyle={tooltipStyle}
                    labelFormatter={(v) => formatDate(String(v))}
                    formatter={(v: number) => [formatPercent(v), "Detection Rate"]}
                  />
                  <Line type="monotone" dataKey="value" stroke={COLORS.quaternary} strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </ChartCard>

            <ChartCard title="Resource Consumption" subtitle="CI runner CPU and memory usage">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data.resourceConsumption}>
                  <CartesianGrid vertical={false} stroke="rgba(148,163,184,0.2)" />
                  <XAxis dataKey="timestamp" tickFormatter={formatDate} tick={axisTick} tickLine={false} axisLine={false} />
                  <YAxis tickFormatter={(v) => formatPercent(v, 0)} tick={axisTick} tickLine={false} axisLine={false} width={48} domain={[0, 100]} />
                  <Tooltip
                    contentStyle={tooltipStyle}
                    labelFormatter={(v) => formatDate(String(v))}
                    formatter={(v: number, name: string) => [formatPercent(v), name]}
                  />
                  <Legend wrapperStyle={{ fontSize: 11 }} />
                  <Line type="monotone" dataKey="cpu" name="CPU" stroke={COLORS.primary} strokeWidth={2} dot={false} />
                  <Line type="monotone" dataKey="memory" name="Memory" stroke={COLORS.tertiary} strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </ChartCard>
          </div>
        )}
      </QueryState>
    </div>
  );
}

