import { Search } from "lucide-react";
import type { InputHTMLAttributes } from "react";

export function SearchBar(props: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className="relative">
      <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
      <input
        {...props}
        className="w-56 rounded-md border border-border-light bg-surface-light py-1.5 pl-8 pr-3 text-sm outline-none focus:border-indigo-500 dark:border-border-dark dark:bg-surface-dark dark:text-slate-100"
      />
    </div>
  );
}
