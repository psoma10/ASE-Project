import { useEffect, useState } from "react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Dropdown } from "@/components/ui/Dropdown";
import { QueryState } from "@/components/QueryState";
import { useSettings, useUpdateSettings } from "@/hooks/useSettings";
import type { AppSettings } from "@/types";

const testSelectionOptions = [
  { label: "Full Suite", value: "FULL_SUITE" },
  { label: "Dependency-Based", value: "DEPENDENCY_BASED" },
  { label: "Intelligent", value: "INTELLIGENT" },
];

const optimizationModeOptions = [
  { label: "Safe", value: "SAFE" },
  { label: "Balanced", value: "BALANCED" },
  { label: "Fast", value: "FAST" },
];

const labelClass = "text-sm font-medium text-slate-700 dark:text-slate-200";
const helpClass = "text-xs text-slate-500 dark:text-slate-400";
const inputClass =
  "rounded-md border border-border-light bg-surface-light px-2.5 py-1.5 text-sm outline-none focus:border-indigo-500 dark:border-border-dark dark:bg-surface-dark dark:text-slate-100";

function SettingsForm({ initial }: { initial: AppSettings }) {
  const [form, setForm] = useState<AppSettings>(initial);
  const updateSettings = useUpdateSettings();

  useEffect(() => {
    setForm(initial);
  }, [initial]);

  function handleSave() {
    updateSettings.mutate(form);
  }

  return (
    <div className="flex flex-col gap-4">
      <Card className="p-4">
        <h2 className="mb-3 text-sm font-semibold text-slate-800 dark:text-slate-100">Test Selection Mode</h2>
        <div className="flex flex-col gap-1.5">
          <label className={labelClass} htmlFor="test-selection-mode">
            Mode
          </label>
          <Dropdown
            id="test-selection-mode"
            options={testSelectionOptions}
            value={form.testSelectionMode}
            onChange={(e) =>
              setForm((prev) => ({
                ...prev,
                testSelectionMode: e.target.value as AppSettings["testSelectionMode"],
              }))
            }
          />
        </div>
      </Card>

      <Card className="p-4">
        <h2 className="mb-3 text-sm font-semibold text-slate-800 dark:text-slate-100">Optimization Mode</h2>
        <div className="flex flex-col gap-1.5">
          <label className={labelClass} htmlFor="optimization-mode">
            Mode
          </label>
          <Dropdown
            id="optimization-mode"
            options={optimizationModeOptions}
            value={form.optimizationMode}
            onChange={(e) =>
              setForm((prev) => ({
                ...prev,
                optimizationMode: e.target.value as AppSettings["optimizationMode"],
              }))
            }
          />
        </div>
      </Card>

      <Card className="p-4">
        <h2 className="mb-3 text-sm font-semibold text-slate-800 dark:text-slate-100">ML Threshold</h2>
        <div className="flex flex-col gap-1.5">
          <label className={labelClass} htmlFor="ml-threshold">
            Failure Probability Threshold
          </label>
          <div className="flex items-center gap-3">
            <input
              id="ml-threshold"
              type="range"
              min={0}
              max={1}
              step={0.01}
              value={form.mlFailureProbabilityThreshold}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, mlFailureProbabilityThreshold: Number(e.target.value) }))
              }
              className="w-full accent-indigo-600"
            />
            <span className="w-12 shrink-0 text-right text-sm font-medium text-slate-700 dark:text-slate-200">
              {form.mlFailureProbabilityThreshold.toFixed(2)}
            </span>
          </div>
          <p className={helpClass}>Tests with a predicted failure probability above this value are prioritized.</p>
        </div>
      </Card>

      <Card className="p-4">
        <h2 className="mb-3 text-sm font-semibold text-slate-800 dark:text-slate-100">Cache</h2>
        <div className="flex flex-col gap-4">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={form.cacheEnabled}
              onChange={(e) => setForm((prev) => ({ ...prev, cacheEnabled: e.target.checked }))}
              className="h-4 w-4 rounded border-border-light accent-indigo-600 dark:border-border-dark"
            />
            <span className={labelClass}>Enable cache</span>
          </label>
          <div className="flex flex-col gap-1.5">
            <label className={labelClass} htmlFor="cache-retention-days">
              Cache retention (days)
            </label>
            <input
              id="cache-retention-days"
              type="number"
              min={1}
              value={form.cacheRetentionDays}
              onChange={(e) => setForm((prev) => ({ ...prev, cacheRetentionDays: Number(e.target.value) }))}
              className={inputClass}
            />
          </div>
          <div>
            <Button type="button" variant="secondary" size="sm">
              Clear cache
            </Button>
          </div>
        </div>
      </Card>

      <Card className="p-4">
        <h2 className="mb-3 text-sm font-semibold text-slate-800 dark:text-slate-100">Notifications</h2>
        <div className="flex flex-col gap-3">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={form.notifications.ciFailure}
              onChange={(e) =>
                setForm((prev) => ({
                  ...prev,
                  notifications: { ...prev.notifications, ciFailure: e.target.checked },
                }))
              }
              className="h-4 w-4 rounded border-border-light accent-indigo-600 dark:border-border-dark"
            />
            <span className={labelClass}>CI failure notification</span>
          </label>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={form.notifications.modelPerformanceWarning}
              onChange={(e) =>
                setForm((prev) => ({
                  ...prev,
                  notifications: { ...prev.notifications, modelPerformanceWarning: e.target.checked },
                }))
              }
              className="h-4 w-4 rounded border-border-light accent-indigo-600 dark:border-border-dark"
            />
            <span className={labelClass}>Model performance warning</span>
          </label>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={form.notifications.cacheIssues}
              onChange={(e) =>
                setForm((prev) => ({
                  ...prev,
                  notifications: { ...prev.notifications, cacheIssues: e.target.checked },
                }))
              }
              className="h-4 w-4 rounded border-border-light accent-indigo-600 dark:border-border-dark"
            />
            <span className={labelClass}>Cache issues</span>
          </label>
        </div>
      </Card>

      <div className="flex items-center gap-3">
        <Button type="button" variant="primary" onClick={handleSave} disabled={updateSettings.isPending}>
          {updateSettings.isPending ? "Saving..." : "Save"}
        </Button>
        {updateSettings.isPending && <span className={helpClass}>Saving changes...</span>}
        {!updateSettings.isPending && updateSettings.isSuccess && (
          <span className="text-xs text-emerald-600 dark:text-emerald-400">Saved</span>
        )}
      </div>
    </div>
  );
}

export default function Settings() {
  const { data, isLoading, isError, error, refetch } = useSettings();

  return (
    <div className="flex flex-col gap-4">
      <div>
        <h1 className="text-lg font-semibold text-slate-800 dark:text-slate-100">Settings</h1>
        <p className={helpClass}>Configure test selection, optimization, ML, cache, and notification behavior.</p>
      </div>
      <QueryState isLoading={isLoading} isError={isError} error={error} data={data} onRetry={refetch}>
        {(settings) => <SettingsForm initial={settings} />}
      </QueryState>
    </div>
  );
}
