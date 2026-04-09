import type { ReactNode } from "react";
import { AppHeader } from "@/components/app-header";
import { NestedSidebar } from "@/components/nested-sidebar";

export function DashboardShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen bg-gradient-to-b from-slate-950 via-slate-950 to-slate-900">
      <NestedSidebar />
      <div className="flex min-h-0 min-w-0 flex-1 flex-col">
        <AppHeader />
        <main className="flex-1 overflow-y-auto px-3 py-5 sm:px-5 sm:py-6 lg:px-6 lg:py-7">
          <div className="mx-auto max-w-[1600px]">{children}</div>
        </main>
      </div>
    </div>
  );
}
