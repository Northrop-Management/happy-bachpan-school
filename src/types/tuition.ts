export interface TuitionImage {
  src: string | null;
  alt: string;
}

export interface TuitionHeroContent {
  badge: string;
  heading: string;
  highlightedHeading: string;
  description: string;
  image: TuitionImage;
}

export type TuitionHighlightIcon = "book-open" | "user-round" | "pencil" | "brain";

export interface TuitionLearningHighlight {
  id: string;
  icon: TuitionHighlightIcon;
  title: string;
  description: string;
}

export interface TuitionAboutContent {
  badge: string;
  heading: string;
  highlightedHeading: string;
  descriptions: string[];
  note: string;
  image: TuitionImage;
  highlights: TuitionLearningHighlight[];
}

export type TuitionProgramTheme = "green" | "yellow";
export type TuitionEnquiryType = "Academic Tuition" | "Abacus" | "Vedic Maths";

export interface TuitionProgram {
  id: string;
  category: string;
  title: string;
  description: string;
  features: string[];
  image: TuitionImage;
  theme: TuitionProgramTheme;
  buttonLabel: string;
  enquiryType: TuitionEnquiryType;
}

export interface TuitionProgramsContent {
  badge: string;
  heading: string;
  highlightedHeading: string;
  description: string;
  enquiryProgram: string;
  items: TuitionProgram[];
}

export interface TuitionSeo {
  title: string;
  description: string;
  canonicalPath: string;
}
