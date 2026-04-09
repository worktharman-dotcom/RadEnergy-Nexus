"use client";

import { SettingsSummaryStrip } from "@/components/settings/settings-summary-strip";
import { IntegrationPlatformCard } from "@/components/settings/integration-platform-card";
import {
  CredentialsPanel,
  type IntegrationApiSetup,
} from "@/components/settings/credentials-panel";
import { deriveWorkspaceSummaryFromMerged } from "@/lib/integrations/derive-summary";
import type { StatusRow } from "@/lib/integrations/merge-catalog";
import { mergeCatalogWithStatus } from "@/lib/integrations/merge-catalog";
import { parseIntegrationStatusResponse } from "@/lib/integrations/parse-status-response";
import {
  MOCK_SYNC_JOBS,
  PLATFORM_CREDENTIAL_FIELDS,
} from "@/lib/mocks/settings-workspace";
import { Activity, Bell, Plug, Settings2, Shield } from "./lucide-shim";
import { useCallback, useEffect, useMemo, useState } from "react";

type TabId = "general" | "integrations" | "sync" | "notifications" | "security";

const TABS: { id: TabId; label: string; icon: typeof Settings2 }[] = [
  { id: "general", label: "General", icon: Settings2 },
  { id: "integrations", label: "Integrations", icon: Plug },
  { id: "sync", label: "Sync health", icon: Activity },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "security", label: "Security", icon: Shield },
];

