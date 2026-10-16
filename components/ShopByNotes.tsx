"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const notes = [
  { name: "Oud", mood: "Deep. Warm. Refined.", glow: "from-amber-900/40" },
  { name: "Musk", mood: "Soft. Clean. Close to skin.", glow: "from-stone-500/30" },
  { name: "Floral", mood: "Fresh. Graceful. Alive.", glow: "from-rose-900/40" },
  { name: "Woody", mood: "Grounded. Calm. Confident.", glow: "from-emerald-900/30" },
  { name: "Amber", mood: "Rich. Golden. Unforgettable.", glow: "from-yellow-800/40" },
  { name: "Spicy", mood: "Bold. Warm. Magnetic.", glow: "from-red-900/40" },
];

export default function ShopByNotes() {
  return (
    <section className="bg-charcoal px-6 py-28">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="text-center"
        >
          <p className="text-xs uppercase tracking-[0.5em] text-gold">
            Find Your Scent
          </p>
          <h2 className="mt-4 font-display text-4xl font-light md:text-5xl">
            Shop by Notes
          </h2>
          <div className="mx-auto mt-6 h-px w-20 bg-gold/60" />
        </motion.div>

        <div className="mt-16 grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6">
          {notes.map((note, i) => (
            <motion.div
              key={note.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
            >
              <Link
                href={`/shop?note=${note.name.toLowerCase()}`}
                className="group relative flex h-56 flex-col items-center justify-center overflow-hidden border border-gold/15 bg-ink p-6 text-center transition duration-500 hover:border-gold/60 md:h-72"
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-t ${note.glow} to-transparent opacity-40 transition duration-700 group-hover:opacity-100`}
                />
                <h3 className="relative font-display text-3xl tracking-[0.2em] transition duration-500 group-hover:text-gold md:text-4xl">
                  {note.name.toUpperCase()}
                </h3>
                <p className="relative mt-3 text-xs tracking-wider text-ivory/60 md:text-sm">
                  {note.mood}
                </p>
                <span className="relative mt-6 translate-y-2 text-[10px] uppercase tracking-[0.4em] text-gold opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  Explore
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}