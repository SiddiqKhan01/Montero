"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase-browser";
import type { SiteSettings } from "@/data/site";

// 0300 1234567 or +92 300 1234567 -> 923001234567
function cleanNumber(raw: string) {
  let digits = raw.replace(/\D/g, "");
  if (digits.startsWith("00")) digits = digits.slice(2);
  if (digits.startsWith("0")) digits = "92" + digits.slice(1);
  return digits;
}

// @name or https://instagram.com/name -> name
function cleanHandle(raw: string) {
  return raw
    .trim()
    .replace(/^https?:\/\/(www\.)?instagram\.com\//i, "")
    .replace(/^@/, "")
    .split(/[/?]/)[0];
}

const inputClass =
  "w-full border border-gold/20 bg-ink px-4 py-3 text-sm text-ivory outline-none focus:border-gold";
const labelClass =
  "mb-2 block text-xs uppercase tracking-[0.25em] text-ivory/60";

export default function SettingsForm({ settings }: { settings: SiteSettings }) {
  const [whatsapp, setWhatsapp] = useState(settings.whatsapp_number);
  const [instagram, setInstagram] = useState(settings.instagram_handle);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);

  async function handleSave() {
    setError("");
    setSaved(false);

    const number = cleanNumber(whatsapp);
    const handle = cleanHandle(instagram);

    if (number.length < 11 || number.length > 15) {
      setError(
        "Please enter a valid WhatsApp number, for example 0300 1234567."
      );
      return;
    }
    if (!/^[A-Za-z0-9._]{1,30}$/.test(handle)) {
      setError("Please enter a valid Instagram username.");
      return;
    }

    setSaving(true);
    const supabase = createClient();
    const { data, error } = await supabase
      .from("site_settings")
      .update({ whatsapp_number: number, instagram_handle: handle })
      .eq("id", 1)
      .select();

    setSaving(false);

    if (error) {
      setError("Could not save: " + error.message);
      return;
    }
    if (!data || data.length === 0) {
      setError("Could not save. Please log out, log in again, and retry.");
      return;
    }

    setWhatsapp(number);
    setInstagram(handle);
    setSaved(true);
  }

  return (
    <div className="mt-8 max-w-xl space-y-6">
      <div>
        <label className={labelClass}>WhatsApp number</label>
        <input
          value={whatsapp}
          onChange={(e) => setWhatsapp(e.target.value)}
          placeholder="0300 1234567"
          className={inputClass}
        />
        <p className="mt-2 text-xs text-ivory/40">
          Type it normally, like 0300 1234567. It is converted automatically.
        </p>
      </div>

      <div>
        <label className={labelClass}>Instagram username</label>
        <input
          value={instagram}
          onChange={(e) => setInstagram(e.target.value)}
          placeholder="montero.official"
          className={inputClass}
        />
        <p className="mt-2 text-xs text-ivory/40">
          Just the username. You can also paste the full profile link.
        </p>
      </div>

      {error && <p className="text-sm text-red-300">{error}</p>}
      {saved && (
        <p className="text-sm text-gold">
          Saved. The website is updated.
        </p>
      )}

      <button
        onClick={handleSave}
        disabled={saving}
        className="bg-gold px-10 py-3 text-xs uppercase tracking-[0.3em] text-ink transition hover:bg-ivory disabled:opacity-50"
      >
        {saving ? "Saving..." : "Save Settings"}
      </button>
    </div>
  );
}