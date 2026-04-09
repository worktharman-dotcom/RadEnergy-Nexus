import type { ReactNode } from "react";

export interface DataTableColumn {
  id: string;
  header: string;
  align?: "left" | "right" | "center";
  className?: string;
}

export interface DataTableProps {
  columns: DataTableColumn[];
  rows: Record<string, ReactNode>[];
  dense?: boolean;
  emptyMessage?: string;
}

export function DataTable({
  columns,
  rows,
  dense,
  emptyMessage = "No rows",
}: DataTableProps) {
  const cellY = dense ? "py-1.5" : "py-2";
  const headY = dense ? "py-2" : "py-2.5";

  if (rows.length === 0) {
    return (
      <p className="py-4 text-center text-xs text-slate-500">{emptyMessage}</p>
    );
  }

  return (
    <div className="-mx-1 overflow-x-auto">
      <table className="w-full min-w-[280px] text-left text-[12px] text-slate-300">
        <thead>
          <tr className="border-b border-slate-800/90">
            {columns.map((col) => (
              <th
                key={col.id}
                className={`${headY} px-2 font-semibold uppercase tracking-wide text-[10px] text-slate-500 ${
                  col.align === "right"
                    ? "text-right"
                    : col.align === "center"
                      ? "text-center"
                      : "text-left"
                } ${col.className ?? ""}`}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-800/50">
          {rows.map((row, i) => (
            <tr key={i} className="hover:bg-slate-800/20">
              {columns.map((col) => (
                <td
                  key={col.id}
                  className={`${cellY} px-2 ${
                    col.align === "right"
                      ? "text-right tabular-nums"
                      : col.align === "center"
                        ? "text-center"
                        : ""
                  } ${col.className ?? ""}`}
                >
                  {row[col.id]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
