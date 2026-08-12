import { Activity, BarChart3, Brain, Cpu, Target, TrendingUp } from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Scatter,
  ScatterChart,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useFeatureImportance, useMlChartData, useMlMetrics, useMlModelStatus } from "@/hooks/useMl";
import { QueryState } from "@/components/QueryState";
import { MetricCard } from "@/components/ui/MetricCard";
import { ChartCard } from "@/components/ui/ChartCard";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { formatDateTime, formatNumber, formatPercent } from "@/utils/format";
import type { FeatureImportance, MlModelStatus } from "@/types";

function tooltipStyle() {
  return { fontSize: 12, borderRadius: 8, borderColor: "#2c2c2a" };
}

const modelStatusColor: Record<MlModelStatus["status"], "green" | "blue" | "amber"> = {
  active: "green",
  training: "blue",
  stale: "amber",
};

function FeatureImportanceBars({ features }: { features: FeatureImportance[] }) {
  const sorted = [...features].sort((a, b) => b.importance - a.importance);
  const max = Math.max(...sorted.map((f) => f.importance), 1);

  return (
    <Card className="p-4">
      <h3 className="mb-4 text-sm font-semibold text-slate-900 dark:text-slate-100">Feature Importance</h3>
      <div className="space-y-3">
        {sorted.map((feature) => (
          <div key={feature.feature} className="flex items-center gap-3">
            <span className="w-40 shrink-0 truncate text-xs text-slate-600 dark:text-slate-300">{feature.feature}</span>
            <div className="h-3 flex-1 overflow-hidden rounded-full bg-slate-100 dark:bg-white/10">
              <div
                className="h-full rounded-full bg-indigo-500"
                style={{ width: `${(feature.importance / max) * 100}%` }}
              />
            </div>
            <span className="w-12 shrink-0 text-right text-xs font-medium text-slate-500 dark:text-slate-400">
              {formatPercent(feature.importance * 100)}
            </span>
          </div>
        ))}
      </div>
    </Card>
  );
}

function ModelStatusCard({ status }: { status: MlModelStatus }) {
  return (
    <Card className="p-4">
      <h3 className="mb-4 text-sm font-semibold text-slate-900 dark:text-slate-100">Model Status</h3>
      <dl className="grid grid-cols-2 gap-4 text-sm sm:grid-cols-4">
        <div>
          <dt className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">Model</dt>
          <dd className="mt-1 font-medium text-slate-900 dark:text-slate-100">{status.modelName}</dd>
        </div>
        <div>
          <dt className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">Version</dt>
          <dd className="mt-1 font-medium text-slate-900 dark:text-slate-100">{status.version}</dd>
        </div>
        <div>
          <dt className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">Trained At</dt>
          <dd className="mt-1 font-medium text-slate-900 dark:text-slate-100">{formatDateTime(status.trainedAt)}</dd>
        </div>
        <div>
          <dt className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">Status</dt>
          <dd className="mt-1">
            <Badge color={modelStatusColor[status.status]}>{status.status.toUpperCase()}</Badge>
          </dd>
        </div>
      </dl>
    </Card>
  );
}

