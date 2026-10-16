"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase-browser";
import type { Product } from "@/data/products";

export default function ProductTable({ products }: { products: Product[] }) {
  const router = useRouter();
  const [busyId, setBusyId] = useState<string | null>(null);
  const [error, setError] = useState("");

  async function toggle(product: Product, field: "featured" | "in_stock") {
    setBusyId(product.id);
    setError("");
    const supabase = createClient();
    const { error } = await supabase
      .from("products")
      .update({ [field]: !product[field] })
      .eq("id", product.id);
    if (error) setError(error.message);
    setBusyId(null);
    router.refresh();
  }

  async function remove(product: Product) {
    if (!window.confirm(`Delete "${product.name}"? This cannot be undone.`)) {
      return;
    }
    setBusyId(product.id);
    setError("");
    const supabase = createClient();

    const { error } = await supabase
      .from("products")
      .delete()
      .eq("id", product.id);

    if (error) {
      setError(error.message);
      setBusyId(null);
      return;
    }

    // Also remove the stored photo, if there is one
    const path = product.image_url?.split("/product-images/")[1];
    if (path) {
      await supabase.storage.from("product-images").remove([path]);
    }

    setBusyId(null);
    router.refresh();
  }

  const pill = (on: boolean) =>
    `px-3 py-1 text-[10px] uppercase tracking-[0.2em] border transition ${
      on
        ? "border-gold bg-gold/10 text-gold"
        : "border-ivory/20 text-ivory/40 hover:border-ivory/50"
    }`;

  if (products.length === 0) {
    return (
      <p className="mt-10 text-ivory/60">
        No products yet. Click &quot;Add New Perfume&quot; to create the first
        one.
      </p>
    );
  }

  return (
    <div className="mt-8">
      {error && <p className="mb-4 text-sm text-red-300">{error}</p>}

      <div className="overflow-x-auto border border-gold/20">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="bg-charcoal text-xs uppercase tracking-[0.2em] text-ivory/50">
            <tr>
              <th className="p-4">Photo</th>
              <th className="p-4">Name</th>
              <th className="p-4">Category</th>
              <th className="p-4">Price</th>
              <th className="p-4">Featured</th>
              <th className="p-4">In stock</th>
              <th className="p-4"></th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr
                key={product.id}
                className={`border-t border-gold/10 ${
                  busyId === product.id ? "opacity-50" : ""
                }`}
              >
                <td className="p-4">
                  {product.image_url ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={product.image_url}
                      alt={product.name}
                      className="h-14 w-14 border border-gold/20 bg-charcoal object-contain"
                    />
                  ) : (
                    <div className="flex h-14 w-14 items-center justify-center border border-gold/20 bg-charcoal text-[9px] text-ivory/30">
                      NO PHOTO
                    </div>
                  )}
                </td>
                <td className="p-4 font-display text-lg">{product.name}</td>
                <td className="p-4 text-ivory/70">{product.category}</td>
                <td className="p-4 text-ivory/70">
                  Rs. {product.price.toLocaleString("en-PK")}
                </td>
                <td className="p-4">
                  <button
                    onClick={() => toggle(product, "featured")}
                    className={pill(product.featured)}
                  >
                    {product.featured ? "Yes" : "No"}
                  </button>
                </td>
                <td className="p-4">
                  <button
                    onClick={() => toggle(product, "in_stock")}
                    className={pill(product.in_stock)}
                  >
                    {product.in_stock ? "Yes" : "No"}
                  </button>
                </td>
                <td className="p-4">
                  <div className="flex items-center justify-end gap-5">
                    <Link
                      href={`/admin/products/${product.id}`}
                      className="text-xs uppercase tracking-[0.2em] text-gold hover:text-ivory"
                    >
                      Edit
                    </Link>
                    <button
                      onClick={() => remove(product)}
                      className="text-xs uppercase tracking-[0.2em] text-red-300/80 hover:text-red-300"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}