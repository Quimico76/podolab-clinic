import { MessageCircle } from "lucide-react";
import { getWhatsAppLink, DEFAULT_MESSAGE } from "../data/content";

export default function WhatsAppButton() {
  return (
    <a
      href={getWhatsAppLink(DEFAULT_MESSAGE)}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-float fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 bg-[#25D366] hover:bg-[#20bd5a] text-white rounded-full shadow-lg hover:shadow-xl transition-all"
      aria-label="Agendar por WhatsApp"
    >
      <MessageCircle className="w-7 h-7" fill="currentColor" />
    </a>
  );
}
