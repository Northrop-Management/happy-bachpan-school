import { Mail, MapPin, Phone } from "lucide-react";
import { school } from "@/data/school";
import { footerContent } from "@/data/footer";

export function FooterContact() {
  return (
    <div>
      <h2 className="font-heading text-lg font-semibold text-white">{footerContent.columns.contact}</h2>
      <ul className="mt-4 space-y-3 text-sm text-white/80">
        <li>
          <a href={`tel:${school.phoneTel}`} className="inline-flex items-start gap-2 hover:text-sun">
            <Phone className="mt-0.5 size-4 shrink-0" aria-hidden />
            {school.phoneDisplay}
          </a>
        </li>
        <li>
          <a href={`mailto:${school.email}`} className="inline-flex items-start gap-2 break-all hover:text-sun">
            <Mail className="mt-0.5 size-4 shrink-0" aria-hidden />
            {school.email}
          </a>
        </li>
        <li>
          <a href={school.mapsUrl} className="inline-flex items-start gap-2 hover:text-sun" target="_blank" rel="noreferrer">
            <MapPin className="mt-0.5 size-4 shrink-0" aria-hidden />
            <span>{school.address.line}</span>
          </a>
        </li>
      </ul>
    </div>
  );
}
