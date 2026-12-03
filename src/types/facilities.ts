export interface FacilityImage {
  src: string | null;
  alt: string;
}

export type FacilityIconName =
  | "air-vent"
  | "cctv"
  | "book-open"
  | "trees"
  | "shield-check";

export type FacilitiesHeroFeatureIconName = "book-open" | "heart" | "shield-check";

export interface FacilitiesHeroFeature {
  label: string;
  icon: FacilitiesHeroFeatureIconName;
}

export type FacilityTheme = "green" | "yellow";

export interface FacilitiesHeroContent {
  badge: string;
  heading: string;
  highlightedHeading: string;
  description: string;
  image: FacilityImage;
  features: FacilitiesHeroFeature[];
}

export interface LearningSpacesContent {
  badge: string;
  heading: string;
  highlightedHeading: string;
  descriptions: string[];
  image: FacilityImage;
}

export interface FacilityData {
  id: string;
  category: string;
  title: string;
  icon: FacilityIconName;
  description: string;
  highlights: string[];
  image: FacilityImage;
  theme: FacilityTheme;
}

export interface FacilitiesContent {
  badge: string;
  heading: string;
  highlightedHeading: string;
  description: string;
  items: FacilityData[];
}

export interface FacilitiesSeo {
  title: string;
  description: string;
  canonicalPath: string;
  openGraph: {
    title: string;
    description: string;
  };
}
