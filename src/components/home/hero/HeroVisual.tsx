import Image from "next/image";
import { heroContent } from "@/data/home/hero";

export function HeroVisual() {
  return (
    <div className="absolute inset-0">
      <Image
        src={heroContent.image}
        alt={heroContent.imageAlt}
        fill
        priority
        sizes="100vw"
        className="object-cover object-[78%_center] lg:object-center"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,#fffdf5_0%,rgba(255,253,245,0.92)_62%,rgba(255,253,245,0.2)_100%)] lg:bg-[linear-gradient(90deg,rgba(255,253,245,0.88)_0%,rgba(255,253,245,0.55)_34%,rgba(255,253,245,0)_54%)]" />
    </div>
  );
}