export default function ML() {
  const metricsQuery = useMlMetrics();
  const chartDataQuery = useMlChartData();
  const featureImportanceQuery = useFeatureImportance();
  const modelStatusQuery = useMlModelStatus();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-lg font-semibold text-slate-900 dark:text-slate-100">ML Analytics</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Performance of the test-failure prediction model.
        </p>
      </div>

      <QueryState
        isLoading={metricsQuery.isLoading}
        isError={metricsQuery.isError}
        error={metricsQuery.error}
        data={metricsQuery.data}
        onRetry={metricsQuery.refetch}
      >
        {(metrics) => (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">
            <MetricCard label="Model Accuracy" value={formatPercent(metrics.accuracy * 100)} icon={Brain} />
            <MetricCard label="Precision" value={formatPercent(metrics.precision * 100)} icon={Target} />
            <MetricCard label="Recall" value={formatPercent(metrics.recall * 100)} icon={Activity} />
            <MetricCard label="F1 Score" value={formatPercent(metrics.f1Score * 100)} icon={BarChart3} />
            <MetricCard label="ROC-AUC" value={metrics.rocAuc.toFixed(3)} icon={TrendingUp} />
            <MetricCard label="Prediction Count" value={formatNumber(metrics.predictionCount)} icon={Cpu} />
          </div>
        )}
      </QueryState>

      <QueryState
        isLoading={chartDataQuery.isLoading}
        isError={chartDataQuery.isError}
        error={chartDataQuery.error}
        data={chartDataQuery.data}
        onRetry={chartDataQuery.refetch}
      >
        {(chartData) => (
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <ChartCard title="Precision / Recall" subtitle="Precision as a function of recall">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData.precisionRecallCurve}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e1e0d9" vertical={false} />
                  <XAxis
                    dataKey="recall"
                    type="number"
                    tick={{ fontSize: 11, fill: "#898781" }}
                    tickFormatter={(v) => formatPercent(v * 100, 0)}
                  />
                  <YAxis
                    dataKey="precision"
                    tick={{ fontSize: 11, fill: "#898781" }}
                    width={36}
                    tickFormatter={(v) => formatPercent(v * 100, 0)}
                  />
                  <Tooltip
                    contentStyle={tooltipStyle()}
                    formatter={(value: number) => formatPercent(value * 100)}
                  />
                  <Line type="monotone" dataKey="precision" name="Precision" stroke="#2a78d6" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </ChartCard>

            <ChartCard title="Model Accuracy Over Time" subtitle="Accuracy trend across evaluation runs">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData.accuracyOverTime}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e1e0d9" vertical={false} />
                  <XAxis dataKey="timestamp" tickFormatter={(v) => formatDateTime(v)} tick={{ fontSize: 11, fill: "#898781" }} />
                  <YAxis tick={{ fontSize: 11, fill: "#898781" }} width={36} tickFormatter={(v) => formatPercent(v * 100, 0)} />
                  <Tooltip
                    contentStyle={tooltipStyle()}
                    labelFormatter={(v) => formatDateTime(String(v))}
                    formatter={(value: number) => formatPercent(value * 100)}
                  />
                  <Line type="monotone" dataKey="value" name="Accuracy" stroke="#1baf7a" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </ChartCard>

            <ChartCard title="Failure Probability Distribution" subtitle="Predicted failure probability buckets">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData.failureProbabilityDistribution}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e1e0d9" vertical={false} />
                  <XAxis dataKey="bucket" tick={{ fontSize: 11, fill: "#898781" }} />
                  <YAxis tick={{ fontSize: 11, fill: "#898781" }} width={36} />
                  <Tooltip contentStyle={tooltipStyle()} />
                  <Bar dataKey="count" name="Tests" fill="#eda100" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>

            <ChartCard title="Predicted vs Actual Failures" subtitle="Model predictions against observed outcomes">
              <ResponsiveContainer width="100%" height="100%">
                <ScatterChart>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e1e0d9" vertical={false} />
                  <XAxis
                    dataKey="predicted"
                    type="number"
                    name="Predicted"
                    tick={{ fontSize: 11, fill: "#898781" }}
                  />
                  <YAxis dataKey="actual" type="number" name="Actual" tick={{ fontSize: 11, fill: "#898781" }} width={36} />
                  <Tooltip contentStyle={tooltipStyle()} />
                  <Scatter data={chartData.predictedVsActual} fill="#4a3aa7" />
                </ScatterChart>
              </ResponsiveContainer>
            </ChartCard>
          </div>
        )}
      </QueryState>

      <QueryState
        isLoading={featureImportanceQuery.isLoading}
        isError={featureImportanceQuery.isError}
        error={featureImportanceQuery.error}
        data={featureImportanceQuery.data}
        onRetry={featureImportanceQuery.refetch}
        isEmpty={(data) => data.length === 0}
        emptyMessage="No feature importance data yet."
      >
        {(features) => <FeatureImportanceBars features={features} />}
      </QueryState>

      <QueryState
        isLoading={modelStatusQuery.isLoading}
        isError={modelStatusQuery.isError}
        error={modelStatusQuery.error}
        data={modelStatusQuery.data}
        onRetry={modelStatusQuery.refetch}
      >
        {(status) => <ModelStatusCard status={status} />}
      </QueryState>
    </div>
  );
}
