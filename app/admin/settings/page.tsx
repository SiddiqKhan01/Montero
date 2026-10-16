import AdminHeader from "@/components/admin/AdminHeader";
import SettingsForm from "@/components/admin/SettingsForm";
import { getSettings } from "@/lib/queries";

export const dynamic = "force-dynamic";

export default async function SettingsPage() {
  const settings = await getSettings();

  return (
    <main className="min-h-screen bg-ink px-6 py-10">
      <div className="mx-auto max-w-5xl">
        <AdminHeader />
        <h2 className="mt-10 font-display text-3xl">Site Settings</h2>
        <SettingsForm settings={settings} />
      </div>
    </main>
  );
}