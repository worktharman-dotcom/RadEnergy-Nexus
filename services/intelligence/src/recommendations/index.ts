import type { InventorySku, Recommendation } from "@radenergy/shared-types";

export interface RecommendationInput {
  inventory: InventorySku[];
}

/**
 * Placeholder recommendation engine — replace with forecasting and margin-aware logic.
 */
export function generateRecommendations(
  input: RecommendationInput,
): Recommendation[] {
  const recs: Recommendation[] = [];
  const low = input.inventory.filter((s) => s.sellableUnits < 25);
  const high = input.inventory.filter((s) => s.sellableUnits > 200);

  if (low.length > 0) {
    recs.push({
      id: "replen-mcf",
      title: "Replenish MCF inventory",
      rationale:
        "One or more SKUs are below the mock safety stock threshold. Plan inbound shipments.",
      priority: "high",
      relatedSkus: low.map((s) => s.sku),
    });
  }

  if (high.length > 0) {
    recs.push({
      id: "promote-overstock",
      title: "Consider promotions on slow-moving high stock",
      rationale:
        "Mock heuristic: high sellable counts may benefit from ads or bundles.",
      priority: "medium",
      relatedSkus: high.map((s) => s.sku),
    });
  }

  if (recs.length === 0) {
    recs.push({
      id: "monitor",
      title: "Continue monitoring",
      rationale: "No urgent mock actions based on current placeholder data.",
      priority: "low",
    });
  }

  return recs;
}
