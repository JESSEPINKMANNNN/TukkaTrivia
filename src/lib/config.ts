export const SITE_CONFIG = {
  name: "TukkaTrivia",
  tagline: "Lahore's Home for Live Cafe Trivia",
  description:
    "Discover live trivia nights at cafes across Lahore. Bring your friends, make your luckiest guesses, and win bragging rights — or book TukkaTrivia for your cafe or private event.",
  city: "Lahore, Pakistan",
  timezone: "Asia/Karachi",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "923000000000",
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@tukkatrivia.pk",
  instagramUrl: process.env.NEXT_PUBLIC_INSTAGRAM_URL || "https://instagram.com/tukkatrivia",
  tiktokUrl: process.env.NEXT_PUBLIC_TIKTOK_URL || "https://tiktok.com/@tukkatrivia",
  holdPendingSpots: (process.env.HOLD_PENDING_SPOTS ?? "true") !== "false",
  isSupabaseConfigured: Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  ),
};

export function buildWhatsAppUrl(message: string): string {
  const cleanPhone = SITE_CONFIG.whatsappNumber.replace(/[^\d]/g, "");
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}
