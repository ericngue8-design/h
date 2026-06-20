import { MessageCircle } from "lucide-react";

const WHATSAPP_NUMBER = "33612345678";
const DEFAULT_MESSAGE = "Bonjour HMS, je souhaite un renseignement.";

export function WhatsAppFab() {
  const href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(DEFAULT_MESSAGE)}`;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Nous contacter sur WhatsApp"
      className="fixed bottom-5 right-5 z-50 group flex items-center gap-2"
    >
      <span className="hidden md:inline-block bg-navy text-navy-foreground text-xs px-3 py-2 rounded-full shadow-elegant opacity-0 group-hover:opacity-100 transition">
        Discutons sur WhatsApp
      </span>
      <span className="relative grid place-items-center size-14 rounded-full bg-[#25D366] text-white shadow-elegant hover:scale-105 active:scale-95 transition-transform">
        <MessageCircle className="size-7 relative" fill="currentColor" strokeWidth={0} />
      </span>
    </a>
  );
}
