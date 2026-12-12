import { aboutContent } from "@/data/home/about";
import { AboutMainImage } from "@/components/home/about/AboutMainImage";
import { AboutFloatingImage } from "@/components/home/about/AboutFloatingImage";
import { AboutDecorations } from "@/components/home/about/AboutDecorations";
import { AboutPaperPlane } from "@/components/home/about/AboutPaperPlane";

export function AboutCollage() {
  return (
    <div
      className="relative mx-auto h-[clamp(270px,calc(100vw-55px),435px)] w-full max-w-[520px] sm:h-[390px] tablet:h-[430px] lg:h-[560px] lg:max-w-[590px]"
      aria-label="Happy Bachpan school children"
    >
      <AboutPaperPlane />
      <AboutDecorations />
      <AboutMainImage image={aboutContent.images[0]} />
      <AboutFloatingImage
        image={aboutContent.images[1]}
        position="left"
        animation={{ x: 0, y: 30, scale: 0.9, rotate: -14 }}
        finalRotate={-8}
      />
      <AboutFloatingImage
        image={aboutContent.images[2]}
        position="right"
        animation={{ x: 0, y: 30, scale: 0.9, rotate: 12 }}
        finalRotate={5}
      />
    </div>
  );
}
