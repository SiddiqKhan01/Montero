import Link from "next/link";
import { whatsappLink, instagramLink } from "@/data/site";

export default function Footer({
  whatsapp,
  instagram,
}: {
  whatsapp: string;
  instagram: string;
}) {
  return (
    <footer className="border-t border-gold/20 bg-charcoal px-6 py-16">
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-3">
        <div>
          <h3 className="font-display text-2xl tracking-[0.35em]">MONTERO</h3>
          <p className="mt-2 text-xs tracking-[0.3em] text-gold">
            BY SUFI FRAGRANCES
          </p>
          <p className="mt-6 max-w-xs text-sm leading-relaxed text-ivory/60">
            Fragrances crafted to be remembered.
          </p>
        </div>

        <div>
          <h4 className="text-xs uppercase tracking-[0.3em] text-gold">
            Explore
          </h4>
          <ul className="mt-6 space-y-3 text-sm text-ivory/70">
            <li><Link href="/shop" className="hover:text-gold">Shop</Link></li>
            <li><Link href="/about" className="hover:text-gold">Our Story</Link></li>
            <li><Link href="/contact" className="hover:text-gold">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs uppercase tracking-[0.3em] text-gold">
            Get in touch
          </h4>
          <ul className="mt-6 space-y-3 text-sm text-ivory/70">
            <li>
              <a
                href={whatsappLink(whatsapp, "Hello Montero!")}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gold"
              >
                WhatsApp us
              </a>
            </li>
            <li>
              <a
                href={instagramLink(instagram)}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gold"
              >
                @{instagram}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <p className="mt-16 text-center text-xs tracking-widest text-ivory/40">
        © {new Date().getFullYear()} Montero by Sufi Fragrances. All rights
        reserved.
      </p>
    </footer>
  );
}