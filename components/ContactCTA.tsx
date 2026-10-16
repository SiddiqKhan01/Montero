"use client";

import { motion } from "framer-motion";
import { whatsappLink, instagramLink } from "@/data/site";

export default function ContactCTA({
  whatsapp,
  instagram,
}: {
  whatsapp: string;
  instagram: string;
}) {
  return (
    <section className="relative overflow-hidden bg-charcoal px-6 py-28">
      <motion.div
        aria-hidden
        animate={{ scale: [1, 1.2, 1], opacity: [0.08, 0.18, 0.08] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold blur-[130px]"
      />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9 }}
        className="relative z-10 mx-auto max-w-2xl text-center"
      >
        <p className="text-xs uppercase tracking-[0.5em] text-gold">
          Order Directly
        </p>
        <h2 className="mt-4 font-display text-4xl font-light md:text-5xl">
          Ready to find <span className="italic text-gold">your scent?</span>
        </h2>
        <p className="mx-auto mt-6 max-w-md leading-relaxed text-ivory/70">
          Message us on WhatsApp to place an order, ask about a fragrance, or
          get a recommendation. We reply personally.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href={whatsappLink(whatsapp, "Hello Montero, I'd like to place an order.")}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gold px-10 py-4 text-xs uppercase tracking-[0.3em] text-ink transition hover:bg-ivory"
          >
            Order on WhatsApp
          </a>
          <a
            href={instagramLink(instagram)}
            target="_blank"
            rel="noopener noreferrer"
            className="border border-gold/60 px-10 py-4 text-xs uppercase tracking-[0.3em] text-ivory transition hover:border-gold hover:text-gold"
          >
            Follow on Instagram
          </a>
        </div>
      </motion.div>
    </section>
  );
}