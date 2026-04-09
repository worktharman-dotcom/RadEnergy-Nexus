/** Dense overview / operating system mock data */

export type KpiDeltaMock = {
  value: string;
  direction: "up" | "down" | "flat";
  label: string;
};

export const MOCK_KPI_DELTAS: KpiDeltaMock[] =
  [
    { value: "+8.3%", direction: "up", label: "vs prior" },
    { value: "+6.1%", direction: "up", label: "vs prior" },
    { value: "+12%", direction: "up", label: "vs prior" },
    { value: "−4.2%", direction: "down", label: "vs prior" },
    { value: "+0.18", direction: "up", label: "ROAS" },
    { value: "+2 SKUs", direction: "up", label: "vs last wk" },
  ];

export const MOCK_ALERT_SUMMARY = {
  critical: 2,
  warning: 4,
  info: 3,
  latest: [
    { id: "1", label: "MCF stockout risk · RAD-2002", severity: "critical" as const },
    { id: "2", label: "Meta spend +22% vs 7d avg", severity: "critical" as const },
    { id: "3", label: "3 POs awaiting approval", severity: "warning" as const },
  ],
};

export const MOCK_WORKING_CAPITAL = {
  netWorkingCapitalUsd: 1_842_000,
  arUsd: 612_000,
  apUsd: 284_000,
  inventoryUsd: 1_514_000,
  nwcDeltaPct: 0.034,
};

export const MOCK_BANK_SUMMARY = {
  totalLiquidUsd: 928_400,
  accounts: [
    { id: "op", name: "Operating · Chase ****4402", balanceUsd: 412_200 },
    { id: "pay", name: "Payroll · SVB ****8811", balanceUsd: 186_900 },
    { id: "reserve", name: "Reserve · Mercury ****1022", balanceUsd: 329_300 },
  ],
  asOf: "2026-04-09T16:00:00Z",
};

export const MOCK_PURCHASE_PLANNING_SUMMARY = {
  openPurchaseOrders: 7,
  linesAwaitingSupplier: 14,
  nextCriticalEta: "2026-04-14",
  suggestedBuyUsd: 48_200,
  skusBelowReorder: 6,
};

export const MOCK_ANALYTICS_MIX = [
  { channel: "Amazon", pct: 0.62, revenueUsd: 30_240 },
  { channel: "Shopify", pct: 0.28, revenueUsd: 13_690 },
  { channel: "Other", pct: 0.1, revenueUsd: 4_990 },
];

export const MOCK_ANALYTICS_PULSE = {
  fulfillmentSlaHitPct: 0.97,
  chargebackRate: 0.0012,
  refundRate: 0.018,
};

export const MOCK_BOTTOM_TASKS = [
  { id: "t1", task: "Approve PO-2401 · RadSupply", owner: "Finance", due: "Today" },
  { id: "t2", task: "Resolve Gorgias ticket #8821", owner: "CX", due: "Today" },
  { id: "t3", task: "Inbound ASN · MCF-14", owner: "Ops", due: "Apr 12" },
];

export const MOCK_BOTTOM_LOW_STOCK = [
  { sku: "RAD-2002", sellable: 18, channel: "FBA" },
  { sku: "RAD-4100", sellable: 8, channel: "FBA" },
  { sku: "RAD-SHOPI-01", sellable: 44, channel: "3PL" },
];
