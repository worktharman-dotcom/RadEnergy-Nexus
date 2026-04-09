/** Inventory decision workflow — mock normalized */

export const MOCK_INVENTORY_HEALTH = {
  healthScore: 78,
  inStockRate: 0.94,
  skusTracked: 128,
  overstockSkus: 9,
  atRiskSkus: 14,
} as const;

export const MOCK_LOW_STOCK_ROWS = [
  { sku: "RAD-2002", title: "Geiger Counter Pro", sellable: 18, daysCover: 12 },
  { sku: "RAD-4100", title: "Calibration Kit", sellable: 8, daysCover: 6 },
  { sku: "RAD-1200", title: "Carry Case", sellable: 22, daysCover: 15 },
] as const;

/** 90-day reorder forecast — placeholder curve + suggested qty */
export const MOCK_REORDER_FORECAST_90D = [
  { week: "W1–W4", suggestedUnits: 420, confidence: "medium" },
  { week: "W5–W8", suggestedUnits: 380, confidence: "medium" },
  { week: "W9–W13", suggestedUnits: 510, confidence: "low" },
] as const;

export const MOCK_PURCHASE_ORDERS = [
  { id: "PO-2401", vendor: "RadSupply Co.", status: "Open", eta: "2026-04-22", valueUsd: 12400 },
  { id: "PO-2398", vendor: "MCF Inbound", status: "In transit", eta: "2026-04-14", valueUsd: 8200 },
  { id: "PO-2392", vendor: "Component LLC", status: "Received", eta: "—", valueUsd: 3100 },
] as const;
