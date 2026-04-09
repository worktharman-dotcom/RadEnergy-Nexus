import type { ReactNode } from "react";

export type StatusPillVariant =
  | "neutral"
  | "info"
  | "success"
  | "warning"
  | "danger";

const variants: Record<StatusPillVariant, string> = {
  neutral: "border-slate-700/80 bg-slate-800/50 text-slate-300",
  info: "border-sky-800/60 bg-sky-950/50 text-sky-200/90",
  success: "border-emerald-800/60 bg-emerald-950/40 text-emerald-200/90",
  warning: "border-amber-800/60 bg-amber-950/40 text-amber-200/90",
  danger: "border-rose-800/60 bg-rose-950/40 text-rose-200/90",
};

export interface StatusPillProps {
  children: ReactNode;
  variant?: StatusPillVariant;
  className?: string;
}

export function StatusPill({
  children,
  variant = "neutral",
  className = "",
}: StatusPillProps) {
  return (
    <span
      className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
