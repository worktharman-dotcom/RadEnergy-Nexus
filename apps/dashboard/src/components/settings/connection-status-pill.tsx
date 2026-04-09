import { StatusPill, type StatusPillVariant } from "@/components/ui/status-pill";
import type { IntegrationConnectionStatus } from "@/lib/mocks/settings-workspace";

const map: Record<
  IntegrationConnectionStatus,
  { label: string; variant: StatusPillVariant }
> = {
  connected: { label: "Connected", variant: "success" },
  needs_attention: { label: "Needs attention", variant: "warning" },
  not_connected: { label: "Not connected", variant: "neutral" },
};

export function ConnectionStatusPill({
  status,
}: {
  status: IntegrationConnectionStatus;
}) {
  const { label, variant } = map[status];
  return <StatusPill variant={variant}>{label}</StatusPill>;
}
