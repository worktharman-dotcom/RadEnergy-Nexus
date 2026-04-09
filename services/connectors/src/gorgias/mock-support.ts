import type { SupportMetricsNormalized } from "@radenergy/shared-types";

export function mockSupportMetricsNormalized(): SupportMetricsNormalized {
  return {
    provider: "gorgias",
    asOf: new Date().toISOString(),
    openTickets: 47,
    newTickets24h: 23,
    resolvedTickets24h: 31,
    avgFirstResponseMinutes: 14,
    avgResolutionHours: 6.2,
    csatScore: 4.6,
    ticketsByChannel: [
      { channel: "email", openCount: 18 },
      { channel: "chat", openCount: 14 },
      { channel: "instagram", openCount: 9 },
      { channel: "other", openCount: 6 },
    ],
  };
}
