import type { ReactNode } from "react";
import { useParams } from "react-router-dom";
import { useCiRunDetails } from "@/hooks/useCiRuns";
import { QueryState } from "@/components/QueryState";
import { Card } from "@/components/ui/Card";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { formatDuration, formatNumber, formatPercent } from "@/utils/format";

function SummaryItem({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div>
      <div className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">{label}</div>
      <div className="mt-1 text-sm font-semibold text-slate-900 dark:text-slate-100">{value}</div>
    </div>
  );
}

function SectionCard({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Card className="p-4">
      <h2 className="mb-3 text-sm font-semibold text-slate-900 dark:text-slate-100">{title}</h2>
      {children}
    </Card>
  );
}

export default function CIRunDetails() {
  const { id = "" } = useParams<{ id: string }>();
  const { data, isLoading, isError, error, refetch } = useCiRunDetails(id);

  return (
    <QueryState isLoading={isLoading} isError={isError} error={error} data={data} onRetry={refetch}>
      {(run) => (
        <div className="space-y-4">
          <SectionCard title="Run Summary">
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              <SummaryItem label="Run ID" value={`#${run.runId}`} />
              <SummaryItem label="Commit SHA" value={<span className="font-mono">{run.commit}</span>} />
              <SummaryItem label="Branch" value={run.branch} />
              <SummaryItem label="Author" value={run.author} />
              <SummaryItem label="Status" value={<StatusBadge status={run.status} />} />
              <SummaryItem label="Total Duration" value={formatDuration(run.totalDurationSeconds)} />
              <SummaryItem label="Baseline Estimated Duration" value={formatDuration(run.baselineEstimatedDurationSeconds)} />
              <SummaryItem label="Time Saved" value={formatDuration(run.timeSavedSeconds)} />
            </div>
          </SectionCard>

          <SectionCard title="Pipeline Timeline">
            <div className="flex flex-col sm:flex-row sm:items-center">
              {run.pipeline.map((stage, index) => (
                <div key={stage.name} className="flex flex-1 items-center sm:flex-col">
                  {index > 0 && (
                    <div className="mr-3 h-6 w-px bg-border-light sm:mr-0 sm:mb-3 sm:h-px sm:w-full dark:bg-border-dark" />
                  )}
                  <div className="flex flex-col items-center gap-2 sm:flex-1">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-xs font-semibold text-white">
                      {index + 1}
                    </div>
                    <div className="text-center">
                      <div className="text-xs font-medium text-slate-900 dark:text-slate-100">{stage.name}</div>
                      <div className="text-xs text-slate-500 dark:text-slate-400">{formatDuration(stage.durationSeconds)}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </SectionCard>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            <SectionCard title="Test Summary">
              <div className="grid grid-cols-2 gap-3">
                <SummaryItem label="Total Tests" value={formatNumber(run.testSummary.total)} />
                <SummaryItem label="Selected" value={formatNumber(run.testSummary.selected)} />
                <SummaryItem label="Executed" value={formatNumber(run.testSummary.executed)} />
                <SummaryItem label="Cached" value={formatNumber(run.testSummary.cached)} />
                <SummaryItem label="Passed" value={formatNumber(run.testSummary.passed)} />
                <SummaryItem label="Failed" value={formatNumber(run.testSummary.failed)} />
                <SummaryItem label="Skipped" value={formatNumber(run.testSummary.skipped)} />
              </div>
            </SectionCard>

            <SectionCard title="Cache Summary">
              <div className="grid grid-cols-2 gap-3">
                <SummaryItem label="Cache Hits" value={formatNumber(run.cacheSummary.hits)} />
                <SummaryItem label="Cache Misses" value={formatNumber(run.cacheSummary.misses)} />
                <SummaryItem label="Cache Time Saved" value={formatDuration(run.cacheSummary.timeSavedSeconds)} />
              </div>
            </SectionCard>

            <SectionCard title="ML Summary">
              <div className="grid grid-cols-2 gap-3">
                <SummaryItem label="High Risk" value={formatNumber(run.mlSummary.highRisk)} />
                <SummaryItem label="Medium Risk" value={formatNumber(run.mlSummary.mediumRisk)} />
                <SummaryItem label="Low Risk" value={formatNumber(run.mlSummary.lowRisk)} />
                <SummaryItem label="Prediction Confidence" value={formatPercent(run.mlSummary.predictionConfidence * 100)} />
              </div>
            </SectionCard>
          </div>
        </div>
      )}
    </QueryState>
  );
}
