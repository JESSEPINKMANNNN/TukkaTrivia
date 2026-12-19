"use client";

import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/config";

export function WhatsAppFloat() {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return null;

  const url = buildWhatsAppUrl(
    "Salam TukkaTrivia! I have a question about trivia nights in Lahore."
  );

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Message TukkaTrivia on WhatsApp"
      className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full border-2 border-ink bg-[#25D366] px-4 py-3 text-sm font-bold text-ink brutal-shadow-sm hover-lift"
    >
      <MessageCircle className="h-5 w-5 fill-ink/10" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
