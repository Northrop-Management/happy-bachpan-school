import Image from "next/image";
import { heroContent } from "@/data/home/hero";

export function HeroVisual() {
  return (
    <div className="absolute inset-0">
      <div className="absolute inset-0 bg-cream tablet:hidden">
        <Image
          src="/images/home/hero-mobile-preschool-playtime.webp"
          alt={heroContent.imageAlt}
          fill
          preload
          fetchPriority="high"
          sizes="100vw"
          className="object-cover object-[center_4%] min-[626px]:object-[center_20%]"
        />
      </div>
      <div className="absolute inset-0 hidden tablet:block">
        <Image
          src={heroContent.image}
          alt={heroContent.imageAlt}
          fill
          preload
          fetchPriority="high"
          sizes="100vw"
          className="object-cover object-[78%_center] lg:object-center"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#fffdf5_0%,rgba(255,253,245,0.92)_62%,rgba(255,253,245,0.2)_100%)] lg:bg-[linear-gradient(90deg,rgba(255,253,245,0.88)_0%,rgba(255,253,245,0.55)_34%,rgba(255,253,245,0)_54%)]" />
      </div>
    </div>
  );
}
