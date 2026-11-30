import type { SurfaceTone } from "@/types/home";

export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export const surfaceTone: Record<SurfaceTone, string> = {
  butter: "bg-butter",
  mint: "bg-mint",
  sky: "bg-sky",
  lilac: "bg-lilac",
  blush: "bg-blush",
  sun: "bg-sun",
};

export const sectionSpacing = "scroll-mt-28 py-12 md:py-20 lg:py-24";
