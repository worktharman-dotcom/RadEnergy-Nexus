"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type DatePresetId = "7d" | "30d" | "90d" | "custom" | "single";

function startOfDay(d: Date): Date {
  const x = new Date(d);
  x.setHours(0, 0, 0, 0);
  return x;
}

function addDays(d: Date, n: number): Date {
  const x = new Date(d);
  x.setDate(x.getDate() + n);
  return x;
}

function formatRangeLabel(start: Date, end: Date): string {
  const opts: Intl.DateTimeFormatOptions = {
    month: "short",
    day: "numeric",
    year: "numeric",
  };
  if (start.getTime() === end.getTime()) {
    return start.toLocaleDateString(undefined, opts);
  }
  return `${start.toLocaleDateString(undefined, opts)} – ${end.toLocaleDateString(undefined, opts)}`;
}

export interface DateRangeContextValue {
  preset: DatePresetId;
  start: Date;
  end: Date;
  setPreset: (p: Exclude<DatePresetId, "custom" | "single">) => void;
  setCustomRange: (start: Date, end: Date) => void;
  setSingleDate: (d: Date) => void;
  /** Human-readable selection for page copy */
  rangeLabel: string;
}

const DateRangeContext = createContext<DateRangeContextValue | null>(null);

export function DateRangeProvider({ children }: { children: ReactNode }) {
  const [preset, setPresetState] = useState<DatePresetId>("30d");
  const [start, setStart] = useState(() => {
    const t = startOfDay(new Date());
    return addDays(t, -29);
  });
  const [end, setEnd] = useState(() => startOfDay(new Date()));

  const setPreset = useCallback(
    (p: Exclude<DatePresetId, "custom" | "single">) => {
      setPresetState(p);
      const t = startOfDay(new Date());
      if (p === "7d") {
        setStart(addDays(t, -6));
        setEnd(t);
      } else if (p === "30d") {
        setStart(addDays(t, -29));
        setEnd(t);
      } else if (p === "90d") {
        setStart(addDays(t, -89));
        setEnd(t);
      }
    },
    [],
  );

  const setCustomRange = useCallback((s: Date, e: Date) => {
    setPresetState("custom");
    const a = startOfDay(s);
    const b = startOfDay(e);
    if (a.getTime() <= b.getTime()) {
      setStart(a);
      setEnd(b);
    } else {
      setStart(b);
      setEnd(a);
    }
  }, []);

  const setSingleDate = useCallback((d: Date) => {
    setPresetState("single");
    const x = startOfDay(d);
    setStart(x);
    setEnd(x);
  }, []);

  const rangeLabel = useMemo(
    () => formatRangeLabel(start, end),
    [start, end],
  );

  const value = useMemo<DateRangeContextValue>(
    () => ({
      preset,
      start,
      end,
      setPreset,
      setCustomRange,
      setSingleDate,
      rangeLabel,
    }),
    [preset, start, end, setPreset, setCustomRange, setSingleDate, rangeLabel],
  );

  return (
    <DateRangeContext.Provider value={value}>
      {children}
    </DateRangeContext.Provider>
  );
}

export function useDateRange(): DateRangeContextValue {
  const ctx = useContext(DateRangeContext);
  if (!ctx) {
    throw new Error("useDateRange must be used within DateRangeProvider");
  }
  return ctx;
}