export function SettingsControlCenter() {
  const [tab, setTab] = useState<TabId>("integrations");
  const [panel, setPanel] = useState<{
    platformId: string;
    mode: "connect" | "manage";
  } | null>(null);

  const [statusRows, setStatusRows] = useState<StatusRow[]>([]);
  const [statusLoading, setStatusLoading] = useState(true);
  const [actionError, setActionError] = useState<string | null>(null);
  const [apiSetup, setApiSetup] = useState<IntegrationApiSetup | null>(null);

  const [notifEmail, setNotifEmail] = useState(true);
  const [notifSlack, setNotifSlack] = useState(false);
  const [notifDigest, setNotifDigest] = useState(true);

  const merged = useMemo(
    () => mergeCatalogWithStatus(statusRows),
    [statusRows],
  );
  const summary = useMemo(
    () => deriveWorkspaceSummaryFromMerged(merged),
    [merged],
  );

  const refreshStatus = useCallback(async () => {
    const res = await fetch("/api/integrations/status", { cache: "no-store" });
    const j: unknown = await res.json();
    setStatusRows(parseIntegrationStatusResponse(j));
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        await refreshStatus();
      } finally {
        if (!cancelled) setStatusLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [refreshStatus]);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch("/api/config/backend", { cache: "no-store" });
        const j: unknown = await res.json();
        if (cancelled || !j || typeof j !== "object") return;
        const o = j as Record<string, unknown>;
        if (
          typeof o.apiUrlExplicit === "boolean" &&
          typeof o.defaultLocalApiUrl === "string"
        ) {
          setApiSetup({
            apiUrlExplicit: o.apiUrlExplicit,
            defaultLocalApiUrl: o.defaultLocalApiUrl,
          });
        }
      } catch {
        /* ignore */
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const panelPlatform = useMemo(
    () => merged.find((p) => p.id === panel?.platformId),
    [merged, panel?.platformId],
  );

  const panelFields = panel?.platformId
    ? PLATFORM_CREDENTIAL_FIELDS[panel.platformId] ?? []
    : [];

  const openPanel = useCallback(
    (platformId: string, mode: "connect" | "manage") => {
      setPanel({ platformId, mode });
    },
    [],
  );

  const closePanel = useCallback(() => setPanel(null), []);

  const mockSync = (label: string, id: string) => {
    console.info(`[mock] ${label} for ${id}`);
  };

  const runTestConnection = useCallback(
    async (platformId: string) => {
      setActionError(null);
      try {
        const res = await fetch(
          `/api/integrations/${encodeURIComponent(platformId)}/test`,
          { method: "POST" },
        );
        if (!res.ok) {
          let msg = `Test failed (${res.status})`;
          try {
            const j = (await res.json()) as { message?: string };
            if (j.message) msg = j.message;
          } catch {
            /* ignore */
          }
          if (
            (res.status === 502 || res.status === 503 || res.status === 504) &&
            apiSetup
          ) {
            msg = `Could not reach apps/api at ${apiSetup.defaultLocalApiUrl}. ${msg}`;
          }
          setActionError(msg);
          return;
        }
        await refreshStatus();
      } catch {
        setActionError("Network error while testing connection.");
      }
    },
    [refreshStatus, apiSetup],
  );

  const runSyncNow = useCallback(
    async (platformId: string) => {
      setActionError(null);
      try {
        const res = await fetch(
          `/api/integrations/${encodeURIComponent(platformId)}/sync`,
          { method: "POST" },
        );
        if (!res.ok) {
          let msg = `Sync failed (${res.status})`;
          try {
            const j = (await res.json()) as { message?: string };
            if (j.message) msg = j.message;
          } catch {
            /* ignore */
          }
          if (
            (res.status === 502 || res.status === 503 || res.status === 504) &&
            apiSetup
          ) {
            msg = `Could not reach apps/api at ${apiSetup.defaultLocalApiUrl}. ${msg}`;
          }
          setActionError(msg);
          return;
        }
        await refreshStatus();
      } catch {
        setActionError("Network error while triggering sync.");
      }
    },
    [refreshStatus, apiSetup],
  );

  return (
    <div className="space-y-4">
      <SettingsSummaryStrip
        connectedPlatforms={summary.connectedPlatforms}
        totalPlatforms={summary.totalPlatforms}
        lastFullSyncLabel={summary.lastFullSyncLabel}
        syncHealthScore={summary.syncHealthScore}
        syncHealthLabel={summary.syncHealthLabel}
        activeAlerts={summary.activeAlerts}
      />

      {/* Tab bar */}
      <div className="border-b border-slate-800/80">
        <nav className="-mb-px flex flex-wrap gap-1" aria-label="Settings sections">
          {TABS.map((t) => {
            const active = tab === t.id;
            const I = t.icon;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`flex items-center gap-1.5 border-b-2 px-3 py-2.5 text-[12px] font-semibold transition ${
                  active
                    ? "border-sky-500 text-white"
                    : "border-transparent text-slate-500 hover:border-slate-600 hover:text-slate-300"
                }`}
              >
                <I className="h-3.5 w-3.5 opacity-80" />
                {t.label}
              </button>
            );
          })}
        </nav>
      </div>

      <div className="min-h-[420px]">
        {tab === "general" && (
          <section className="space-y-4">
            <div className="rounded-lg border border-slate-800/90 bg-slate-900/40 p-4 ring-1 ring-white/[0.03]">
              <h3 className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                Workspace
              </h3>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                <label className="block">
                  <span className="text-[11px] text-slate-400">Display name</span>
                  <input
                    type="text"
                    defaultValue="RadEnergy Nexus"
                    className="mt-1 w-full rounded-md border border-slate-700/80 bg-slate-950/80 px-2.5 py-2 text-[13px] text-white focus:border-sky-500/50 focus:outline-none focus:ring-1 focus:ring-sky-500/30"
                  />
                </label>
                <label className="block">
                  <span className="text-[11px] text-slate-400">Default timezone</span>
                  <select className="mt-1 w-full rounded-md border border-slate-700/80 bg-slate-950/80 px-2.5 py-2 text-[13px] text-white focus:border-sky-500/50 focus:outline-none focus:ring-1 focus:ring-sky-500/30">
                    <option>UTC</option>
                    <option>America/New_York</option>
                    <option>America/Los_Angeles</option>
                  </select>
                </label>
              </div>
              <button
                type="button"
                onClick={() => mockSync("Save workspace settings", "workspace")}
                className="mt-4 rounded-md bg-slate-800 px-3 py-2 text-[12px] font-semibold text-white hover:bg-slate-700"
              >
                Save changes
              </button>
            </div>
          </section>
        )}

        {tab === "integrations" && (
          <section>
            <p className="mb-3 text-[12px] leading-relaxed text-slate-500">
              Connect sales, ads, and support platforms. Credentials are never stored in the
              browser — only submitted to your API and persisted encrypted server-side. Status
              shows <span className="font-medium text-slate-400">Connected</span> only after
              credentials are saved and a connection test succeeds.
            </p>
            {apiSetup && !apiSetup.apiUrlExplicit ? (
              <div
                className="mb-3 rounded-lg border border-amber-500/30 bg-amber-950/20 px-3 py-2.5 text-[12px] leading-snug text-amber-100/90"
                role="status"
              >
                <span className="font-semibold text-amber-200/95">Integration API fallback.</span>{" "}
                <span className="font-mono">API_URL</span> is missing from{" "}
                <span className="font-mono">apps/dashboard/.env.local</span>, so requests use{" "}
                <span className="font-mono text-amber-200/90">
                  {apiSetup.defaultLocalApiUrl}
                </span>
                . Define <span className="font-mono">API_URL</span> in that file to point at your
                Fastify server (see README). Keep <span className="font-mono">apps/api</span>{" "}
                running for saves and tests.
              </div>
            ) : null}
            {statusLoading ? (
              <p className="mb-3 text-[11px] text-slate-500">Loading integration status…</p>
            ) : null}
            {actionError ? (
              <div
                className="mb-3 rounded-md border border-amber-500/30 bg-amber-950/25 px-3 py-2 text-[12px] text-amber-100/90"
                role="alert"
              >
                {actionError}
              </div>
            ) : null}
            <div
              className={`grid gap-3 sm:grid-cols-2 xl:grid-cols-3 ${
                statusLoading ? "opacity-60" : ""
              }`}
            >
              {merged.map((p) => (
                <IntegrationPlatformCard
                  key={p.id}
                  platform={p}
                  onConnect={() => openPanel(p.id, "connect")}
                  onManage={() => openPanel(p.id, "manage")}
                  onSyncNow={() => void runSyncNow(p.id)}
                  onTestConnection={() => void runTestConnection(p.id)}
                />
              ))}
            </div>
          </section>
        )}

        {tab === "sync" && (
          <section className="rounded-lg border border-slate-800/90 bg-slate-900/40 ring-1 ring-white/[0.03]">
            <div className="border-b border-slate-800/80 px-4 py-3">
              <h3 className="text-sm font-semibold text-white">Job health</h3>
              <p className="text-[11px] text-slate-500">
                Mock scheduler — wire to worker status API later.
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[520px] text-left text-[12px]">
                <thead>
                  <tr className="border-b border-slate-800/80 text-[10px] uppercase tracking-wide text-slate-500">
                    <th className="px-4 py-2 font-semibold">Job</th>
                    <th className="px-4 py-2 font-semibold">Schedule</th>
                    <th className="px-4 py-2 font-semibold">Last run</th>
                    <th className="px-4 py-2 font-semibold">Status</th>
                    <th className="px-4 py-2 font-semibold text-right">Duration</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/50 text-slate-300">
                  {MOCK_SYNC_JOBS.map((j) => (
                    <tr key={j.id} className="hover:bg-slate-800/20">
                      <td className="px-4 py-2.5 font-medium text-white">{j.name}</td>
                      <td className="px-4 py-2.5 text-slate-500">{j.schedule}</td>
                      <td className="px-4 py-2.5 font-mono text-[11px] text-slate-400">
                        {j.lastRun.replace("T", " ").slice(0, 16)} UTC
                      </td>
                      <td className="px-4 py-2.5">
                        <span
                          className={
                            j.lastStatus === "success"
                              ? "text-emerald-400/90"
                              : "text-amber-400/90"
                          }
                        >
                          {j.lastStatus}
                        </span>
                      </td>
                      <td className="px-4 py-2.5 text-right tabular-nums text-slate-400">
                        {j.durationSec}s
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {tab === "notifications" && (
          <section className="space-y-3 rounded-lg border border-slate-800/90 bg-slate-900/40 p-4 ring-1 ring-white/[0.03]">
            <h3 className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
              Channels
            </h3>
            {[
              ["Integration alerts (email)", notifEmail, setNotifEmail] as const,
              ["Slack #ops digest", notifSlack, setNotifSlack] as const,
              ["Weekly executive digest", notifDigest, setNotifDigest] as const,
            ].map(([label, on, setOn]) => (
              <label
                key={String(label)}
                className="flex cursor-pointer items-center justify-between gap-3 rounded-md border border-slate-800/60 bg-slate-950/40 px-3 py-2.5 transition hover:border-slate-700/80"
              >
                <span className="text-[13px] text-slate-200">{label}</span>
                <input
                  type="checkbox"
                  checked={on}
                  onChange={(e) => setOn(e.target.checked)}
                  className="h-4 w-4 rounded border-slate-600 bg-slate-900 text-sky-600 focus:ring-sky-500/40"
                />
              </label>
            ))}
            <button
              type="button"
              onClick={() => mockSync("Save notification prefs", "notifications")}
              className="rounded-md bg-slate-800 px-3 py-2 text-[12px] font-semibold text-white hover:bg-slate-700"
            >
              Save preferences
            </button>
          </section>
        )}

        {tab === "security" && (
          <section className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-lg border border-slate-800/90 bg-slate-900/40 p-4 ring-1 ring-white/[0.03]">
              <h3 className="text-sm font-semibold text-white">Authentication</h3>
              <p className="mt-1 text-[11px] text-slate-500">
                SSO and SCIM placeholders for enterprise workspace.
              </p>
              <button
                type="button"
                disabled
                className="mt-3 rounded-md border border-slate-700/80 px-3 py-2 text-[12px] font-medium text-slate-500"
              >
                Configure SSO (soon)
              </button>
            </div>
            <div className="rounded-lg border border-slate-800/90 bg-slate-900/40 p-4 ring-1 ring-white/[0.03]">
              <h3 className="text-sm font-semibold text-white">API access</h3>
              <p className="mt-1 text-[11px] text-slate-500">
                Rotate workspace API keys server-side; never embed in the dashboard bundle.
              </p>
              <button
                type="button"
                onClick={() => mockSync("Open API keys (mock)", "api")}
                className="mt-3 rounded-md bg-slate-800 px-3 py-2 text-[12px] font-semibold text-white hover:bg-slate-700"
              >
                Manage API keys
              </button>
            </div>
          </section>
        )}
      </div>

      {panel ? (
        <CredentialsPanel
          open
          platformId={panel.platformId}
          platformName={panelPlatform?.name ?? panel.platformId}
          mode={panel.mode}
          fields={panelFields}
          onClose={closePanel}
          onAfterSave={refreshStatus}
          apiSetup={apiSetup}
        />
      ) : null}
    </div>
  );
}
