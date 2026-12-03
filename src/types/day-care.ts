export interface DayCareImage {
  src: string | null;
  alt: string;
}

export interface DayCareHeroContent {
  badge: string;
  heading: string;
  description: string;
  image: DayCareImage;
}

export interface DayCareFeature {
  id: string;
  title: string;
}

export interface DayCareAboutContent {
  badge: string;
  heading: string;
  description: string;
  image: DayCareImage;
  features: DayCareFeature[];
}

export type DayCareCareIcon = "calendar-days" | "clock";
export type DayCareCareTheme = "green" | "yellow";
export type DayCareEnquiryType = "monthly-care" | "hourly-care";

export interface DayCareCareOption {
  id: DayCareEnquiryType;
  title: string;
  icon: DayCareCareIcon;
  theme: DayCareCareTheme;
  description: string;
  buttonLabel: string;
  enquiryType: DayCareEnquiryType;
}

export interface DayCareOptionsContent {
  heading: string;
  enquiryProgram: string;
  items: DayCareCareOption[];
}

export interface DayCareSeo {
  title: string;
  description: string;
}

export interface DayCareRoutineActivity {
  id: string;
  step: number;
  title: string;
  description: string;
  image: DayCareImage;
  theme: DayCareCareTheme;
}

export interface DayCareRoutineContent {
  badge: string;
  heading: string;
  highlightedHeading: string;
  description: string;
  note: string;
  activities: DayCareRoutineActivity[];
}
