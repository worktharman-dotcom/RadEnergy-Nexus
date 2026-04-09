import type { ReactNode } from "react";

export interface KpiCardProps {
  label: string;
  value: string;
  /** Optional context under the value, e.g. period or delta */
  hint?: string;
  /** Compact density for operating dashboards */
  compact?: boolean;
  /** e.g. MetricDelta */
  footer?: ReactNode;
}

export function KpiCard({
  label,
  value,
  hint,
  compact,
  footer,
}: KpiCardProps) {
  return (
    <article
      className={`rounded-lg border border-slate-800/90 bg-slate-900/70 ring-1 ring-white/[0.04] backdrop-blur-sm transition hover:border-slate-700/80 hover:bg-slate-900/85 ${
        compact ? "px-3 py-2.5" : "p-5"
      }`}
    >
      <h3
        className={`font-medium text-slate-500 ${compact ? "text-[11px] uppercase tracking-wide" : "text-sm"}`}
      >
        {label}
      </h3>
      <p
        className={`font-semibold tracking-tight text-white ${
          compact ? "mt-1 text-lg tabular-nums" : "mt-2 text-2xl sm:text-3xl"
        }`}
      >
        {value}
      </p>
      {hint ? (
        <p
          className={`text-slate-500 ${compact ? "mt-0.5 text-[10px] leading-tight" : "mt-2 text-xs"}`}
        >
          {hint}
        </p>
      ) : null}
      {footer ? <div className={compact ? "mt-1" : "mt-2"}>{footer}</div> : null}
    </article>
  );
}
