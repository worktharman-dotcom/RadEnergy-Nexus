import type { DateRange } from "@radenergy/shared-types";

function toIsoDate(d: Date): string {
  return d.toISOString().slice(0, 10);
}

/** Default mock reporting window: last 30 calendar days inclusive. */
export function getDefaultMockDateRange(): DateRange {
  const end = new Date();
  const start = new Date(end);
  start.setUTCDate(start.getUTCDate() - 29);
  return {
    start: toIsoDate(start),
    end: toIsoDate(end),
    timezone: "UTC",
  };
}
