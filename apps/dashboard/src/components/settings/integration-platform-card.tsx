"use client";

import { ConnectionStatusPill } from "@/components/settings/connection-status-pill";
import { PlatformIcon } from "@/components/settings/platform-icons";
import type { IntegrationPlatformView } from "@/lib/integrations/merge-catalog";

export interface IntegrationPlatformCardProps {
  platform: IntegrationPlatformView;
  onConnect: () => void;
  onManage: () => void;
  onSyncNow: () => void;
  onTestConnection: () => void;
}

export function IntegrationPlatformCard({
  platform,
  onConnect,
  onManage,
  onSyncNow,
  onTestConnection,
}: IntegrationPlatformCardProps) {
  const btn =
    "rounded-md border px-2.5 py-1.5 text-[11px] font-semibold transition focus:outline-none focus:ring-1 focus:ring-sky-500/40 disabled:cursor-not-allowed disabled:opacity-40";

  return (
    <article className="group flex flex-col rounded-lg border border-slate-800/90 bg-slate-900/50 p-3 ring-1 ring-white/[0.03] transition hover:border-slate-700/90 hover:bg-slate-900/70 hover:ring-sky-500/10">
      <div className="flex gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-slate-700/80 bg-slate-950/80 text-slate-300 transition group-hover:border-sky-500/25 group-hover:text-sky-400/90">
          <PlatformIcon id={platform.id} className="h-5 w-5" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-sm font-semibold text-white">{platform.shortName}</h3>
            <ConnectionStatusPill status={platform.status} />
          </div>
          <p className="mt-1 text-[11px] leading-snug text-slate-500">
            {platform.description}
          </p>
          <p className="mt-2 text-[10px] uppercase tracking-wide text-slate-600">
            Last sync ·{" "}
            <span className="font-medium text-slate-400">{platform.lastSyncLabel}</span>
          </p>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-1.5 border-t border-slate-800/60 pt-3 sm:grid-cols-4">
        <button
          type="button"
          onClick={onConnect}
          disabled={platform.status === "connected"}
          title={
            platform.status === "connected"
              ? "Already connected — use Manage to rotate credentials"
              : undefined
          }
          className={`${btn} border-sky-600/50 bg-sky-950/40 text-sky-200 hover:bg-sky-900/50`}
        >
          Connect
        </button>
        <button
          type="button"
          onClick={onManage}
          disabled={platform.status === "not_connected"}
          className={`${btn} border-slate-600/80 bg-slate-800/40 text-slate-200 hover:bg-slate-800/70`}
        >
          Manage
        </button>
        <button
          type="button"
          onClick={onSyncNow}
          disabled={platform.status === "not_connected"}
          className={`${btn} border-slate-600/80 bg-slate-800/30 text-slate-300 hover:bg-slate-800/60`}
        >
          Sync now
        </button>
        <button
          type="button"
          onClick={onTestConnection}
          disabled={platform.status === "not_connected"}
          className={`${btn} border-emerald-800/40 bg-emerald-950/20 text-emerald-200/90 hover:bg-emerald-950/35`}
        >
          Test
        </button>
      </div>
    </article>
  );
}
