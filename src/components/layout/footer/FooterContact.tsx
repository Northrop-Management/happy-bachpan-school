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
        <li>
          <a
            href="https://www.instagram.com/reel/DfueNtSh7EN/?cnvx=MTNsZmk0NmU3MGVvbw=="
            target="_blank"
            rel="noreferrer"
            aria-label="Open Happy Bachpan School on Instagram"
            className="ml-4 inline-flex size-9 cursor-pointer items-center justify-center rounded-full text-white transition-colors hover:bg-white/10 hover:text-sun"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="size-5"
              stroke="currentColor"
              strokeWidth="1.8"
              aria-hidden="true"
            >
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="0.75" fill="currentColor" stroke="none" />
            </svg>
          </a>
        </li>
      </ul>
    </div>
  );
}
