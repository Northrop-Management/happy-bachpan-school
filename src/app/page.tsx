import type { Metadata } from "next";
import { seo } from "@/data/seo";
import { pageMetadata } from "@/lib/seo";
import { HeroSection } from "@/components/home/hero/HeroSection";
import { SchoolHighlights } from "@/components/home/highlights/SchoolHighlights";
import { AboutSection } from "@/components/home/about/AboutSection";
import { ProgramsSection } from "@/components/home/programs/ProgramsSection";
import { LearningPhilosophy } from "@/components/home/philosophy/LearningPhilosophy";
import { WhyChooseUs } from "@/components/home/why-choose-us/WhyChooseUs";
import { FacilitiesSection } from "@/components/home/facilities/FacilitiesSection";
import { ServicesSection } from "@/components/home/services/ServicesSection";
import { GallerySection } from "@/components/home/gallery/GallerySection";
import { EventsSection } from "@/components/home/events/EventsSection";
import { TestimonialsSection } from "@/components/home/testimonials/TestimonialsSection";
import { AdmissionProcess } from "@/components/home/admission/AdmissionProcess";
import { FAQSection } from "@/components/home/faq/FAQSection";
import { CTASection } from "@/components/home/cta/CTASection";
import { StructuredData } from "@/components/seo/StructuredData";
import { faqs } from "@/data/home/faqs";
import { faqJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageMetadata(seo.home.title, seo.home.description, "/"),
  title: { absolute: seo.home.title },
};

export default function HomePage() {
  return (
    <>
      <StructuredData data={faqJsonLd(faqs)} />
      <HeroSection />
      <SchoolHighlights />
      <AboutSection />
      <ProgramsSection />
      <LearningPhilosophy />
      <WhyChooseUs />
      <FacilitiesSection />
      <ServicesSection />
      <GallerySection />
      <EventsSection />
      <TestimonialsSection />
      <AdmissionProcess />
      <FAQSection />
      <CTASection />
    </>
  );
}
