import Image from "next/image";
import { aboutPageHero } from "@/data/about/hero";

export function AboutHero() {
  return (
    <section
      className="relative isolate flex min-h-[calc(100svh-3.75rem)] items-center justify-center overflow-hidden bg-cream px-4 py-12 sm:px-6 md:min-h-[calc(100svh-6.5rem)] lg:min-h-[calc(100svh-7rem)] lg:px-8"
      aria-labelledby="about-page-heading"
    >
      <picture className="absolute inset-0 -z-20 block">
        <source media="(max-width: 767px)" srcSet={aboutPageHero.mobileBackgroundImage} type="image/webp" />
        <Image
          src={aboutPageHero.backgroundImage}
          alt={aboutPageHero.backgroundImageAlt}
          fill
          sizes="100vw"
          loading="eager"
          fetchPriority="high"
          className="object-cover"
        />
      </picture>
      <div className="absolute inset-0 -z-10 bg-cream/10 md:bg-cream/35" aria-hidden />

      <div className="relative mx-auto flex w-full max-w-[1240px] -translate-y-12 flex-col items-center text-center sm:-translate-y-16 md:translate-y-0">
        <div className="relative inline-flex min-h-12 items-center rounded-full border border-primary/70 bg-white/80 px-6 py-2 font-heading text-sm font-semibold tracking-[0.08em] text-deep shadow-sm sm:text-base">
          <span>{aboutPageHero.badge}</span>
          <svg className="absolute -left-7 top-1/2 h-10 w-6 -translate-y-1/2 text-sun sm:-left-9 sm:w-8" viewBox="0 0 32 48" fill="none" aria-hidden>
            <path d="M25 8L16 17M28 24H15M24 40L15 31" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
          </svg>
          <svg className="absolute -right-7 top-1/2 h-10 w-6 -translate-y-1/2 text-sun sm:-right-9 sm:w-8" viewBox="0 0 32 48" fill="none" aria-hidden>
            <path d="M7 8L16 17M4 24H17M8 40L17 31" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
          </svg>
        </div>

        <h1
          id="about-page-heading"
          className="mt-7 max-w-[1160px] font-heading text-[2rem] leading-[1.08] font-bold text-navy sm:text-5xl md:text-6xl lg:text-[4.5rem] xl:text-[5.25rem]"
        >
          <span className="mx-auto block max-w-[17rem] sm:max-w-none">{aboutPageHero.titleLead}</span>
          <span className="relative isolate mt-2 inline-block max-w-full px-2 py-1 text-[1.9rem] leading-[1.05] text-deep sm:px-3 sm:text-5xl">
            <span className="absolute inset-x-0 top-[12%] -z-10 h-[82%] -rotate-1 rounded-[42%_12%_36%_18%] bg-sun" aria-hidden />
            {aboutPageHero.titleEmphasis}
          </span>
        </h1>

        <svg className="mt-3 h-8 w-40 text-primary sm:w-56" viewBox="0 0 220 32" fill="none" aria-hidden>
          <path d="M9 22C59 3 154 4 211 21" stroke="currentColor" strokeWidth="8" strokeLinecap="round" />
        </svg>
      </div>
      <svg
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-14 w-full sm:h-16 md:hidden"
        viewBox="0 0 400 70"
        preserveAspectRatio="none"
        aria-hidden
      >
        <path d="M0 16C73 12 111 33 190 47C266 61 335 43 400 28V70H0Z" fill="#FFD52E" />
        <path d="M0 34C72 30 119 52 190 61C271 70 336 50 400 43V70H0Z" fill="#104C32" />
      </svg>
    </section>
  );
}
