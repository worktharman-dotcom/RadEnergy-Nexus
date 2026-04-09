import type { CampaignMetricsNormalized } from "@radenergy/shared-types";

export function mockCampaignMetricsNormalized(): CampaignMetricsNormalized {
  const asOf = new Date().toISOString();
  return {
    provider: "klaviyo",
    asOf,
    campaigns: [
      {
        id: "camp_mock_1",
        name: "Spring launch",
        status: "sent",
        channel: "email",
        sentCount: 42_000,
        openRate: 0.42,
        clickRate: 0.031,
        revenueAttributedUsd: 4200,
      },
      {
        id: "camp_mock_2",
        name: "Abandoned browse",
        status: "scheduled",
        channel: "email",
      },
      {
        id: "camp_mock_3",
        name: "SMS flash",
        status: "sent",
        channel: "sms",
        sentCount: 8900,
        openRate: undefined,
        clickRate: 0.052,
        revenueAttributedUsd: 1200,
      },
    ],
    aggregate: {
      activeCampaigns: 5,
      messagesSent30d: 128_400,
      attributedRevenue30dUsd: 28400,
    },
  };
}
