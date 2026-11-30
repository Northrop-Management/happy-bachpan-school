import { MessageCircle, Phone } from "lucide-react";
import { school } from "@/data/school";

export function FloatingActions() {
  return (
    <div className="fixed right-4 bottom-4 z-30 flex flex-col gap-2">
      <a
        href={`tel:${school.phoneTel}`}
        className="inline-flex min-h-12 items-center gap-2 rounded-full bg-primary px-4 text-sm font-semibold text-white shadow-card"
      >
        <Phone className="size-4" aria-hidden />
        Call
      </a>
      <a
        href="/contact"
        className="inline-flex min-h-12 items-center gap-2 rounded-full bg-sun px-4 text-sm font-semibold text-navy shadow-card"
      >
        <MessageCircle className="size-4" aria-hidden />
        Enquire
      </a>
    </div>
  );
}
