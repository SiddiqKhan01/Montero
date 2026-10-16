"use client";

import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase-browser";

export default function LogoutButton() {
  const router = useRouter();

  async function handleLogout() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <button
      onClick={handleLogout}
      className="border border-gold/40 px-5 py-2 text-xs uppercase tracking-[0.25em] text-ivory transition hover:border-gold hover:text-gold"
    >
      Log out
    </button>
  );
}