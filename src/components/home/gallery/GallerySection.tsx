import { galleryContent } from "@/data/home/gallery";
import { sectionSpacing } from "@/lib/utils";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Button } from "@/components/ui/Button";
import { GalleryGrid } from "@/components/home/gallery/GalleryGrid";

export function GallerySection() {
  return (
    <section id="gallery" className={`bg-white ${sectionSpacing}`} aria-labelledby="gallery-heading">
      <Container>
        <SectionHeading
          id="gallery-heading"
          align="center"
          eyebrow={galleryContent.badge}
          title={galleryContent.title}
          description={galleryContent.description}
        />
        <div className="mt-8">
          <GalleryGrid />
        </div>
        <div className="mt-8 text-center">
          <Button href={galleryContent.cta.href} variant="secondary" showArrow>
            {galleryContent.cta.label}
          </Button>
        </div>
      </Container>
    </section>
  );
}
