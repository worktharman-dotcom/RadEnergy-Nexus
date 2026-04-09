"use client";

import { DateRangePicker } from "@/components/date-range-picker";

export function AppHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-800/80 bg-slate-950/90 px-3 py-2 backdrop-blur-md sm:px-5">
      <div className="mx-auto flex max-w-[1600px] items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-[10px] font-semibold uppercase tracking-wide text-slate-500">
            Workspace
          </p>
          <p className="truncate text-xs text-slate-400">
            Reporting period
          </p>
        </div>
        <DateRangePicker />
      </div>
    </header>
  );
}
