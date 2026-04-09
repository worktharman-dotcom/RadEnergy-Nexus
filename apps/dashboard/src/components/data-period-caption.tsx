"use client";

import { useDateRange } from "@/contexts/date-range-context";

/** Shows the globally selected date range (mock data is labeled to match). */
export function DataPeriodCaption() {
  const { rangeLabel } = useDateRange();
  return (
    <p className="mt-1 text-[11px] text-slate-500">
      Period:{" "}
      <span className="font-medium text-slate-400">{rangeLabel}</span>
      <span className="text-slate-600"> · mock</span>
    </p>
  );
}
