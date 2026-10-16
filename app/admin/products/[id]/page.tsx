import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase-server";
import AdminHeader from "@/components/admin/AdminHeader";
import ProductForm from "@/components/admin/ProductForm";
import type { Product } from "@/data/products";

export default async function EditProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();

  const { data } = await supabase
    .from("products")
    .select("*")
    .eq("id", id)
    .single();

  if (!data) notFound();

  return (
    <main className="min-h-screen bg-ink px-6 py-10">
      <div className="mx-auto max-w-5xl">
        <AdminHeader />
        <h2 className="mt-10 font-display text-3xl">Edit Perfume</h2>
        <ProductForm product={data as Product} />
      </div>
    </main>
  );
}