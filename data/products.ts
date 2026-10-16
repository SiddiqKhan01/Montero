export type Product = {
  id: string;
  slug: string;
  name: string;
  category: "Men" | "Women" | "Unisex";
  notes: string | null;
  description: string | null;
  size: string | null;
  price: number;
  image_url: string | null;
  featured: boolean;
  in_stock: boolean;
};