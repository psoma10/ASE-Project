import { Bell, Moon, Sun, UserCircle } from "lucide-react";
import { Breadcrumbs } from "./Breadcrumbs";
import { useTheme } from "@/hooks/useTheme";

export function Topbar() {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="flex h-14 items-center justify-between border-b border-border-light bg-surface-light px-5 dark:border-border-dark dark:bg-surface-dark">
      <Breadcrumbs />
      <div className="flex items-center gap-3">
        <button
          onClick={toggleTheme}
          aria-label="Toggle theme"
          className="rounded-md p-1.5 text-slate-500 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/5"
        >
          {theme === "light" ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
        </button>
        <button
          aria-label="Notifications"
          className="rounded-md p-1.5 text-slate-500 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/5"
        >
          <Bell className="h-4 w-4" />
        </button>
        <div className="flex items-center gap-2 border-l border-border-light pl-3 dark:border-border-dark">
          <UserCircle className="h-6 w-6 text-slate-400" />
          <span className="text-sm font-medium text-slate-700 dark:text-slate-200">Bharath</span>
        </div>
      </div>
    </header>
  );
}
