import { useMemo, useState } from "react";
import { Database, Gauge, Layers, TimerReset, Trash2 } from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useCacheAnalytics, useCacheEntries, useCacheSummary, useClearCache } from "@/hooks/useCache";
import { QueryState } from "@/components/QueryState";
import { MetricCard } from "@/components/ui/MetricCard";
import { ChartCard } from "@/components/ui/ChartCard";
import { DataTable, type DataTableColumn } from "@/components/ui/DataTable";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { SearchBar } from "@/components/ui/SearchBar";
import { formatDateTime, formatDuration, formatNumber, formatPercent } from "@/utils/format";
import type { CacheEntry } from "@/types";

const statusColor: Record<CacheEntry["status"], "green" | "amber" | "slate"> = {
  valid: "green",
  stale: "amber",
  evicted: "slate",
};

function tooltipStyle() {
  return { fontSize: 12, borderRadius: 8, borderColor: "#2c2c2a" };
}

function CacheEntriesTable({ entries }: { entries: CacheEntry[] }) {
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    if (!search.trim()) return entries;
    const term = search.toLowerCase();
    return entries.filter(
      (entry) => entry.cacheKey.toLowerCase().includes(term) || entry.test.toLowerCase().includes(term),
    );
  }, [entries, search]);

  const columns: DataTableColumn<CacheEntry>[] = [
    { key: "cacheKey", header: "Cache Key", render: (row) => <span className="font-mono text-xs">{row.cacheKey}</span> },
    { key: "test", header: "Test", render: (row) => row.test },
    { key: "createdAt", header: "Created At", render: (row) => formatDateTime(row.createdAt) },
    { key: "lastUsed", header: "Last Used", render: (row) => formatDateTime(row.lastUsed) },
    {
      key: "status",
      header: "Status",
      render: (row) => <Badge color={statusColor[row.status]}>{row.status.toUpperCase()}</Badge>,
    },
    {
      key: "executionTimeSavedMs",
      header: "Execution Time Saved",
      render: (row) => formatDuration(row.executionTimeSavedMs / 1000),
    },
  ];

  return (
    <div className="rounded-lg border border-border-light dark:border-border-dark">
      <div className="flex items-center justify-between border-b border-border-light p-4 dark:border-border-dark">
        <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">Cache Entries</h3>
        <SearchBar
          placeholder="Search cache key or test..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </div>
      <DataTable
        columns={columns}
        data={filtered}
        rowKey={(row) => row.cacheKey}
      />
      {filtered.length === 0 && (
        <div className="p-6 text-center text-sm text-slate-500 dark:text-slate-400">No cache entries match your search.</div>
      )}
    </div>
  );
}

