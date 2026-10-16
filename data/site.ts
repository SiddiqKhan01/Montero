export type SiteSettings = {
  whatsapp_number: string;
  instagram_handle: string;
};

// Used only if the database cannot be reached
export const defaultSettings: SiteSettings = {
  whatsapp_number: "923000000000",
  instagram_handle: "montero.official",
};

export function whatsappLink(number: string, message: string) {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function instagramLink(handle: string) {
  return `https://instagram.com/${handle}`;
}