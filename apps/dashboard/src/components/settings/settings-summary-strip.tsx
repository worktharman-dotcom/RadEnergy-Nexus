import { Activity, Bell, Link2, RefreshCw } from "./lucide-shim";

export interface SummaryStripProps {
  connectedPlatforms: number;
  totalPlatforms: number;
  lastFullSyncLabel: string;
  syncHealthScore: number;
  syncHealthLabel: string;
  activeAlerts: number;
}

export function SettingsSummaryStrip({
  connectedPlatforms,
  totalPlatforms,
  lastFullSyncLabel,
  syncHealthScore,
  syncHealthLabel,
  activeAlerts,
}: SummaryStripProps) {
  const cards = [
    {
      icon: Link2,
      label: "Connected platforms",
      value: `${connectedPlatforms}/${totalPlatforms}`,
      sub: "Credentials saved and connection test passed",
    },
    {
      icon: RefreshCw,
      label: "Last full sync",
      value: lastFullSyncLabel.split("·")[0]?.trim() ?? lastFullSyncLabel,
      sub: lastFullSyncLabel.includes("·")
        ? lastFullSyncLabel.split("·").slice(1).join("·").trim()
        : "UTC snapshot",
    },
    {
      icon: Activity,
      label: "Sync health",
      value: `${syncHealthScore}%`,
      sub: syncHealthLabel,
    },
    {
      icon: Bell,
      label: "Active alerts",
      value: String(activeAlerts),
      sub: "Open integration / sync issues",
    },
  ] as const;

  return (
    <div className="grid grid-cols-2 gap-2 lg:grid-cols-4">
      {cards.map((c) => (
        <div
          key={c.label}
          className="group rounded-lg border border-slate-800/90 bg-slate-900/60 p-3 ring-1 ring-white/[0.03] transition hover:border-slate-700/90 hover:bg-slate-900/80"
        >
          <div className="flex items-start gap-2.5">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-slate-700/80 bg-slate-950/80 text-slate-400 transition group-hover:border-sky-500/30 group-hover:text-sky-400/90">
              <c.icon className="h-4 w-4" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-500">
                {c.label}
              </p>
              <p className="mt-0.5 truncate text-base font-semibold tabular-nums text-white">
                {c.value}
              </p>
              <p className="mt-0.5 text-[11px] leading-snug text-slate-500">
                {c.sub}
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
