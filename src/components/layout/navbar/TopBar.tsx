import { MapPin, Phone } from "lucide-react";
import { school } from "@/data/school";
import { Container } from "@/components/shared/Container";

export function TopBar() {
  return (
    <div className="bg-primary text-white">
      <Container className="flex h-10 items-center justify-between gap-3 text-sm">
        <p className="flex min-w-0 items-center gap-2">
          <MapPin className="size-4 shrink-0" aria-hidden />
          <span className="truncate sm:hidden">{school.address.locality}</span>
          <span className="hidden truncate sm:inline">{school.address.line}</span>
        </p>
        <a href={`tel:${school.phoneTel}`} className="inline-flex shrink-0 items-center gap-2 font-semibold">
          <Phone className="size-4" aria-hidden />
          {school.phoneDisplay}
        </a>
      </Container>
    </div>
  );
}
