export const MOCK_GORGIAS_TICKET_VOLUME = {
  open: 47,
  new24h: 23,
  backlog7dAvg: 38,
  byChannel: [
    { channel: "Email", count: 18 },
    { channel: "Chat", count: 14 },
    { channel: "Instagram", count: 9 },
    { channel: "Other", count: 6 },
  ],
} as const;

export const MOCK_GORGIAS_RESOLUTION = {
  avgFirstResponseMin: 14,
  avgResolutionHours: 6.2,
  resolved24h: 31,
  csat7d: 4.6,
} as const;

export const MOCK_GORGIAS_HEALTH = {
  slaBreaches7d: 2,
  escalations7d: 5,
  agentUtilization: 0.78,
  topTag: "Shipping delay",
} as const;
