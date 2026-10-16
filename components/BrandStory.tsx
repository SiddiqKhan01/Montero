"use client";

import { motion } from "framer-motion";

const values = [
  {
    title: "Crafted with Care",
    text: "Every fragrance is blended with attention to the smallest detail.",
  },
  {
    title: "Long Lasting",
    text: "Rich, concentrated scents that stay with you from morning to night.",
  },
  {
    title: "Made to Be Remembered",
    text: "A signature that people notice long after you leave the room.",
  },
];

export default function BrandStory() {
  return (
    <section className="px-6 py-28">
      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-16 md:grid-cols-2">
          {/* Visual side */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1 }}
            className="relative mx-auto aspect-[4/5] w-full max-w-md"
          >
            <div className="absolute inset-0 translate-x-4 translate-y-4 border border-gold/40" />
            <div className="relative flex h-full items-center justify-center overflow-hidden border border-gold/20 bg-charcoal">
              <motion.div
                aria-hidden
                animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                className="absolute h-72 w-72 rounded-full bg-gold blur-[100px]"
              />
              <span className="relative font-display text-[9rem] font-light leading-none text-gold/90">
                M
              </span>
            </div>
          </motion.div>

          {/* Text side */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1 }}
          >
            <p className="text-xs uppercase tracking-[0.5em] text-gold">
              Our Story
            </p>
            <h2 className="mt-4 font-display text-4xl font-light leading-tight md:text-5xl">
              More than a fragrance.{" "}
              <span className="italic text-gold">A signature.</span>
            </h2>
            <div className="mt-6 h-px w-20 bg-gold/60" />
            <p className="mt-8 leading-relaxed text-ivory/70">
              Montero by Sufi Fragrances was born from a simple belief: the
              right scent can change how you feel and how the world remembers
              you.
            </p>
            <p className="mt-4 leading-relaxed text-ivory/70">
              We blend fine ingredients with care and patience, creating
              perfumes that feel personal, elegant, and timeless.
            </p>
          </motion.div>
        </div>

        {/* Values */}
        <div className="mt-24 grid gap-10 border-t border-gold/15 pt-16 md:grid-cols-3">
          {values.map((value, i) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.15 }}
              className="text-center"
            >
              <span className="text-gold">✦</span>
              <h3 className="mt-4 font-display text-2xl">{value.title}</h3>
              <p className="mx-auto mt-3 max-w-xs text-sm leading-relaxed text-ivory/60">
                {value.text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}