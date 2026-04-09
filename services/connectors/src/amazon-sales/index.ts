import type { SalesOrderSummary } from "@radenergy/shared-types";

/** Placeholder Amazon sales connector (orders / revenue). */
export interface AmazonSalesConnectorConfig {
  marketplaceId?: string;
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

export async function fetchAmazonSalesSummary(
  _config: AmazonSalesConnectorConfig = {},
): Promise<SalesOrderSummary[]> {
  const dates = lastDays(7);
  return dates.map((date, i) => ({
    channel: "amazon" as const,
    orderCount: 42 + i * 3,
    revenueUsd: 8200 + i * 420,
    date,
  }));
}
