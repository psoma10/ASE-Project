import { useMemo, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useTests, useTestSelectionSummary } from "@/hooks/useTests";
import { QueryState } from "@/components/QueryState";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { MetricCard } from "@/components/ui/MetricCard";
import { ChartCard } from "@/components/ui/ChartCard";
import { DataTable, type DataTableColumn } from "@/components/ui/DataTable";
import { FilterBar } from "@/components/ui/FilterBar";
import { Dropdown } from "@/components/ui/Dropdown";
import { Pagination } from "@/components/ui/Pagination";
import { formatPercent } from "@/utils/format";
import type { Priority, TestCase, TestFilters } from "@/types";

const PAGE_SIZE = 10;

const priorityBadgeColor: Record<Priority, "red" | "amber" | "blue"> = {
  HIGH: "red",
  MEDIUM: "amber",
  LOW: "blue",
};

const priorityChartColor: Record<Priority, string> = {
  HIGH: "#ef4444",
  MEDIUM: "#f59e0b",
  LOW: "#3b82f6",
};

type StatusFilter = "all" | "selected" | "skipped" | "failed";

export default function Tests() {
  const [priorityFilter, setPriorityFilter] = useState<Priority | "all">("all");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [moduleFilter, setModuleFilter] = useState<string>("all");
  const [page, setPage] = useState(1);

  const allTests = useTests();

  const filters = useMemo<TestFilters>(() => {
    const next: TestFilters = {};
    if (priorityFilter !== "all") next.priority = priorityFilter;
    if (moduleFilter !== "all") next.module = moduleFilter;
    if (statusFilter === "selected") next.selected = true;
    if (statusFilter === "skipped") next.status = "skipped";
    if (statusFilter === "failed") next.status = "failed";
    return next;
  }, [priorityFilter, statusFilter, moduleFilter]);

  const testsQuery = useTests(filters);
  const summaryQuery = useTestSelectionSummary();

  const moduleOptions = useMemo(() => {
    const modules = Array.from(new Set((allTests.data ?? []).map((t) => t.module))).sort();
    return [{ label: "All modules", value: "all" }, ...modules.map((m) => ({ label: m, value: m }))];
  }, [allTests.data]);

  const columns: DataTableColumn<TestCase>[] = [
    { key: "testName", header: "Test Name", render: (t) => <span className="font-medium">{t.testName}</span> },
    { key: "module", header: "Module", render: (t) => t.module },
    {
      key: "failureProbability",
      header: "Failure Probability",
      render: (t) => formatPercent(t.failureProbability * 100, 0),
    },
    {
      key: "priority",
      header: "Priority",
      render: (t) => <Badge color={priorityBadgeColor[t.priority]}>{t.priority}</Badge>,
    },
    {
      key: "dependencyRelevance",
      header: "Dependency Relevance",
      render: (t) => formatPercent(t.dependencyRelevance * 100, 0),
    },
    { key: "executionTimeMs", header: "Execution Time", render: (t) => `${t.executionTimeMs} ms` },
    {
      key: "historicalFailureRate",
      header: "Historical Failure Rate",
      render: (t) => formatPercent(t.historicalFailureRate * 100, 0),
    },
    {
      key: "selected",
      header: "Selected",
      render: (t) => (
        <Badge color={t.selected ? "green" : "slate"}>{t.selected ? "Selected" : "Not Selected"}</Badge>
      ),
    },
  ];

  return (
    <div className="flex flex-col gap-4">
      <div>
        <h1 className="text-lg font-semibold text-slate-900 dark:text-slate-50">Test Selection</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Understand which tests were selected for the run and why.
        </p>
      </div>

      <QueryState
        isLoading={summaryQuery.isLoading}
        isError={summaryQuery.isError}
        error={summaryQuery.error}
        data={summaryQuery.data}
        onRetry={summaryQuery.refetch}
      >
        {(summary) => (
          <>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <MetricCard label="Total Tests" value={String(summary.totalTests)} />
              <MetricCard label="Selection Percentage" value={formatPercent(summary.selectedPercentage)} />
              <MetricCard
                label="High Priority Tests"
                value={String(summary.byPriority.find((p) => p.priority === "HIGH")?.count ?? 0)}
              />
            </div>

            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
              <ChartCard title="Priority Distribution" subtitle="Tests grouped by assigned priority">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={summary.byPriority}
                      dataKey="count"
                      nameKey="priority"
                      innerRadius={55}
                      outerRadius={85}
                      paddingAngle={2}
                    >
                      {summary.byPriority.map((entry) => (
                        <Cell key={entry.priority} fill={priorityChartColor[entry.priority]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </ChartCard>

              <ChartCard title="Failure Probability" subtitle="Top 10 tests by failure probability">
                <ProbabilityChart tests={allTests.data ?? []} />
              </ChartCard>
            </div>
          </>
        )}
      </QueryState>

      <Card className="p-4">
        <FilterBar>
          <Dropdown
            value={priorityFilter}
            onChange={(e) => {
              setPriorityFilter(e.target.value as Priority | "all");
              setPage(1);
            }}
            options={[
              { label: "All priorities", value: "all" },
              { label: "High priority", value: "HIGH" },
              { label: "Medium priority", value: "MEDIUM" },
              { label: "Low priority", value: "LOW" },
            ]}
          />
          <Dropdown
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value as StatusFilter);
              setPage(1);
            }}
            options={[
              { label: "All statuses", value: "all" },
              { label: "Selected", value: "selected" },
              { label: "Skipped", value: "skipped" },
              { label: "Failed", value: "failed" },
            ]}
          />
          <Dropdown
            value={moduleFilter}
            onChange={(e) => {
              setModuleFilter(e.target.value);
              setPage(1);
            }}
            options={moduleOptions}
          />
        </FilterBar>
      </Card>

      <Card className="p-4">
        <QueryState
          isLoading={testsQuery.isLoading}
          isError={testsQuery.isError}
          error={testsQuery.error}
          data={testsQuery.data}
          onRetry={testsQuery.refetch}
          isEmpty={(data) => data.length === 0}
          emptyMessage="No tests match the selected filters."
        >
          {(tests) => {
            const pageCount = Math.max(1, Math.ceil(tests.length / PAGE_SIZE));
            const currentPage = Math.min(page, pageCount);
            const pageData = tests.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);
            return (
              <div className="flex flex-col gap-3">
                <DataTable columns={columns} data={pageData} rowKey={(t) => t.testName} />
                <Pagination page={currentPage} pageCount={pageCount} onPageChange={setPage} />
              </div>
            );
          }}
        </QueryState>
      </Card>
    </div>
  );
}

function ProbabilityChart({ tests }: { tests: TestCase[] }) {
  const topTests = useMemo(
    () =>
      [...tests]
        .sort((a, b) => b.failureProbability - a.failureProbability)
        .slice(0, 10)
        .map((t) => ({ ...t, probabilityPercent: Math.round(t.failureProbability * 100) })),
    [tests],
  );

  if (topTests.length === 0) {
    return <p className="text-sm text-slate-500 dark:text-slate-400">No test data available.</p>;
  }

  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={topTests} layout="vertical" margin={{ left: 24 }}>
        <CartesianGrid strokeDasharray="3 3" horizontal={false} />
        <XAxis type="number" domain={[0, 100]} tickFormatter={(v) => `${v}%`} fontSize={12} />
        <YAxis type="category" dataKey="testName" width={110} fontSize={11} />
        <Tooltip formatter={(value: number) => `${value}%`} />
        <Bar dataKey="probabilityPercent" radius={[0, 4, 4, 0]}>
          {topTests.map((t) => (
            <Cell key={t.testName} fill={priorityChartColor[t.priority]} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
