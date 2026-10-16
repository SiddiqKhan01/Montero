import Hero from "@/components/Hero";
import FeaturedPerfumes from "@/components/FeaturedPerfumes";
import ShopByNotes from "@/components/ShopByNotes";
import BrandStory from "@/components/BrandStory";
import ContactCTA from "@/components/ContactCTA";
import { getFeaturedProducts, getSettings } from "@/lib/queries";

export const dynamic = "force-dynamic";

export default async function Home() {
  const [products, settings] = await Promise.all([
    getFeaturedProducts(),
    getSettings(),
  ]);

  return (
    <main>
      <Hero />
      <FeaturedPerfumes products={products} />
      <ShopByNotes />
      <BrandStory />
      <ContactCTA
        whatsapp={settings.whatsapp_number}
        instagram={settings.instagram_handle}
      />
    </main>
  );
}