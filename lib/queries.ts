import { supabase } from "./supabase";
import type { Product } from "@/data/products";
import { defaultSettings, type SiteSettings } from "@/data/site";

export async function getFeaturedProducts(): Promise<Product[]> {
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("featured", true)
    .order("created_at", { ascending: true });

  if (error) {
    console.error("Could not load products:", error.message);
    return [];
  }
  return data as Product[];
}

export async function getAllProducts(filters?: {
  category?: string;
  note?: string;
}): Promise<Product[]> {
  let query = supabase
    .from("products")
    .select("*")
    .order("created_at", { ascending: true });

  if (
    filters?.category &&
    ["Men", "Women", "Unisex"].includes(filters.category)
  ) {
    query = query.eq("category", filters.category);
  }

  if (filters?.note) {
    const cleanNote = filters.note.replace(/[^a-zA-Z ]/g, "");
    if (cleanNote) query = query.ilike("notes", `%${cleanNote}%`);
  }

  const { data, error } = await query;

  if (error) {
    console.error("Could not load products:", error.message);
    return [];
  }
  return data as Product[];
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("slug", slug)
    .maybeSingle();

  if (error) {
    console.error("Could not load product:", error.message);
    return null;
  }
  return (data as Product) ?? null;
}

export async function getSettings(): Promise<SiteSettings> {
  const { data, error } = await supabase
    .from("site_settings")
    .select("whatsapp_number, instagram_handle")
    .eq("id", 1)
    .maybeSingle();

  if (error || !data) return defaultSettings;
  return data as SiteSettings;
}