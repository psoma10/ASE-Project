import type { SelectHTMLAttributes } from "react";

interface DropdownProps extends SelectHTMLAttributes<HTMLSelectElement> {
  options: { label: string; value: string }[];
}

export function Dropdown({ options, ...props }: DropdownProps) {
  return (
    <select
      {...props}
      className="rounded-md border border-border-light bg-surface-light px-2.5 py-1.5 text-sm outline-none focus:border-indigo-500 dark:border-border-dark dark:bg-surface-dark dark:text-slate-100"
    >
      {options.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
  );
}
