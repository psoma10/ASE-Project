import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  GitBranch,
  ListChecks,
  Share2,
  Database,
  BrainCircuit,
  FlaskConical,
  Cpu,
  Settings as SettingsIcon,
  Gauge,
} from "lucide-react";
import { routes } from "@/router/routes";
import { cn } from "@/utils/cn";

const items = [
  { label: "Dashboard", path: routes.dashboard, icon: LayoutDashboard },
  { label: "CI Runs", path: routes.ciRuns, icon: GitBranch },
  { label: "Test Selection", path: routes.tests, icon: ListChecks },
  { label: "Dependency Graph", path: routes.dependencies, icon: Share2 },
  { label: "Cache", path: routes.cache, icon: Database },
  { label: "ML Analytics", path: routes.ml, icon: BrainCircuit },
  { label: "Experiments", path: routes.experiments, icon: FlaskConical },
  { label: "Resources", path: routes.resources, icon: Cpu },
  { label: "Settings", path: routes.settings, icon: SettingsIcon },
];

export function Sidebar() {
  return (
    <aside className="flex h-full w-60 flex-col border-r border-border-light bg-surface-light dark:border-border-dark dark:bg-surface-dark">
      <div className="flex items-center gap-2 px-4 py-4">
        <Gauge className="h-5 w-5 text-indigo-500" />
        <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">CI Optimizer</span>
      </div>
      <nav className="flex-1 space-y-0.5 px-2">
        {items.map(({ label, path, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            end={path === routes.dashboard}
            className={({ isActive }) =>
              cn(
                "flex items-center gap-2.5 rounded-md px-2.5 py-2 text-sm font-medium transition-colors",
                isActive
                  ? "bg-indigo-50 text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-400"
                  : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/5",
              )
            }
          >
            <Icon className="h-4 w-4" />
            {label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
