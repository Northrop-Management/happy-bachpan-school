import { MessageCircle, Phone } from "lucide-react";
import { school } from "@/data/school";

export function FloatingActions() {
  const whatsappUrl = `https://wa.me/${school.phoneTel.replace(/\D/g, "")}?text=${encodeURIComponent(
    `Hello, I am interested in admission at ${school.name}.`,
  )}`;

  return (
    <div className="fixed right-4 bottom-4 z-30 flex flex-col gap-2">
      <a
        href={`tel:${school.phoneTel}`}
        aria-label={`Call ${school.name}`}
        title="Call"
        className="inline-flex size-14 items-center justify-center rounded-full bg-sun text-navy shadow-card transition-transform hover:scale-105"
      >
        <Phone className="size-5" aria-hidden />
      </a>
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noreferrer"
        aria-label={`Chat with ${school.name} on WhatsApp`}
        title="WhatsApp"
        className="inline-flex size-14 items-center justify-center rounded-full bg-[#25d366] text-navy shadow-card transition-transform hover:scale-105"
      >
        <MessageCircle className="size-5" aria-hidden />
      </a>
    </div>
  );
}
