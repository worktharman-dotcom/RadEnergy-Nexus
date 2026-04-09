export interface DashboardSectionProps {
  title: string;
  children: React.ReactNode;
}

/** Grouped content block for dashboard pages */
export function DashboardSection({ title, children }: DashboardSectionProps) {
  return (
    <section className="rounded-xl border border-slate-800/80 bg-slate-900/40 p-6 ring-1 ring-white/[0.04]">
      <h2 className="text-base font-semibold text-white">{title}</h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}
