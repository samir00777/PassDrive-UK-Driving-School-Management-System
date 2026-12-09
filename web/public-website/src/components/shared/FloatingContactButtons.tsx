import { MessageCircle, Phone } from "lucide-react";

const RAW_PHONE =
  (import.meta.env.VITE_CONTACT_PHONE as string | undefined)?.trim() || "+447700900192";
const TEL_PHONE = RAW_PHONE.replace(/[^\d+]/g, "");
const WHATSAPP_DIGITS = RAW_PHONE.replace(/\D/g, "");

export function FloatingContactButtons() {
  return (
    <div
      aria-label="Quick contact options"
      className="fixed right-4 bottom-4 z-40 flex flex-col gap-2.5 sm:right-6 sm:bottom-6"
    >
      <a
        href={`https://wa.me/${WHATSAPP_DIGITS}?text=${encodeURIComponent(
          "Hello PassDrive UK, I would like to enquire about driving lessons."
        )}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Message PassDrive UK on WhatsApp"
        className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/50 bg-racing-green text-gold shadow-lg transition-transform duration-200 hover:scale-105 hover:bg-racing-green-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:h-13 sm:w-13"
      >
        <MessageCircle className="h-5 w-5" aria-hidden="true" />
      </a>

      <a
        href={`tel:${TEL_PHONE}`}
        aria-label={`Call PassDrive UK on ${RAW_PHONE}`}
        className="flex h-12 w-12 items-center justify-center rounded-full border border-racing-green-dark/20 bg-gold text-racing-green-dark shadow-lg transition-transform duration-200 hover:scale-105 hover:bg-gold-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:h-13 sm:w-13"
      >
        <Phone className="h-5 w-5" aria-hidden="true" />
      </a>
    </div>
  );
}
