import type { Metadata } from "next";
import { galleryContent } from "@/data/home/gallery";
import { seo } from "@/data/seo";
import { pageMetadata } from "@/lib/seo";
import { sectionSpacing } from "@/lib/utils";
import { PageHeader } from "@/components/layout/PageHeader";
import { Container } from "@/components/shared/Container";
import { GalleryGrid } from "@/components/home/gallery/GalleryGrid";

export const metadata: Metadata = pageMetadata(seo.gallery.title, seo.gallery.description, "/gallery");

export default function GalleryPage() {
  return (
    <>
      <PageHeader eyebrow={galleryContent.badge} title={galleryContent.title} description={galleryContent.description} />
      <section className={sectionSpacing}>
        <Container>
          <GalleryGrid detailed />
        </Container>
      </section>
    </>
  );
}
