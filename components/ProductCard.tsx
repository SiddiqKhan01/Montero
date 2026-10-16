"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { Product } from "@/data/products";

function Bottle() {
  return (
    <svg
      viewBox="0 0 100 160"
      className="h-44 w-auto drop-shadow-[0_0_25px_rgba(201,169,97,0.25)] transition duration-500 group-hover:scale-105"
    >
      <defs>
        <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#c9a961" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#3a2f18" stopOpacity="0.9" />
        </linearGradient>
      </defs>
      <rect x="40" y="6" width="20" height="18" rx="2" fill="#c9a961" />
      <rect x="44" y="24" width="12" height="10" fill="#8a7440" />
      <rect
        x="14"
        y="34"
        width="72"
        height="116"
        rx="10"
        fill="url(#glass)"
        stroke="#c9a961"
        strokeOpacity="0.6"
      />
      <rect
        x="28"
        y="70"
        width="44"
        height="40"
        fill="none"
        stroke="#f5efe6"
        strokeOpacity="0.5"
      />
      <text
        x="50"
        y="94"
        textAnchor="middle"
        fontSize="7"
        fill="#f5efe6"
        letterSpacing="2"
      >
        MONTERO
      </text>
    </svg>
  );
}

export default function ProductCard({
  product,
  index,
}: {
  product: Product;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, delay: index * 0.12 }}
    >
      <article className="group border border-gold/15 bg-charcoal p-6 text-center transition duration-500 hover:-translate-y-2 hover:border-gold/50">
        <p className="text-[10px] uppercase tracking-[0.4em] text-gold">
          {product.category}
        </p>

  <div className="my-8 flex h-44 items-center justify-center">
  {product.image_url ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={product.image_url}
      alt={product.name}
      className="h-44 w-auto object-contain transition duration-500 group-hover:scale-105"
    />
  ) : (
    <Bottle />
  )}
</div>

        <h3 className="font-display text-2xl">{product.name}</h3>
        <p className="mt-2 text-xs tracking-wider text-ivory/50">
          {product.notes}
        </p>
   <p className="mt-4 text-sm text-ivory/80">
  {product.size ? `${product.size} · ` : ""}Rs.{" "}
  {product.price.toLocaleString("en-PK")}
</p>
{!product.in_stock && (
  <p className="mt-2 text-[10px] uppercase tracking-[0.3em] text-red-300/80">
    Out of stock
  </p>
)}

        <Link
         href={`/shop/${product.slug}`}
          className="mt-6 inline-block border-b border-gold/50 pb-1 text-xs uppercase tracking-[0.3em] text-gold transition hover:border-gold hover:text-ivory"
        >
          View Details
        </Link>
      </article>
    </motion.div>
  );
}