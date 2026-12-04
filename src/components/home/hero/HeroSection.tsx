import { Container } from "@/components/shared/Container";
import { HeroContent } from "@/components/home/hero/HeroContent";
import { HeroVisual } from "@/components/home/hero/HeroVisual";

export function HeroSection() {
  return (
    <section className="relative isolate min-h-[43rem] overflow-hidden bg-cream sm:min-h-[48rem] tablet:min-h-[36rem] lg:aspect-[1024/468] lg:min-h-0" aria-labelledby="hero-title">
      <HeroVisual />
      <Container className="relative z-10 flex min-h-[43rem] justify-center pt-6 text-center sm:min-h-[48rem] sm:pt-10 tablet:min-h-[36rem] tablet:items-center tablet:justify-start tablet:pt-0 tablet:text-left lg:absolute lg:inset-0 lg:min-h-0 lg:py-8">
        <div className="w-full max-w-lg tablet:w-auto">
          <HeroContent />
        </div>
      </Container>
    </section>
  );
}
