/** P&L-style finance mock — normalized line items */

export interface PlLine {
  label: string;
  amountUsd: number;
  kind: "revenue" | "cogs" | "fee" | "shipping" | "ads" | "contribution";
}

export const MOCK_PL_LINES: PlLine[] = [
  { label: "Gross revenue", amountUsd: 48920, kind: "revenue" },
  { label: "COGS", amountUsd: -22140, kind: "cogs" },
  { label: "Marketplace & payment fees", amountUsd: -6840, kind: "fee" },
  { label: "Shipping & fulfillment", amountUsd: -3920, kind: "shipping" },
  { label: "Ad spend (Meta + other)", amountUsd: -4128, kind: "ads" },
];

export const MOCK_NET_CONTRIBUTION = {
  netContributionUsd: 11892,
  marginPct: 0.243,
} as const;

export const MOCK_CONTRIBUTION_MARGIN_DETAIL = {
  revenueUsd: 48920,
  variableCostsUsd: 37028,
  contributionUsd: 11892,
  cmPct: 0.243,
  byChannel: [
    { channel: "Amazon", cmPct: 0.26 },
    { channel: "Shopify", cmPct: 0.21 },
  ],
} as const;

export const MOCK_AD_EFFICIENCY = {
  adSpendUsd: 4128,
  attributedRevenueUsd: 11320,
  roas: 2.74,
  mer: 0.084,
  pctOfRevenue: 0.084,
} as const;
