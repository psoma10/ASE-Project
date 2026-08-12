import { Link, useLocation } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { navItems, routes } from "@/router/routes";

export function Breadcrumbs() {
  const location = useLocation();
  const current = navItems.find((item) => item.path === location.pathname);
  const isRunDetails = location.pathname.startsWith("/ci-runs/") && location.pathname !== routes.ciRuns;

  return (
    <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
      <Link to={routes.dashboard} className="hover:text-slate-700 dark:hover:text-slate-200">
        Home
      </Link>
      {isRunDetails && (
        <>
          <ChevronRight className="h-3 w-3" />
          <Link to={routes.ciRuns} className="hover:text-slate-700 dark:hover:text-slate-200">
            CI Runs
          </Link>
          <ChevronRight className="h-3 w-3" />
          <span className="text-slate-700 dark:text-slate-200">Run Details</span>
        </>
      )}
      {!isRunDetails && current && current.path !== routes.dashboard && (
        <>
          <ChevronRight className="h-3 w-3" />
          <span className="text-slate-700 dark:text-slate-200">{current.label}</span>
        </>
      )}
    </div>
  );
}
