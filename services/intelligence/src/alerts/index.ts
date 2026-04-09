import type { Alert, InventorySku } from "@radenergy/shared-types";

export interface AlertInput {
  inventory: InventorySku[];
}

/**
 * Placeholder rules engine — replace with thresholds, anomaly detection, and schedules.
 */
export function evaluateAlerts(input: AlertInput): Alert[] {
  const now = new Date().toISOString();
  const alerts: Alert[] = [];

  for (const row of input.inventory) {
    if (row.sellableUnits < 25) {
      alerts.push({
        id: `low-stock-${row.sku}`,
        severity: row.sellableUnits < 15 ? "critical" : "warning",
        title: `Low stock: ${row.sku}`,
        message: `${row.title} has ${row.sellableUnits} sellable units.`,
        source: "amazon",
        channel: "amazon",
        createdAt: now,
      });
    }
  }

  if (alerts.length === 0) {
    alerts.push({
      id: "all-clear",
      severity: "info",
      title: "No inventory alerts",
      message: "Mock rules found no critical stock issues.",
      source: "system",
      createdAt: now,
    });
  }

  return alerts;
}
