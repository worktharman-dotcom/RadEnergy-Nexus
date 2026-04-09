import type {
  AdSpendSummary,
  InventorySku,
  KpiCard,
  SalesOrderSummary,
} from "@radenergy/shared-types";

export interface KpiInput {
  inventory: InventorySku[];
  amazonSales: SalesOrderSummary[];
  shopifySales: SalesOrderSummary[];
  metaAds: AdSpendSummary[];
}

function sumSellable(skus: InventorySku[]): number {
  return skus.reduce((acc, s) => acc + s.sellableUnits, 0);
}

function totalRevenue(rows: SalesOrderSummary[]): number {
  return rows.reduce((acc, r) => acc + r.revenueUsd, 0);
}

function latestMetaSpend(rows: AdSpendSummary[]): { spend: number; roas: number } {
  if (rows.length === 0) return { spend: 0, roas: 0 };
  const last = rows[rows.length - 1];
  return { spend: last.spendUsd, roas: last.roas };
}

/**
 * Placeholder KPI layer — swap implementations for real calculations and SLAs.
 */
export function calculateKpis(input: KpiInput): KpiCard[] {
  const amazonRev = totalRevenue(input.amazonSales);
  const shopifyRev = totalRevenue(input.shopifySales);
  const { spend, roas } = latestMetaSpend(input.metaAds);
  const lowStock = input.inventory.filter((s) => s.sellableUnits < 25).length;

  return [
    {
      id: "sellable_units",
      label: "Total sellable units (MCF)",
      value: sumSellable(input.inventory).toLocaleString("en-US"),
      deltaLabel: "mock snapshot",
      trend: "flat",
    },
    {
      id: "revenue_amazon",
      label: "Amazon revenue (7d)",
      value: `$${amazonRev.toLocaleString("en-US")}`,
      trend: "up",
    },
    {
      id: "revenue_shopify",
      label: "Shopify revenue (7d)",
      value: `$${shopifyRev.toLocaleString("en-US")}`,
      trend: "up",
    },
    {
      id: "ad_spend",
      label: "Meta spend (latest day)",
      value: `$${spend.toLocaleString("en-US")}`,
      deltaLabel: `ROAS ${roas.toFixed(2)}`,
      trend: "flat",
    },
    {
      id: "low_stock_skus",
      label: "SKUs below threshold",
      value: String(lowStock),
      trend: lowStock > 0 ? "down" : "flat",
    },
  ];
}
