export interface PageHeaderProps {
  title: string;
  description?: string;
  /** Tighter header for dense OS layouts */
  dense?: boolean;
}

export function PageHeader({ title, description, dense }: PageHeaderProps) {
  return (
    <header
      className={`border-b border-slate-800/80 ${dense ? "pb-3" : "pb-6"}`}
    >
      <h1
        className={`font-semibold tracking-tight text-white ${
          dense ? "text-lg sm:text-xl" : "text-2xl sm:text-3xl"
        }`}
      >
        {title}
      </h1>
      {description ? (
        <p
          className={`max-w-3xl text-slate-400 ${dense ? "mt-1 text-xs leading-snug" : "mt-2 text-sm"}`}
        >
          {description}
        </p>
      ) : null}
    </header>
  );
}
