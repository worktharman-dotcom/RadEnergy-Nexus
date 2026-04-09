"use client";

import { DashboardSection } from "@/components/dashboard-section";
import {
  aggregateOrderRecords,
  parseShopifyOrdersResponse,
} from "@/lib/shopify/aggregate-orders";
import { useCallback, useEffect, useState } from "react";

const DAYS = 7;

export function ShopifyPlatformMetrics() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [rawJson, setRawJson] = useState<unknown>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/shopify/orders?days=${DAYS}`, {
        cache: "no-store",
      });
      const j: unknown = await res.json();
      if (!res.ok) {
        const msg =
          j && typeof j === "object" && "error" in j && typeof (j as { error: string }).error === "string"
            ? (j as { error: string }).error
            : `Request failed (${res.status})`;
        setError(msg);
        setRawJson(null);
        return;
      }
      setRawJson(j);
      if (!parseShopifyOrdersResponse(j)) {
        setError("Unexpected response from /api/shopify/orders");
        setRawJson(null);
      }
    } catch {
      setError("Network error loading Shopify data.");
      setRawJson(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const parsed = rawJson ? parseShopifyOrdersResponse(rawJson) : null;
  const agg = parsed ? aggregateOrderRecords(parsed.items) : null;
  const live = parsed?.meta.liveDataAvailable === true;

  return (
    <DashboardSection title={`Store snapshot (last ${DAYS} days)`}>
      {loading ? (
        <p className="text-sm text-slate-500">Loading Shopify orders…</p>
      ) : null}

      {error ? (
        <div
          className="mb-4 rounded-md border border-amber-500/30 bg-amber-950/20 px-3 py-2 text-sm text-amber-100/90"
          role="alert"
        >
          {error}
        </div>
      ) : null}

      {parsed && !live ? (
        <div className="rounded-lg border border-dashed border-slate-700/80 bg-slate-900/25 px-4 py-8 text-center">
          <p className="text-sm leading-relaxed text-slate-300">{parsed.meta.summary}</p>
          {parsed.meta.missingEnvironmentVariables &&
          parsed.meta.missingEnvironmentVariables.length > 0 ? (
            <ul className="mx-auto mt-4 max-w-md list-none space-y-1.5 text-left text-[11px]">
              {parsed.meta.missingEnvironmentVariables.map((name) => (
                <li
                  key={name}
                  className="rounded border border-slate-800/80 bg-slate-950/50 px-2 py-1.5 font-mono text-slate-400"
                >
                  {name}
                </li>
              ))}
            </ul>
          ) : null}
          {parsed.error ? (
            <p className="mt-4 text-xs text-amber-200/85">{parsed.error}</p>
          ) : null}
        </div>
      ) : null}

      {live ? (
        <p className="mb-3 text-[11px] text-emerald-400/80">{parsed?.meta.summary}</p>
      ) : null}

      {live && agg ? (
        <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <dt className="text-xs uppercase text-slate-500">Orders</dt>
            <dd className="mt-1 text-xl font-semibold text-white tabular-nums">
              {agg.orders.toLocaleString()}
            </dd>
          </div>
          <div>
            <dt className="text-xs uppercase text-slate-500">Revenue</dt>
            <dd className="mt-1 text-xl font-semibold text-white tabular-nums">
              {agg.currencies.length === 1
                ? `${agg.currencies[0] === "USD" ? "$" : `${agg.currencies[0]} `}${agg.revenueUsd.toLocaleString(undefined, { maximumFractionDigits: 0 })}`
                : agg.revenueUsd.toLocaleString(undefined, { maximumFractionDigits: 0 })}
            </dd>
            {agg.currencies.length > 1 ? (
              <dd className="mt-0.5 text-[10px] text-slate-500">
                Mixed currencies ({agg.currencies.join(", ")}) — numeric sum only
              </dd>
            ) : null}
          </div>
          <div>
            <dt className="text-xs uppercase text-slate-500">AOV</dt>
            <dd className="mt-1 text-xl font-semibold text-white tabular-nums">
              {agg.orders > 0
                ? `${agg.currencies.length === 1 && agg.currencies[0] === "USD" ? "$" : ""}${agg.aovUsd.toFixed(2)}`
                : "—"}
            </dd>
          </div>
          <div>
            <dt className="text-xs uppercase text-slate-500">Units</dt>
            <dd className="mt-1 text-xl font-semibold text-white tabular-nums">
              {agg.units.toLocaleString()}
            </dd>
          </div>
        </dl>
      ) : null}
    </DashboardSection>
  );
}
