import type { ReactNode } from "react";

export interface SectionCardProps {
  title?: string;
  /** Right-aligned header slot (tabs, link, etc.) */
  action?: ReactNode;
  children: ReactNode;
  className?: string;
  /** Tighter padding for dense layouts */
  dense?: boolean;
  /** Visually emphasize as primary panel */
  emphasis?: boolean;
}

export function SectionCard({
  title,
  action,
  children,
  className = "",
  dense,
  emphasis,
}: SectionCardProps) {
  const pad = dense ? "p-3" : "p-4";
  const ring = emphasis
    ? "ring-1 ring-sky-500/20 border-slate-700/90"
    : "ring-1 ring-white/[0.04] border-slate-800/90";

  return (
    <section
      className={`rounded-lg border bg-slate-900/55 ${ring} ${pad} ${className}`}
    >
      {title || action ? (
        <div className="mb-2 flex items-start justify-between gap-2 border-b border-slate-800/60 pb-2">
          {title ? (
            <h2 className="text-xs font-semibold uppercase tracking-wide text-slate-400">
              {title}
            </h2>
          ) : (
            <span />
          )}
          {action ? (
            <div className="shrink-0 text-[11px] text-slate-500">{action}</div>
          ) : null}
        </div>
      ) : null}
      {children}
    </section>
  );
}
