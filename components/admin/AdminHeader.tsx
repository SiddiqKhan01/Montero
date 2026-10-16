import Link from "next/link";
import LogoutButton from "./LogoutButton";

export default function AdminHeader() {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gold/20 pb-6">
      <div>
        <h1 className="font-display text-3xl tracking-[0.3em]">MONTERO</h1>
        <p className="mt-1 text-xs uppercase tracking-[0.4em] text-gold">
          Admin Panel
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-6">
        <Link
          href="/admin"
          className="text-xs uppercase tracking-[0.25em] text-ivory/70 hover:text-gold"
        >
          Dashboard
        </Link>
        <Link
          href="/admin/products"
          className="text-xs uppercase tracking-[0.25em] text-ivory/70 hover:text-gold"
        >
          Products
        </Link>
        <Link
          href="/admin/settings"
          className="text-xs uppercase tracking-[0.25em] text-ivory/70 hover:text-gold"
        >
          Settings
        </Link>
        <LogoutButton />
      </div>
    </div>
  );
}