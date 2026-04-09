import { getUpstreamApiBase } from "@/lib/server/integration-upstream";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const base = getUpstreamApiBase();
  const days = request.nextUrl.searchParams.get("days") ?? "30";

  const res = await fetch(
    `${base}/v1/sales/overview?days=${encodeURIComponent(days)}`,
    { cache: "no-store" },
  );
  const text = await res.text();
  return new NextResponse(text, {
    status: res.status,
    headers: {
      "Content-Type": res.headers.get("content-type") ?? "application/json",
    },
  });
}
