"use client";

import { DashboardSection } from "@/components/dashboard-section";
import type { SalesOverview } from "@radenergy/shared-types";
import { useCallback, useEffect, useState } from "react";

function isSalesOverview(x: unknown): x is SalesOverview {
  if (!x || typeof x !== "object") return false;
  const o = x as Record<string, unknown>;
  return (
    typeof o.generatedAt === "string" &&
    o.totals !== null &&
    typeof o.totals === "object" &&
    typeof (o.totals as { revenueUsd?: unknown }).revenueUsd === "number"
  );
}

export function SalesOverviewClient() {
  const [data, setData] = useState<SalesOverview | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/sales/overview?days=30", {
        cache: "no-store",
      });
      const j: unknown = await res.json();
      if (!res.ok) {
        const msg =
          j && typeof j === "object" && "error" in j && typeof (j as { error: string }).error === "string"
            ? (j as { error: string }).error
            : `Request failed (${res.status})`;
        setError(msg);
        setData(null);
        return;
      }
      if (!isSalesOverview(j)) {
        setError("Unexpected response shape from /api/sales/overview");
        setData(null);
        return;
      }
      setData(j);
    } catch {
      setError("Could not load sales overview.");
      setData(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const u = data?.totals;
  const shopify = data?.channelMix.find((c) => c.channel === "shopify");
  const amazon = data?.channelMix.find((c) => c.channel === "amazon");

  return (
    <DashboardSection title="Unified sales">
      {loading ? (
        <p className="text-sm text-slate-500">Loading sales from API…</p>
      ) : null}
      {error ? (
        <p className="mb-4 rounded-md border border-amber-500/30 bg-amber-950/20 px-3 py-2 text-sm text-amber-100/90">
          {error}
        </p>
      ) : null}
      {data?.shopifyLiveData && !data.shopifyLiveData.liveDataAvailable && !loading && !error ? (
        <p className="mb-4 rounded-md border border-slate-800/80 bg-slate-900/30 px-3 py-2 text-xs leading-snug text-slate-400">
          {data.shopifyLiveData.summary}
          {data.shopifyLiveData.missingEnvironmentVariables &&
          data.shopifyLiveData.missingEnvironmentVariables.length > 0 ? (
            <span className="mt-2 block font-mono text-[10px] text-slate-500">
              {data.shopifyLiveData.missingEnvironmentVariables.join(" · ")}
            </span>
          ) : null}
        </p>
      ) : null}
      {u ? (
        <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          <div>
            <dt className="text-xs uppercase text-slate-500">Revenue</dt>
            <dd className="mt-1 text-2xl font-semibold text-white">
              ${u.revenueUsd.toLocaleString(undefined, { maximumFractionDigits: 0 })}
            </dd>
          </div>
          <div>
            <dt className="text-xs uppercase text-slate-500">Orders</dt>
            <dd className="mt-1 text-2xl font-semibold text-white">{u.orders}</dd>
          </div>
          <div>
            <dt className="text-xs uppercase text-slate-500">Units</dt>
            <dd className="mt-1 text-2xl font-semibold text-white">{u.units}</dd>
          </div>
          <div>
            <dt className="text-xs uppercase text-slate-500">AOV</dt>
            <dd className="mt-1 text-2xl font-semibold text-white">
              ${u.aovUsd.toFixed(2)}
            </dd>
          </div>
          <div>
            <dt className="text-xs uppercase text-slate-500">Mix</dt>
            <dd className="mt-1 text-sm text-slate-300">
              Amazon {((amazon?.share ?? 0) * 100).toFixed(0)}% · Shopify{" "}
              {((shopify?.share ?? 0) * 100).toFixed(0)}%
            </dd>
          </div>
        </dl>
      ) : !loading && !error ? (
        <p className="text-sm text-slate-500">No sales data.</p>
      ) : null}
      {data?.generatedAt ? (
        <p className="mt-4 text-[11px] text-slate-600">
          Updated {new Date(data.generatedAt).toLocaleString()} · window from API (default 30d)
        </p>
      ) : null}
    </DashboardSection>
  );
}
