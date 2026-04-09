import type { AdSpendSummary } from "@radenergy/shared-types";

/** Placeholder Meta Ads connector. */
export interface MetaAdsConnectorConfig {
  adAccountId?: string;
}

function lastDays(n: number): string[] {
  const days: string[] = [];
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date();
    d.setUTCDate(d.getUTCDate() - i);
    days.push(d.toISOString().slice(0, 10));
  }
  return days;
}

export async function fetchMetaAdsPerformance(
  _config: MetaAdsConnectorConfig = {},
): Promise<AdSpendSummary[]> {
  const dates = lastDays(7);
  return dates.map((date, i) => ({
    channel: "meta" as const,
    spendUsd: 450 + i * 35,
    impressions: 120_000 + i * 8000,
    clicks: 2100 + i * 120,
    roas: 2.4 + (i % 3) * 0.15,
    date,
  }));
}
