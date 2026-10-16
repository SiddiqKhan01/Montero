import BrandStory from "@/components/BrandStory";
import ContactCTA from "@/components/ContactCTA";
import { getSettings } from "@/lib/queries";

export const dynamic = "force-dynamic";

export default async function AboutPage() {
  const settings = await getSettings();

  return (
    <main className="pt-24">
      <BrandStory />
      <ContactCTA
        whatsapp={settings.whatsapp_number}
        instagram={settings.instagram_handle}
      />
    </main>
  );
}