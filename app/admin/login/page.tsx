import Link from "next/link";
import { createClient } from "@/lib/supabase-server";
import AdminHeader from "@/components/admin/AdminHeader";

export default async function AdminDashboard() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { count } = await supabase
    .from("products")
    .select("*", { count: "exact", head: true });

  return (
    <main className="min-h-screen bg-ink px-6 py-10">
      <div className="mx-auto max-w-5xl">
        <AdminHeader />

        <p className="mt-10 text-ivory/70">
          Logged in as <span className="text-gold">{user?.email}</span>
        </p>

        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          <div className="border border-gold/20 bg-charcoal p-8">
            <p className="text-xs uppercase tracking-[0.3em] text-ivory/50">
              Total Products
            </p>
            <p className="mt-3 font-display text-5xl text-gold">{count ?? 0}</p>
          </div>

          <Link
            href="/admin/products"
            className="border border-gold/20 bg-charcoal p-8 transition hover:border-gold"
          >
            <p className="text-xs uppercase tracking-[0.3em] text-ivory/50">
              Product Manager
            </p>
            <p className="mt-3 text-sm text-gold">
              Add, edit or remove perfumes →
            </p>
          </Link>
        </div>
      </div>
    </main>
  );
}