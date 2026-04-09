"use client";

import { useDateRange } from "@/contexts/date-range-context";
import { useEffect, useState } from "react";

function toInputValue(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function fromInputValue(s: string): Date {
  const [y, m, d] = s.split("-").map(Number);
  return startOfDay(new Date(y, (m ?? 1) - 1, d ?? 1));
}

function startOfDay(d: Date): Date {
  const x = new Date(d);
  x.setHours(0, 0, 0, 0);
  return x;
}

export function DateRangePicker() {
  const { preset, start, end, setPreset, setCustomRange, setSingleDate, rangeLabel } =
    useDateRange();
  const [open, setOpen] = useState(false);
  const [customStart, setCustomStart] = useState("");
  const [customEnd, setCustomEnd] = useState("");
  const [single, setSingle] = useState("");

  useEffect(() => {
    if (!open) return;
    setCustomStart(toInputValue(start));
    setCustomEnd(toInputValue(end));
    setSingle(toInputValue(start));
  }, [open, start, end]);

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-2 rounded-md border border-slate-700/80 bg-slate-900/90 px-2.5 py-1.5 text-left text-[12px] text-slate-200 ring-1 ring-white/[0.04] hover:border-slate-600 hover:bg-slate-900"
        aria-expanded={open}
        aria-haspopup="dialog"
      >
        <span className="text-slate-500">Date</span>
        <span className="font-medium text-white">{rangeLabel}</span>
        <span className="text-slate-500" aria-hidden>
          ▾
        </span>
      </button>

      {open ? (
        <>
          <button
            type="button"
            className="fixed inset-0 z-40 cursor-default bg-transparent"
            aria-label="Close date menu"
            onClick={() => setOpen(false)}
          />
          <div
            className="absolute right-0 z-50 mt-2 w-[min(100vw-2rem,20rem)] rounded-xl border border-slate-800 bg-slate-950 p-4 shadow-xl ring-1 ring-white/[0.06]"
            role="dialog"
            aria-label="Date range"
          >
            <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
              Quick ranges
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {(
                [
                  ["7d", "7 days"],
                  ["30d", "30 days"],
                  ["90d", "90 days"],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => {
                    setPreset(id);
                    setOpen(false);
                  }}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium ${
                    preset === id
                      ? "bg-sky-600 text-white"
                      : "bg-slate-800 text-slate-300 hover:bg-slate-700"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <p className="mt-4 text-xs font-medium uppercase tracking-wide text-slate-500">
              Single day
            </p>
            <div className="mt-2 flex gap-2">
              <input
                type="date"
                className="flex-1 rounded-lg border border-slate-700 bg-slate-900 px-2 py-1.5 text-sm text-white"
                value={single}
                onChange={(e) => setSingle(e.target.value)}
              />
              <button
                type="button"
                onClick={() => {
                  if (single) setSingleDate(fromInputValue(single));
                  setOpen(false);
                }}
                className="rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-medium text-white hover:bg-slate-700"
              >
                Apply
              </button>
            </div>

            <p className="mt-4 text-xs font-medium uppercase tracking-wide text-slate-500">
              Custom range
            </p>
            <div className="mt-2 flex flex-col gap-2 sm:flex-row sm:items-center">
              <input
                type="date"
                aria-label="Range start"
                className="flex-1 rounded-lg border border-slate-700 bg-slate-900 px-2 py-1.5 text-sm text-white"
                value={customStart}
                onChange={(e) => setCustomStart(e.target.value)}
              />
              <span className="hidden text-slate-500 sm:inline">→</span>
              <input
                type="date"
                aria-label="Range end"
                className="flex-1 rounded-lg border border-slate-700 bg-slate-900 px-2 py-1.5 text-sm text-white"
                value={customEnd}
                onChange={(e) => setCustomEnd(e.target.value)}
              />
            </div>
            <button
              type="button"
              onClick={() => {
                if (customStart && customEnd) {
                  setCustomRange(
                    fromInputValue(customStart),
                    fromInputValue(customEnd),
                  );
                }
                setOpen(false);
              }}
              className="mt-3 w-full rounded-lg bg-sky-600 py-2 text-sm font-medium text-white hover:bg-sky-500"
            >
              Apply custom range
            </button>
          </div>
        </>
      ) : null}
    </div>
  );
}
