export const MOCK_AMAZON_INVENTORY = [
  { sku: "RAD-1001", title: "Portable Radiation Monitor", fba: 240, reserved: 12 },
  { sku: "RAD-2002", title: "Geiger Counter Pro", fba: 18, reserved: 4 },
  { sku: "RAD-3003", title: "Dosimeter Clip", fba: 512, reserved: 22 },
] as const;

export const MOCK_AMAZON_MCF = {
  inboundShipments: 3,
  unitsInTransit: 840,
  avgFulfillmentDays: 2.1,
  lastSync: "2026-04-09T14:00:00Z",
} as const;

export const MOCK_AMAZON_SALES = {
  orders7d: 318,
  revenue7dUsd: 31240,
  units7d: 442,
  buyBoxWinRate: 0.87,
} as const;
