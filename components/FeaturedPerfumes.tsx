"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { Product } from "@/data/products";
import ProductCard from "./ProductCard";

export default function FeaturedPerfumes({ products }: { products: Product[] }) {
  return (
    <section className="px-6 py-28">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="text-center"
        >
          <p className="text-xs uppercase tracking-[0.5em] text-gold">
            The Collection
          </p>
          <h2 className="mt-4 font-display text-4xl font-light md:text-5xl">
            Signature Scents
          </h2>
          <div className="mx-auto mt-6 h-px w-20 bg-gold/60" />
        </motion.div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>

        <div className="mt-14 text-center">
          <Link
            href="/shop"
            className="border border-gold/60 px-10 py-4 text-xs uppercase tracking-[0.3em] text-ivory transition hover:border-gold hover:text-gold"
          >
            View All Perfumes
          </Link>
        </div>
      </div>
    </section>
  );
}