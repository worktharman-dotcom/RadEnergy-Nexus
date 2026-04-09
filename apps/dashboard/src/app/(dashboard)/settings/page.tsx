import { PageBody } from "@/components/page-body";
import { PageHeader } from "@/components/page-header";
import { SettingsControlCenter } from "@/components/settings/settings-control-center";

export default function SettingsPage() {
  return (
    <>
      <PageHeader
        dense
        title="Workspace & integrations"
        description="Control center for workspace profile, platform connections, sync jobs, notifications, and security — credentials are never stored in the browser."
      />
      <PageBody dense>
        <SettingsControlCenter />
      </PageBody>
    </>
  );
}
