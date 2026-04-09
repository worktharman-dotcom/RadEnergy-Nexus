export type DeltaDirection = "up" | "down" | "flat";

export interface MetricDeltaProps {
  value: string;
  direction?: DeltaDirection;
  label?: string;
  /** When true, use subtler styling (e.g. inline under a metric) */
  subtle?: boolean;
}

const dirClass: Record<DeltaDirection, string> = {
  up: "text-emerald-400",
  down: "text-rose-400",
  flat: "text-slate-500",
};

const arrow: Record<DeltaDirection, string> = {
  up: "↑",
  down: "↓",
  flat: "→",
};

export function MetricDelta({
  value,
  direction = "flat",
  label,
  subtle,
}: MetricDeltaProps) {
  return (
    <span
      className={`inline-flex items-center gap-1 font-mono text-[11px] font-medium ${dirClass[direction]} ${subtle ? "opacity-90" : ""}`}
    >
      <span aria-hidden>{arrow[direction]}</span>
      <span>{value}</span>
      {label ? (
        <span className="font-sans font-normal text-slate-500">{label}</span>
      ) : null}
    </span>
  );
}
