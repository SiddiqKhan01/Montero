"use client";

import { usePathname } from "next/navigation";
import Header from "./Header";
import Footer from "./Footer";
import WhatsAppButton from "./WhatsAppButton";
import type { SiteSettings } from "@/data/site";

export default function SiteChrome({
  children,
  settings,
}: {
  children: React.ReactNode;
  settings: SiteSettings;
}) {
  const pathname = usePathname();

  if (pathname.startsWith("/admin")) {
    return <>{children}</>;
  }

  return (
    <>
      <Header />
      {children}
      <Footer
        whatsapp={settings.whatsapp_number}
        instagram={settings.instagram_handle}
      />
      <WhatsAppButton number={settings.whatsapp_number} />
    </>
  );
}