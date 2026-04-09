import type { ReactNode } from "react";

export interface PageBodyProps {
  children: ReactNode;
  dense?: boolean;
}

/** Vertical rhythm below `PageHeader` */
export function PageBody({ children, dense }: PageBodyProps) {
  return (
    <div className={dense ? "mt-4 space-y-3" : "mt-8 space-y-6"}>{children}</div>
  );
}
