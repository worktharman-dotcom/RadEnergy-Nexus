import type { DateRange, PlanningHorizonDays } from "@radenergy/shared-types";

export function parseIsoDateUtc(iso: string): Date {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, (m ?? 1) - 1, d ?? 1));
}

export function formatIsoDateUtc(d: Date): string {
  return d.toISOString().slice(0, 10);
}

export function addCalendarDaysIso(iso: string, days: number): string {
  const d = parseIsoDateUtc(iso);
  d.setUTCDate(d.getUTCDate() + days);
  return formatIsoDateUtc(d);
}

/** Inclusive window ending at `anchorEndIso`, length = horizonDays */
export function dateRangeForPlanningHorizon(
  anchorEndIso: string,
  horizonDays: PlanningHorizonDays,
): DateRange {
  const end = parseIsoDateUtc(anchorEndIso);
  const start = new Date(end);
  start.setUTCDate(start.getUTCDate() - (horizonDays - 1));
  return {
    start: formatIsoDateUtc(start),
    end: anchorEndIso,
    timezone: "UTC",
  };
}
