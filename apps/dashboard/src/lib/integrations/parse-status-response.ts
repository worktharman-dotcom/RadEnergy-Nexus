import type { StatusRow } from "@/lib/integrations/merge-catalog";
import { normalizeIntegrationStatusItems } from "@/lib/integrations/normalize-integration-status";

/** Parse API JSON; always returns all platforms (defaults `not_connected`). */
export function parseIntegrationStatusResponse(data: unknown): StatusRow[] {
  if (!data || typeof data !== "object" || !("items" in data)) {
    return normalizeIntegrationStatusItems(null);
  }
  return normalizeIntegrationStatusItems(
    (data as { items: unknown }).items,
  );
}
