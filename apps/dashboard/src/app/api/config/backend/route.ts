import {
  DEFAULT_LOCAL_API_BASE,
  getUpstreamApiBase,
  isUpstreamApiUrlExplicit,
} from "@/lib/server/integration-upstream";
import { NextResponse } from "next/server";

/**
 * Safe, non-secret metadata for the dashboard UI (integration setup, etc.).
 * The browser never receives the upstream URL when `API_URL` is set (only whether it was explicit).
 */
export async function GET() {
  const explicit = isUpstreamApiUrlExplicit();
  return NextResponse.json({
    apiUrlExplicit: explicit,
    /** Same as `!apiUrlExplicit` — show Integrations warning only when true */
    usingDefaultFallback: !explicit,
    /** Shown in UI when using fallback */
    defaultLocalApiUrl: DEFAULT_LOCAL_API_BASE,
    /** Effective base when fallback (only then — avoids leaking custom `API_URL`) */
    effectiveApiBase: explicit ? null : getUpstreamApiBase(),
    integrationCredentialsPathTemplate:
      "POST /api/integrations/{platform}/credentials (Next.js → apps/api, server-side only)",
  });
}
