import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { getAllProducts } from "@/lib/queries";

export const dynamic = "force-dynamic";

const categories = ["All", "Men", "Women", "Unisex"];

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; note?: string }>;
}) {
  const { category, note } = await searchParams;
  const products = await getAllProducts({ category, note });
  const active = category && categories.includes(category) ? category : "All";

  return (
    <main className="min-h-screen px-6 pb-28 pt-36">
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <p className="text-xs uppercase tracking-[0.5em] text-gold">
            The Collection
          </p>
          <h1 className="mt-4 font-display text-4xl font-light md:text-6xl">
            Shop All Perfumes
          </h1>
          <div className="mx-auto mt-6 h-px w-20 bg-gold/60" />
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-3">
          {categories.map((c) => (
            <Link
              key={c}
              href={c === "All" ? "/shop" : `/shop?category=${c}`}
              className={`border px-6 py-2 text-xs uppercase tracking-[0.25em] transition ${
                active === c
                  ? "border-gold bg-gold/10 text-gold"
                  : "border-ivory/20 text-ivory/60 hover:border-gold hover:text-gold"
              }`}
            >
              {c}
            </Link>
          ))}
        </div>

        {note && (
          <p className="mt-6 text-center text-sm text-ivory/60">
            Showing scents with{" "}
            <span className="capitalize text-gold">{note}</span> notes.{" "}
            <Link href="/shop" className="underline hover:text-gold">
              Clear
            </Link>
          </p>
        )}

        {products.length === 0 ? (
          <p className="mt-20 text-center text-ivory/60">
            No perfumes found here yet.{" "}
            <Link href="/shop" className="text-gold underline">
              See all perfumes
            </Link>
          </p>
        ) : (
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}