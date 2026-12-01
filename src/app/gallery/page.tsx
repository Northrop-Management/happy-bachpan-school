import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { galleryCategories, galleryContent, galleryItems } from "@/data/home/gallery";
import { seo } from "@/data/seo";
import { pageMetadata } from "@/lib/seo";
import { sectionSpacing } from "@/lib/utils";
import { Container } from "@/components/shared/Container";
import { GalleryBrowser } from "@/components/gallery/GalleryBrowser";

export const metadata: Metadata = pageMetadata(seo.gallery.title, seo.gallery.description, "/gallery");

export default function GalleryPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-mint py-14 sm:py-16 md:py-20" aria-labelledby="gallery-page-title">
        <Image
          src="/images/programs/joyful-preschool-circle-time.png"
          alt=""
          fill
          preload
          sizes="100vw"
          className="z-0 object-cover object-[72%_center] sm:object-center"
        />
        <div aria-hidden="true" className="absolute inset-0 z-[1] bg-mint/85 sm:bg-mint/75" />
        <div aria-hidden="true" className="pointer-events-none absolute -right-14 -top-16 z-[2] size-56 rounded-full bg-butter/80 sm:size-72" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-24 -left-12 z-[2] size-48 rounded-full border-[24px] border-white/60 sm:size-64" />
        <Container className="relative z-10">
          <nav aria-label="Breadcrumb" className="mb-8 flex justify-center">
            <ol className="flex items-center gap-2 text-sm font-semibold text-body">
              <li>
                <Link href="/" className="rounded-sm hover:text-primary focus-visible:text-primary">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="size-4" />
              </li>
              <li aria-current="page" className="text-navy">
                Gallery
              </li>
            </ol>
          </nav>
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-extrabold tracking-[0.16em] text-primary uppercase">{galleryContent.badge}</p>
            <h1 id="gallery-page-title" className="mt-3 font-heading text-4xl leading-tight font-semibold text-navy sm:text-5xl md:text-6xl">
              {galleryContent.title}
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-body sm:text-lg sm:leading-8">
              Browse the classroom, play, celebration and school-space imagery available on this website.
            </p>
          </div>
        </Container>
      </section>

      <section className={`bg-white ${sectionSpacing}`} aria-labelledby="gallery-intro-title">
        <Container>
          <header className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-bold tracking-[0.12em] text-primary uppercase">Shared with care</p>
            <h2 id="gallery-intro-title" className="mt-2 font-heading text-3xl font-semibold text-navy sm:text-4xl">
              Real moments, thoughtfully shared
            </h2>
            <p className="mt-4 text-base leading-7 text-body sm:text-lg sm:leading-8">
              The current images include representative website visuals, not verified records of Happy Bachpan events. Each is labeled “Illustrative visual” so it is not mistaken for a school photograph.
            </p>
          </header>

          <div className="mt-8">
            <GalleryBrowser categories={galleryCategories} photos={galleryItems} />
          </div>
        </Container>
      </section>
    </>
  );
}
