import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCiRuns } from "@/hooks/useCiRuns";
import { QueryState } from "@/components/QueryState";
import { Card } from "@/components/ui/Card";
import { DataTable, type DataTableColumn } from "@/components/ui/DataTable";
import { FilterBar } from "@/components/ui/FilterBar";
import { Dropdown } from "@/components/ui/Dropdown";
import { SearchBar } from "@/components/ui/SearchBar";
import { Pagination } from "@/components/ui/Pagination";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { routes } from "@/router/routes";
import { formatDateTime, formatDuration, formatNumber } from "@/utils/format";
import type { CiRun, CiRunFilters } from "@/types";

const PAGE_SIZE = 10;

const statusOptions = [
  { label: "All Statuses", value: "" },
  { label: "Success", value: "success" },
  { label: "Failed", value: "failed" },
  { label: "Running", value: "running" },
  { label: "Cancelled", value: "cancelled" },
];

const durationOptions = [
  { label: "Any Duration", value: "" },
  { label: "Under 5m", value: "under5" },
  { label: "5m - 10m", value: "5to10" },
  { label: "10m - 20m", value: "10to20" },
  { label: "Over 20m", value: "over20" },
];

function matchesDuration(seconds: number, bucket: string): boolean {
  const minutes = seconds / 60;
  switch (bucket) {
    case "under5":
      return minutes < 5;
    case "5to10":
      return minutes >= 5 && minutes < 10;
    case "10to20":
      return minutes >= 10 && minutes < 20;
    case "over20":
      return minutes >= 20;
    default:
      return true;
  }
}

export default function CIRuns() {
  const navigate = useNavigate();
  const [status, setStatus] = useState("");
  const [branch, setBranch] = useState("");
  const [author, setAuthor] = useState("");
  const [commit, setCommit] = useState("");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [duration, setDuration] = useState("");
  const [page, setPage] = useState(1);

  const allRuns = useCiRuns();

  const filters: CiRunFilters = {
    status: status || undefined,
    branch: branch || undefined,
    author: author || undefined,
    commit: commit || undefined,
    dateFrom: dateFrom || undefined,
    dateTo: dateTo || undefined,
  };

  const runs = useCiRuns(filters);

  const branchOptions = useMemo(() => {
    const unique = Array.from(new Set((allRuns.data ?? []).map((r) => r.branch)));
    return [{ label: "All Branches", value: "" }, ...unique.map((b) => ({ label: b, value: b }))];
  }, [allRuns.data]);

  const authorOptions = useMemo(() => {
    const unique = Array.from(new Set((allRuns.data ?? []).map((r) => r.author)));
    return [{ label: "All Authors", value: "" }, ...unique.map((a) => ({ label: a, value: a }))];
  }, [allRuns.data]);

  const filteredByDate = (data: CiRun[]) =>
    data.filter((r) => {
      if (dateFrom && r.startTime < dateFrom) return false;
      if (dateTo && r.startTime > dateTo) return false;
      return matchesDuration(r.durationSeconds, duration);
    });

  const columns: DataTableColumn<CiRun>[] = [
    { key: "runId", header: "Run ID", render: (r) => <span className="font-medium text-slate-900 dark:text-slate-100">#{r.runId}</span> },
    { key: "commit", header: "Commit", render: (r) => <span className="font-mono text-xs">{r.commit}</span> },
    { key: "branch", header: "Branch", render: (r) => r.branch },
    { key: "author", header: "Author", render: (r) => r.author },
    { key: "status", header: "Status", render: (r) => <StatusBadge status={r.status} /> },
    { key: "startTime", header: "Start Time", render: (r) => formatDateTime(r.startTime) },
    { key: "duration", header: "Duration", render: (r) => formatDuration(r.durationSeconds) },
    {
      key: "tests",
      header: "Tests Selected / Executed",
      render: (r) => `${formatNumber(r.testsExecuted)} / ${formatNumber(r.testsSelected)}`,
    },
    { key: "cacheHits", header: "Cache Hits", render: (r) => formatNumber(r.cacheHits) },
    { key: "cacheMisses", header: "Cache Misses", render: (r) => formatNumber(r.cacheMisses) },
    { key: "timeSaved", header: "Time Saved", render: (r) => formatDuration(r.timeSavedSeconds) },
  ];

  return (
    <div className="space-y-4">
      <FilterBar>
        <SearchBar
          placeholder="Search by commit"
          value={commit}
          onChange={(e) => {
            setCommit(e.target.value);
            setPage(1);
          }}
        />
        <Dropdown
          options={statusOptions}
          value={status}
          onChange={(e) => {
            setStatus(e.target.value);
            setPage(1);
          }}
        />
        <Dropdown
          options={branchOptions}
          value={branch}
          onChange={(e) => {
            setBranch(e.target.value);
            setPage(1);
          }}
        />
        <Dropdown
          options={authorOptions}
          value={author}
          onChange={(e) => {
            setAuthor(e.target.value);
            setPage(1);
          }}
        />
        <Dropdown
          options={durationOptions}
          value={duration}
          onChange={(e) => {
            setDuration(e.target.value);
            setPage(1);
          }}
        />
        <input
          type="date"
          value={dateFrom}
          onChange={(e) => {
            setDateFrom(e.target.value);
            setPage(1);
          }}
          className="rounded-md border border-border-light bg-surface-light px-2.5 py-1.5 text-sm outline-none focus:border-indigo-500 dark:border-border-dark dark:bg-surface-dark dark:text-slate-100"
        />
        <input
          type="date"
          value={dateTo}
          onChange={(e) => {
            setDateTo(e.target.value);
            setPage(1);
          }}
          className="rounded-md border border-border-light bg-surface-light px-2.5 py-1.5 text-sm outline-none focus:border-indigo-500 dark:border-border-dark dark:bg-surface-dark dark:text-slate-100"
        />
      </FilterBar>

      <Card className="p-4">
        <QueryState
          isLoading={runs.isLoading}
          isError={runs.isError}
          error={runs.error}
          data={runs.data}
          onRetry={runs.refetch}
          isEmpty={(data) => data.length === 0}
          emptyMessage="No CI runs match these filters."
        >
          {(data) => {
            const filtered = filteredByDate(data);
            const pageCount = Math.max(Math.ceil(filtered.length / PAGE_SIZE), 1);
            const currentPage = Math.min(page, pageCount);
            const pageData = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);
            return (
              <div className="space-y-3">
                <DataTable
                  columns={columns}
                  data={pageData}
                  rowKey={(r) => r.runId}
                  onRowClick={(r) => navigate(routes.ciRunDetails(r.runId))}
                />
                <Pagination page={currentPage} pageCount={pageCount} onPageChange={setPage} />
              </div>
            );
          }}
        </QueryState>
      </Card>
    </div>
  );
}
