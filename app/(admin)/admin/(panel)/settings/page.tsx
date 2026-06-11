import { SettingsForm } from "@/components/admin/SettingsForm";
import { getAdminSiteSettings } from "@/lib/admin/actions";
import { getSiteSettings } from "@/lib/data/site";

export default async function AdminSettingsPage() {
  const settings = (await getAdminSiteSettings()) ?? (await getSiteSettings());

  return (
    <div>
      <h1 className="text-2xl font-semibold text-foreground">Site settings</h1>
      <p className="mt-2 text-muted">Update homepage content, contact info, and profile.</p>
      <div className="mt-8 rounded-xl border border-border bg-white p-6">
        <SettingsForm settings={settings} />
      </div>
    </div>
  );
}
