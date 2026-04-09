import {
  forwardWorkspaceId,
  getUpstreamApiBase,
  isIntegrationPlatform,
} from "@/lib/server/integration-upstream";
import { NextRequest, NextResponse } from "next/server";

export async function POST(
  request: NextRequest,
  context: { params: Promise<{ platform: string }> },
) {
  const { platform } = await context.params;
  if (!isIntegrationPlatform(platform)) {
    return NextResponse.json({ error: "unknown_platform" }, { status: 400 });
  }

  const base = getUpstreamApiBase();
  const bodyText = await request.text();
  const workspaceId = forwardWorkspaceId(request);

  const res = await fetch(`${base}/v1/integrations/${platform}/credentials`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-workspace-id": workspaceId,
    },
    body: bodyText,
  });

  const out = await res.text();
  return new NextResponse(out, {
    status: res.status,
    headers: { "Content-Type": res.headers.get("content-type") ?? "application/json" },
  });
}
