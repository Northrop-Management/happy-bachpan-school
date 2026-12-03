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

export type ProgramCurriculumIcon =
  | "hand"
  | "message-circle"
  | "footprints"
  | "users"
  | "heart"
  | "sprout"
  | "shapes"
  | "blocks"
  | "book-open"
  | "calculator"
  | "pencil"
  | "puzzle"
  | "heart-handshake"
  | "brain"
  | "globe"
  | "graduation-cap"
  | "messages-square"
  | "lightbulb";

export interface ProgramFAQItem {
  id: string;
  question: string;
  answer: string;
  link?: { label: string; href: string };
}

export interface ProgramFAQData {
  heading: string;
  description: string;
  items: ProgramFAQItem[];
}

export interface ProgramRelatedBlog {
  id: string;
  title: string;
  image: string | null;
  imageAlt: string;
  description: string;
  href: string | null;
}

export interface ProgramRelatedBlogsData {
  heading: string;
  description: string;
  items: ProgramRelatedBlog[];
}

export interface ProgramData {
  slug: string;
  name: string;
  ageGroup: string;
  duration: string;
  breadcrumbs: Array<{ label: string; href: string | null }>;
  hero: {
    heading: string;
    tagline: string;
    description: string;
    image: string;
    imageAlt: string;
    leftDecoration?: boolean;
  };
  overview: {
    heading: string;
    paragraphs: string[];
    image: string;
    imageAlt: string;
    background?: "cream" | "white";
    imagePosition?: "left" | "right";
  };
  curriculum: {
    heading: string;
    description: string;
    areas: Array<{
      id: string;
      title: string;
      icon: ProgramCurriculumIcon;
      description: string;
    }>;
    sessionsHeading: string;
    sessions: string[];
    approvalNote: string;
  };
  faqs: ProgramFAQData;
  relatedBlogs: ProgramRelatedBlogsData;
  seo: {
    title: string;
    description: string;
  };
}
