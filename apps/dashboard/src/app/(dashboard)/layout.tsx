import { DashboardShell } from "@/components/dashboard-shell";
import { DateRangeProvider } from "@/contexts/date-range-context";

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <DateRangeProvider>
      <DashboardShell>{children}</DashboardShell>
    </DateRangeProvider>
  );
}
