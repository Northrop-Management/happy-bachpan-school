import type { SurfaceTone } from "@/types/home";

export type ProgramArt = "rings" | "blocks" | "book" | "paint" | "abacus";

export interface Program {
  slug: string;
  name: string;
  ageLabel: string;
  summary: string;
  description: string;
  highlights: string[];
  tone: SurfaceTone;
  art: ProgramArt;
  image: string;
  imageAlt: string;
}
