"use client";

import { cn } from "@/lib/utils";

interface TaskFilterProps {
  currentFilter: boolean | null;
  onFilterChange: (filter: boolean | null) => void;
}

const filters = [
  { label: "All", value: null },
  { label: "Active", value: false },
  { label: "Completed", value: true },
] as const;

export function TaskFilter({ currentFilter, onFilterChange }: TaskFilterProps) {
  return (
    <div className="flex gap-2 mb-6">
      {filters.map((filter) => (
        <button
          key={String(filter.value)}
          onClick={() => onFilterChange(filter.value)}
          className={cn(
            "px-4 py-2 text-sm font-medium rounded-full transition-all duration-300",
            currentFilter === filter.value
              ? "bg-purple-600 text-white shadow-lg shadow-purple-500/30"
              : "text-zinc-600 hover:text-purple-600 hover:bg-purple-50 dark:text-zinc-400 dark:hover:text-purple-300 dark:hover:bg-purple-900/30 bg-white dark:bg-zinc-800"
          )}
        >
          {filter.label}
        </button>
      ))}
    </div>
  );
}
