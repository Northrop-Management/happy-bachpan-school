import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Program } from "@/types/program";
import { PhotoSlot } from "@/components/shared/PhotoSlot";
import { surfaceTone } from "@/lib/utils";

export function ProgramCard({ program }: { program: Program }) {
  return (
    <article className={`flex h-full flex-col rounded-[1.5rem] p-3 shadow-soft ring-1 ring-white motion-safe:transition motion-safe:hover:-translate-y-1 ${surfaceTone[program.tone]}`}>
      <div className="overflow-hidden rounded-[1.15rem] bg-white/70">
        <PhotoSlot src={program.image} alt={program.imageAlt} className="aspect-[4/3] w-full" sizes="(min-width: 1280px) 220px, 50vw" />
      </div>
      <div className="flex flex-1 flex-col px-2 pt-3 pb-2 text-center">
        <h3 className="font-heading text-lg font-semibold text-navy">{program.name}</h3>
        <p className="text-sm font-semibold text-body">{program.ageLabel}</p>
        <p className="mt-2 hidden text-sm leading-6 text-body sm:block">{program.summary}</p>
        <Link href={`/programs/${program.slug}`} className="mt-auto inline-flex min-h-11 items-center justify-center gap-1 pt-3 text-sm font-semibold text-primary">
          Learn More
          <ArrowRight className="size-4" aria-hidden />
        </Link>
      </div>
    </article>
  );
}
