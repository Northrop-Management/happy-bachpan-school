import { Phone } from "lucide-react";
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
        className="inline-flex size-14 cursor-pointer items-center justify-center rounded-full bg-sun text-navy shadow-card transition-transform hover:scale-105"
      >
        <Phone className="size-7" aria-hidden />
      </a>
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noreferrer"
        aria-label={`Chat with ${school.name} on WhatsApp`}
        title="WhatsApp"
        className="inline-flex size-14 cursor-pointer items-center justify-center rounded-full bg-[#25d366] text-navy shadow-card transition-transform hover:scale-105"
      >
        <svg viewBox="0 0 24 24" fill="none" className="size-8" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path
            d="M20 11.6a8 8 0 0 1-11.8 7L4 20l1.4-4.1A8 8 0 1 1 20 11.6Z"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M9 8.5c.3-.6.6-.6.9-.6h.4c.2 0 .4.1.5.4l.7 1.7c.1.2.1.4-.1.6l-.6.7c-.2.2-.2.4-.1.6.4.7 1.1 1.4 1.8 1.8.2.1.4.1.6-.1l.7-.6c.2-.2.4-.2.6-.1l1.7.7c.3.1.4.3.4.5v.4c0 .3 0 .6-.6.9-.5.3-1.3.4-2.2.1-1-.3-2.1-.9-3.1-1.9s-1.6-2.1-1.9-3.1c-.3-.9-.2-1.7.1-2.2Z"
            fill="currentColor"
            stroke="none"
          />
        </svg>
      </a>
    </div>
  );
}