export default function Cache() {
  const summaryQuery = useCacheSummary();
  const analyticsQuery = useCacheAnalytics();
  const entriesQuery = useCacheEntries();
  const clearCache = useClearCache();
  const [confirmOpen, setConfirmOpen] = useState(false);

  const handleClear = async () => {
    await clearCache.mutateAsync();
    setConfirmOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Cache Analytics</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            How caching reduces redundant test execution.
          </p>
        </div>
        <Button variant="danger" onClick={() => setConfirmOpen(true)}>
          <Trash2 className="h-3.5 w-3.5" />
          Clear Cache
        </Button>
      </div>

      <QueryState
        isLoading={summaryQuery.isLoading}
        isError={summaryQuery.isError}
        error={summaryQuery.error}
        data={summaryQuery.data}
        onRetry={summaryQuery.refetch}
      >
        {(summary) => (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            <MetricCard label="Cache Hit Rate" value={formatPercent(summary.cacheHitRate)} icon={Gauge} />
            <MetricCard label="Cache Miss Rate" value={formatPercent(summary.cacheMissRate)} icon={Gauge} />
            <MetricCard label="Cached Tests" value={formatNumber(summary.cachedTests)} icon={Layers} />
            <MetricCard
              label="Cache Time Saved"
              value={formatDuration(summary.cacheTimeSavedSeconds)}
              icon={TimerReset}
            />
            <MetricCard label="Total Cache Entries" value={formatNumber(summary.totalCacheEntries)} icon={Database} />
          </div>
        )}
      </QueryState>

      <QueryState
        isLoading={analyticsQuery.isLoading}
        isError={analyticsQuery.isError}
        error={analyticsQuery.error}
        data={analyticsQuery.data}
        onRetry={analyticsQuery.refetch}
      >
        {(analytics) => (
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <ChartCard title="Cache Hit/Miss Over Time" subtitle="Requests served from cache vs recomputed">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={analytics.hitVsMissOverTime}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e1e0d9" vertical={false} />
                  <XAxis dataKey="timestamp" tickFormatter={(v) => formatDateTime(v)} tick={{ fontSize: 11, fill: "#898781" }} />
                  <YAxis tick={{ fontSize: 11, fill: "#898781" }} width={36} />
                  <Tooltip contentStyle={tooltipStyle()} labelFormatter={(v) => formatDateTime(String(v))} />
                  <Bar dataKey="hits" name="Hits" fill="#2a78d6" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="misses" name="Misses" fill="#e34948" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>

            <ChartCard title="Cache Hit Rate" subtitle="Percentage of requests served from cache">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={analytics.hitRateOverTime}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e1e0d9" vertical={false} />
                  <XAxis dataKey="timestamp" tickFormatter={(v) => formatDateTime(v)} tick={{ fontSize: 11, fill: "#898781" }} />
                  <YAxis tick={{ fontSize: 11, fill: "#898781" }} width={36} />
                  <Tooltip contentStyle={tooltipStyle()} labelFormatter={(v) => formatDateTime(String(v))} />
                  <Line type="monotone" dataKey="value" name="Hit Rate" stroke="#2a78d6" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </ChartCard>

            <ChartCard title="Cache Storage Usage" subtitle="Storage consumed by cache entries over time">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={analytics.storageUsageOverTime}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e1e0d9" vertical={false} />
                  <XAxis dataKey="timestamp" tickFormatter={(v) => formatDateTime(v)} tick={{ fontSize: 11, fill: "#898781" }} />
                  <YAxis tick={{ fontSize: 11, fill: "#898781" }} width={36} />
                  <Tooltip contentStyle={tooltipStyle()} labelFormatter={(v) => formatDateTime(String(v))} />
                  <Area type="monotone" dataKey="value" name="Storage" stroke="#1baf7a" fill="#1baf7a" fillOpacity={0.2} />
                </AreaChart>
              </ResponsiveContainer>
            </ChartCard>

            <ChartCard title="Time Saved Through Caching" subtitle="Execution time saved by reusing cached results">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={analytics.timeSavedOverTime}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e1e0d9" vertical={false} />
                  <XAxis dataKey="timestamp" tickFormatter={(v) => formatDateTime(v)} tick={{ fontSize: 11, fill: "#898781" }} />
                  <YAxis tick={{ fontSize: 11, fill: "#898781" }} width={36} />
                  <Tooltip contentStyle={tooltipStyle()} labelFormatter={(v) => formatDateTime(String(v))} />
                  <Area type="monotone" dataKey="value" name="Time Saved" stroke="#eda100" fill="#eda100" fillOpacity={0.2} />
                </AreaChart>
              </ResponsiveContainer>
            </ChartCard>
          </div>
        )}
      </QueryState>

      <QueryState
        isLoading={entriesQuery.isLoading}
        isError={entriesQuery.isError}
        error={entriesQuery.error}
        data={entriesQuery.data}
        onRetry={entriesQuery.refetch}
        isEmpty={(data) => data.length === 0}
        emptyMessage="No cache entries yet."
      >
        {(entries) => <CacheEntriesTable entries={entries} />}
      </QueryState>

      <Modal open={confirmOpen} onClose={() => setConfirmOpen(false)} title="Clear Cache">
        <p className="text-sm text-slate-600 dark:text-slate-300">
          This will remove all cached test results. Subsequent runs will need to recompute them. This action cannot
          be undone.
        </p>
        <div className="mt-5 flex justify-end gap-2">
          <Button variant="secondary" onClick={() => setConfirmOpen(false)} disabled={clearCache.isPending}>
            Cancel
          </Button>
          <Button variant="danger" onClick={handleClear} disabled={clearCache.isPending}>
            {clearCache.isPending ? "Clearing..." : "Clear Cache"}
          </Button>
        </div>
      </Modal>
    </div>
  );
}
