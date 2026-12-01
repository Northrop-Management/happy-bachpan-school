import type { IconName } from "@/types/school";

export type SurfaceTone = "butter" | "mint" | "sky" | "lilac" | "blush" | "sun";

export type SceneId =
  | "rings"
  | "blocks"
  | "book"
  | "paint"
  | "abacus"
  | "classroom"
  | "festival"
  | "celebration"
  | "teachers"
  | "play"
  | "care";

export interface ActionLink {
  label: string;
  href: string;
}

export interface Highlight {
  id: string;
  title: string;
  icon: IconName;
}

export interface AboutImage {
  src: string;
  alt: string;
  shape: "rounded" | "blob" | "arch";
  className?: string;
  aspect: string;
}

export interface AboutContent {
  badge: string;
  title: string;
  titleLead: string;
  titleEmphasis: string;
  summary: string;
  points: string[];
  paragraphs: string[];
  images: AboutImage[];
  cta: ActionLink;
}

export interface PhilosophyStage {
  id: string;
  kicker: string;
  title: string;
  text: string;
  tone: SurfaceTone;
}

export interface Reason {
  id: string;
  title: string;
  text: string;
}

export interface Facility {
  id: string;
  title: string;
  description: string;
  icon: IconName;
  iconImage?: string;
}

export interface ServiceOffering {
  id: string;
  title: string;
  summary: string;
  points: string[];
  cta: ActionLink;
  tone: SurfaceTone;
  scene: SceneId;
  icon: IconName;
  image: string;
  imageAlt: string;
}

export type GalleryCategoryId = "classroom" | "celebrations" | "school-life" | "school-spaces";

export interface GalleryCategory {
  id: GalleryCategoryId;
  label: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  category: GalleryCategoryId;
  status: "illustration" | "approved";
  tone: SurfaceTone;
  scene: SceneId;
  image: string;
  imageAlt: string;
  width: number;
  height: number;
  featured?: boolean;
}

export interface SchoolEvent {
  id: string;
  title: string;
  description: string;
  date: string | null;
  href: string;
  scene: SceneId;
  tone: SurfaceTone;
  image: string;
  imageAlt: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  relation: string;
}

export interface AdmissionStep {
  id: string;
  title: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}
