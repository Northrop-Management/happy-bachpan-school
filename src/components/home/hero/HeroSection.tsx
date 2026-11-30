import { Container } from "@/components/shared/Container";
import { HeroContent } from "@/components/home/hero/HeroContent";
import { HeroVisual } from "@/components/home/hero/HeroVisual";

export function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden bg-cream max-lg:min-h-[36rem] lg:aspect-[1024/468]" aria-labelledby="hero-title">
      <HeroVisual />
      <Container className="relative z-10 flex items-center py-10 max-lg:min-h-[36rem] lg:absolute lg:inset-0 lg:py-8">
        <div className="max-w-lg">
          <HeroContent />
        </div>
      </Container>
    </section>
  );
}
