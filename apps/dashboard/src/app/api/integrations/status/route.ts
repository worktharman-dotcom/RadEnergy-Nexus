import {
  forwardWorkspaceId,
  getUpstreamApiBase,
} from "@/lib/server/integration-upstream";
import { normalizeIntegrationStatusItems } from "@/lib/integrations/normalize-integration-status";
import { NextRequest, NextResponse } from "next/server";

function defaultPayload() {
  return { items: normalizeIntegrationStatusItems(null) };
}

/**
 * GET /api/integrations/status — proxies to apps/api (see getUpstreamApiBase / API_URL).
 * Every platform is included; missing or invalid upstream data defaults to `not_connected`.
 */
export async function GET(request: NextRequest) {
  const base = getUpstreamApiBase();
  const workspaceId = forwardWorkspaceId(request);

  try {
    const res = await fetch(`${base}/v1/integrations/status`, {
      headers: { "x-workspace-id": workspaceId },
      cache: "no-store",
    });
    if (!res.ok) {
      return NextResponse.json(defaultPayload());
    }
    const data: unknown = await res.json();
    const items =
      data && typeof data === "object" && "items" in data
        ? (data as { items: unknown }).items
        : null;
    return NextResponse.json({ items: normalizeIntegrationStatusItems(items) });
  } catch {
    return NextResponse.json(defaultPayload());
  }
}
