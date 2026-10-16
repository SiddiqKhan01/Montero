import { getSettings } from "@/lib/queries";
import { whatsappLink, instagramLink } from "@/data/site";

export const dynamic = "force-dynamic";

export default async function ContactPage() {
  const settings = await getSettings();

  return (
    <main className="min-h-screen px-6 pb-28 pt-36">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-xs uppercase tracking-[0.5em] text-gold">
          Get in touch
        </p>
        <h1 className="mt-4 font-display text-4xl font-light md:text-6xl">
          Contact Us
        </h1>
        <div className="mx-auto mt-6 h-px w-20 bg-gold/60" />
        <p className="mx-auto mt-8 max-w-md leading-relaxed text-ivory/70">
          Questions about a fragrance, or ready to order? Message us and we
          will reply personally.
        </p>

        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          <a
            href={whatsappLink(settings.whatsapp_number, "Hello Montero!")}
            target="_blank"
            rel="noopener noreferrer"
            className="border border-gold/20 bg-charcoal p-10 transition hover:border-gold"
          >
            <p className="text-xs uppercase tracking-[0.3em] text-gold">
              WhatsApp
            </p>
            <p className="mt-4 font-display text-2xl">
              +{settings.whatsapp_number}
            </p>
            <p className="mt-3 text-xs text-ivory/50">Tap to chat</p>
          </a>

          <a
            href={instagramLink(settings.instagram_handle)}
            target="_blank"
            rel="noopener noreferrer"
            className="border border-gold/20 bg-charcoal p-10 transition hover:border-gold"
          >
            <p className="text-xs uppercase tracking-[0.3em] text-gold">
              Instagram
            </p>
            <p className="mt-4 font-display text-2xl">
              @{settings.instagram_handle}
            </p>
            <p className="mt-3 text-xs text-ivory/50">Tap to visit</p>
          </a>
        </div>
      </div>
    </main>
  );
}