import Link from "next/link";
import { createClient } from "@/lib/supabase-server";
import AdminHeader from "@/components/admin/AdminHeader";
import ProductTable from "@/components/admin/ProductTable";
import type { Product } from "@/data/products";

export default async function ProductsPage() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("products")
    .select("*")
    .order("created_at", { ascending: false });

  const products = (data ?? []) as Product[];

  return (
    <main className="min-h-screen bg-ink px-6 py-10">
      <div className="mx-auto max-w-5xl">
        <AdminHeader />

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
          <h2 className="font-display text-3xl">Products</h2>
          <Link
            href="/admin/products/new"
            className="bg-gold px-8 py-3 text-xs uppercase tracking-[0.3em] text-ink transition hover:bg-ivory"
          >
            Add New Perfume
          </Link>
        </div>

        <ProductTable products={products} />
      </div>
    </main>
  );
}