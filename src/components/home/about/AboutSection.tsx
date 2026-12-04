import { sectionSpacing } from "@/lib/utils";
import { Container } from "@/components/shared/Container";
import { AboutContent } from "@/components/home/about/AboutContent";
import { AboutCollage } from "@/components/home/about/AboutImageCollage";

export function AboutSection() {
  return (
    <section id="about" className={`${sectionSpacing} relative overflow-hidden bg-cream`} aria-labelledby="about-heading">
      <Container className="grid items-center gap-10 tablet:grid-cols-2 tablet:gap-6 lg:grid-cols-[48%_52%] lg:gap-10 xl:gap-16">
        <AboutCollage />
        <AboutContent />
      </Container>
      <svg
        className="pointer-events-none absolute right-0 bottom-[-4px] z-10 h-[95px] w-[160px] sm:h-[112px] sm:w-[190px] lg:h-[128px] lg:w-[220px]"
        viewBox="0 0 220 128"
        fill="none"
        aria-hidden
      >
        <path d="M10 128V108C10 54 54 10 108 10C162 10 206 54 206 108V128" stroke="#F3B9C9" strokeWidth="20" strokeLinecap="round" />
        <path d="M32 128V108C32 66 66 32 108 32C150 32 184 66 184 108V128" stroke="#FBE58A" strokeWidth="20" strokeLinecap="round" />
        <path d="M54 128V108C54 78 78 54 108 54C138 54 162 78 162 108V128" stroke="#BDE5D0" strokeWidth="20" strokeLinecap="round" />
        <path d="M76 128V108C76 90 90 76 108 76C126 76 140 90 140 108V128" stroke="#BFD8F2" strokeWidth="20" strokeLinecap="round" />
        <circle cx="10" cy="108" r="10" fill="#F3B9C9" />
        <circle cx="206" cy="108" r="10" fill="#F3B9C9" />
      </svg>
    </section>
  );
}
