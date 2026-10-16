"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase-browser";
import type { Product } from "@/data/products";

function slugify(text: string) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

const inputClass =
  "w-full border border-gold/20 bg-ink px-4 py-3 text-sm text-ivory outline-none focus:border-gold";
const labelClass =
  "mb-2 block text-xs uppercase tracking-[0.25em] text-ivory/60";

export default function ProductForm({ product }: { product?: Product }) {
  const router = useRouter();

  const [name, setName] = useState(product?.name ?? "");
  const [category, setCategory] = useState<Product["category"]>(
    product?.category ?? "Unisex"
  );
  const [notes, setNotes] = useState(product?.notes ?? "");
  const [description, setDescription] = useState(product?.description ?? "");
  const [size, setSize] = useState(product?.size ?? "50ml");
  const [price, setPrice] = useState(product ? String(product.price) : "");
  const [featured, setFeatured] = useState(product?.featured ?? false);
  const [inStock, setInStock] = useState(product?.in_stock ?? true);
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(
    product?.image_url ?? null
  );
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const chosen = e.target.files?.[0];
    if (!chosen) return;
    if (!chosen.type.startsWith("image/")) {
      setError("Please choose an image file.");
      return;
    }
    if (chosen.size > 3 * 1024 * 1024) {
      setError("This image is too large. Please use one under 3 MB.");
      return;
    }
    setError("");
    setFile(chosen);
    setPreview(URL.createObjectURL(chosen));
  }

  async function handleSave() {
    setError("");
    const priceNumber = Number(price);

    if (!name.trim()) {
      setError("Please enter a name.");
      return;
    }
    if (!price || Number.isNaN(priceNumber) || priceNumber < 0) {
      setError("Please enter a valid price.");
      return;
    }

    setSaving(true);
    const supabase = createClient();
    let imageUrl = product?.image_url ?? null;

    if (file) {
      const ext = file.name.split(".").pop() || "jpg";
      const path = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
      const { error: uploadError } = await supabase.storage
        .from("product-images")
        .upload(path, file);

      if (uploadError) {
        setError("Photo upload failed: " + uploadError.message);
        setSaving(false);
        return;
      }
      imageUrl = supabase.storage.from("product-images").getPublicUrl(path)
        .data.publicUrl;
    }

    const values = {
      name: name.trim(),
      category,
      notes: notes.trim() || null,
      description: description.trim() || null,
      size: size.trim() || null,
      price: Math.round(priceNumber),
      image_url: imageUrl,
      featured,
      in_stock: inStock,
    };

    const result = product
      ? await supabase.from("products").update(values).eq("id", product.id)
      : await supabase.from("products").insert({
          ...values,
          slug: slugify(name) || `product-${Date.now()}`,
        });

    if (result.error) {
      setError(
        result.error.code === "23505"
          ? "A perfume with this name already exists. Please use a slightly different name."
          : "Could not save: " + result.error.message
      );
      setSaving(false);
      return;
    }

    router.push("/admin/products");
    router.refresh();
  }

  return (
    <div className="mt-8 max-w-2xl space-y-6">
      <div>
        <label className={labelClass}>Name</label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. Royal Oud"
          className={inputClass}
        />
      </div>

      <div className="grid gap-6 sm:grid-cols-3">
        <div>
          <label className={labelClass}>Category</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as Product["category"])}
            className={inputClass}
          >
            <option>Men</option>
            <option>Women</option>
            <option>Unisex</option>
          </select>
        </div>
        <div>
          <label className={labelClass}>Size</label>
          <input
            value={size}
            onChange={(e) => setSize(e.target.value)}
            placeholder="50ml"
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass}>Price (Rs.)</label>
          <input
            type="number"
            min="0"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="6500"
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label className={labelClass}>Scent notes</label>
        <input
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Oud • Amber • Saffron"
          className={inputClass}
        />
      </div>

      <div>
        <label className={labelClass}>Description</label>
        <textarea
          rows={4}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="A short description of this fragrance"
          className={inputClass}
        />
      </div>

      <div>
        <label className={labelClass}>Photo</label>
        {preview && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={preview}
            alt="Preview"
            className="mb-4 h-48 w-auto border border-gold/20 bg-charcoal object-contain p-2"
          />
        )}
        <input
          type="file"
          accept="image/*"
          onChange={handleFile}
          className="block w-full text-sm text-ivory/70 file:mr-4 file:border file:border-gold/40 file:bg-transparent file:px-4 file:py-2 file:text-xs file:uppercase file:tracking-[0.2em] file:text-ivory hover:file:border-gold"
        />
        <p className="mt-2 text-xs text-ivory/40">
          JPG or PNG, under 3 MB. A square image with a clean background works
          best.
        </p>
      </div>

      <div className="flex flex-wrap gap-8">
        <label className="flex items-center gap-3 text-sm text-ivory/80">
          <input
            type="checkbox"
            checked={featured}
            onChange={(e) => setFeatured(e.target.checked)}
            className="h-4 w-4 accent-[#c9a961]"
          />
          Show on homepage (Featured)
        </label>
        <label className="flex items-center gap-3 text-sm text-ivory/80">
          <input
            type="checkbox"
            checked={inStock}
            onChange={(e) => setInStock(e.target.checked)}
            className="h-4 w-4 accent-[#c9a961]"
          />
          In stock
        </label>
      </div>

      {error && <p className="text-sm text-red-300">{error}</p>}

      <div className="flex items-center gap-4 pt-2">
        <button
          onClick={handleSave}
          disabled={saving}
          className="bg-gold px-10 py-3 text-xs uppercase tracking-[0.3em] text-ink transition hover:bg-ivory disabled:opacity-50"
        >
          {saving ? "Saving..." : product ? "Save Changes" : "Add Perfume"}
        </button>
        <Link
          href="/admin/products"
          className="text-xs uppercase tracking-[0.25em] text-ivory/60 hover:text-gold"
        >
          Cancel
        </Link>
      </div>
    </div>
  );
}