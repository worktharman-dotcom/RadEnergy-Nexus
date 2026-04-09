/** Performance mocks — Sales Overview uses /api/sales/overview (Shopify live data). */

export const MOCK_CHANNEL_PERFORMANCE = [
  {
    channel: "Amazon",
    revenueUsd: 31240,
    orders: 318,
    growthVsPrior: 0.08,
  },
  {
    channel: "Shopify",
    revenueUsd: 17680,
    orders: 156,
    growthVsPrior: 0.12,
  },
] as const;

export const MOCK_DATE_COMPARISON = {
  current: { label: "Selected period", revenueUsd: 48920, orders: 474 },
  prior: { label: "Prior period (mock)", revenueUsd: 45200, orders: 441 },
} as const;
