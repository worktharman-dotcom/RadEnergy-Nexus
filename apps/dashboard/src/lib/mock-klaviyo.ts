export const MOCK_KLAVIYO_CAMPAIGNS = [
  { name: "Spring launch", status: "Sent", openRate: 0.42, revenueUsd: 4200 },
  { name: "Abandoned browse", status: "Scheduled", openRate: null, revenueUsd: null },
  { name: "VIP early access", status: "Draft", openRate: null, revenueUsd: null },
] as const;

export const MOCK_KLAVIYO_FLOWS = [
  { name: "Welcome series", enrolled: 1240, conversionRate: 0.08 },
  { name: "Post-purchase", enrolled: 890, conversionRate: 0.12 },
  { name: "Win-back 90d", enrolled: 210, conversionRate: 0.04 },
] as const;

export const MOCK_KLAVIYO_PERFORMANCE = {
  listGrowth30d: 412,
  emailRevenue30dUsd: 28400,
  smsRevenue30dUsd: 3200,
  avgClickRate: 0.031,
} as const;
