import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { SchoolEvent } from "@/types/home";
import { PhotoSlot } from "@/components/shared/PhotoSlot";
import { surfaceTone } from "@/lib/utils";

export function EventCard({ event }: { event: SchoolEvent }) {
  return (
    <article className="overflow-hidden rounded-[1.5rem] bg-white shadow-soft ring-1 ring-mint">
      <div className={surfaceTone[event.tone]}>
        <PhotoSlot src={event.image} alt={event.imageAlt} className="aspect-[16/10] w-full" sizes="(min-width: 44rem) 30vw, 100vw" />
      </div>
      <div className="p-5">
        <h3 className="font-heading text-xl font-semibold text-navy">{event.title}</h3>
        {event.date ? <p className="mt-1 text-sm font-semibold text-primary">{event.date}</p> : null}
        <p className="mt-2 text-sm leading-6 text-body">{event.description}</p>
        <Link href={event.href} className="mt-4 inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-primary">
          Explore Memories
          <ArrowRight className="size-4" aria-hidden />
        </Link>
      </div>
    </article>
  );
}
