import Image from "next/image";
import type { Facility } from "@/types/home";
import { cn } from "@/lib/utils";

type FacilityPhoto = {
  src: string;
  alt: string;
  tone: "blush" | "mint";
};

const cardTones = [
  { surface: "bg-blush/30", icon: "bg-blush/70", accent: "#F3B9C9" },
  { surface: "bg-butter/45", icon: "bg-butter", accent: "#FBE58A" },
  { surface: "bg-mint/45", icon: "bg-mint", accent: "#BDE5D0" },
  { surface: "bg-sky/45", icon: "bg-sky", accent: "#BFD8F2" },
  { surface: "bg-lilac/35", icon: "bg-lilac", accent: "#D8C8F5" },
] as const;

export function FacilityCard({
  facility,
  index,
  photo,
}: {
  facility: Facility;
  index: number;
  photo?: FacilityPhoto;
}) {
  const tone = cardTones[index % cardTones.length];

  return (
    <>
      {photo ? (
        <div
          className="pointer-events-none absolute -top-[220px] left-1/2 z-0 hidden h-[230px] w-[210px] -translate-x-1/2 lg:block"
          aria-hidden
        >
          <div
            className={cn(
              "absolute top-20 left-1/2 size-[176px] -translate-x-1/2 rounded-full",
            )}
          />
          {photo.src ? (
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="210px"
              className="relative z-10 object-contain object-bottom"
            />
          ) : null}
          <svg
            className={cn(
              "absolute top-2 h-10 w-10",
              photo.tone === "blush" ? "left-0 text-sun" : "right-0 text-primary",
            )}
            viewBox="0 0 40 40"
            fill="none"
          >
            <path d="M8 27L17 23M15 12L19 19M29 8L27 17" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
          </svg>
        </div>
      ) : null}
      <article
        id={facility.id}
        className={cn(
          "group relative z-10 flex h-full min-h-[250px] flex-col items-center overflow-hidden rounded-[1.75rem] border border-white/90 px-6 pt-5 pb-8 text-center shadow-[0_12px_30px_rgba(16,45,80,0.07)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_36px_rgba(16,45,80,0.11)]",
          tone.surface,
        )}
      >
        <div
          className={cn(
            "relative mb-3 flex size-[92px] shrink-0 items-center justify-center rounded-[50%_50%_44%_56%] transition-transform duration-300 group-hover:scale-105",
            tone.icon,
          )}
          aria-hidden
        >
          <span
            className={cn(
              "relative size-[68px] overflow-hidden rounded-[42%_58%_52%_48%] bg-white/75 ring-1 ring-white/90",
              !facility.iconImage && "border border-dashed border-navy/10",
            )}
          >
            {facility.iconImage ? (
              <Image
                src={facility.iconImage}
                alt=""
                fill
                sizes="68px"
                className="object-contain p-1"
              />
            ) : null}
          </span>
          {!facility.iconImage ? (
            <>
              <span className="absolute top-2 right-1 h-3 w-1.5 rotate-45 rounded-full bg-sun" />
              <span className="absolute top-5 right-0 h-2.5 w-1.5 rotate-[65deg] rounded-full bg-sun" />
            </>
          ) : null}
        </div>
        <h3 className="relative z-10 max-w-[280px] font-heading text-xl leading-tight font-semibold text-navy sm:text-[1.35rem]">
          {facility.title}
        </h3>
        <p className="relative z-10 mt-2 max-w-[300px] text-sm leading-6 text-body sm:text-[15px]">
          {facility.description}
        </p>
        <svg className="pointer-events-none absolute right-0 bottom-0 h-12 w-28" viewBox="0 0 112 48" fill="none" aria-hidden>
          <path d="M0 48C34 44 59 32 79 15C91 5 102 2 112 0V48H0Z" fill={tone.accent} fillOpacity=".7" />
        </svg>
      </article>
    </>
  );
}
