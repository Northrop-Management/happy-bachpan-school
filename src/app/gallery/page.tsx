import type { Metadata } from "next";
import Image from "next/image";
import { galleryCategories, galleryContent, galleryItems } from "@/data/home/gallery";
import { seo } from "@/data/seo";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { StructuredData } from "@/components/seo/StructuredData";
import { sectionSpacing } from "@/lib/utils";
import { Container } from "@/components/shared/Container";
import { GalleryBrowser } from "@/components/gallery/GalleryBrowser";

export const metadata: Metadata = pageMetadata(seo.gallery.title, seo.gallery.description, "/gallery");
const approvedGalleryItems = galleryItems.filter((item) => item.status === "approved");

export default function GalleryPage() {
  return (
    <>
      <StructuredData
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Gallery", path: "/gallery" },
        ])}
      />
      <section className="relative isolate overflow-hidden bg-primary py-14 sm:py-16 md:py-20" aria-labelledby="gallery-page-title">
        <Image
          src="/images/gallery/hero-rainbow-toy-corner.webp"
          alt="Colorful rainbow toy corner at Happy Bachpan School"
          fill
          preload
          sizes="100vw"
          className="z-0 object-cover object-[72%_center] sm:object-center"
        />
        <div aria-hidden="true" className="pointer-events-none absolute -right-14 -top-16 z-[2] size-56 rounded-full bg-butter/80 sm:size-72" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-24 -left-12 z-[2] size-48 rounded-full border-[24px] border-white/60 sm:size-64" />
        <Container className="relative z-10">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-extrabold tracking-[0.16em] text-white uppercase">{galleryContent.badge}</p>
            <h1 id="gallery-page-title" className="mt-3 font-heading text-4xl leading-tight font-semibold text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.55)] sm:text-5xl md:text-6xl">
              {galleryContent.title}
            </h1>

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
              Browse approved classroom, activity, and celebration photos from Happy Bachpan School.
            </p>
          </header>

          <div className="mt-8">
            <GalleryBrowser categories={galleryCategories} photos={approvedGalleryItems} />
          </div>
        </Container>
      </section>
    </>
  );
}
