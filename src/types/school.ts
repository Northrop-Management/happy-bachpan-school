export type IconName =
  | "shield"
  | "users"
  | "puzzle"
  | "sprout"
  | "air"
  | "cctv"
  | "smart"
  | "activities"
  | "hygiene"
  | "phone"
  | "map"
  | "clock"
  | "utensils"
  | "book"
  | "calculator"
  | "baby";

export interface NavLink {
  label: string;
  href: string;
  description?: string;
}

export interface NavItem extends NavLink {
  children?: NavLink[];
}

export interface SchoolAddress {
  line: string;
  street: string;
  locality: string;
  city: string;
  region: string;
  postalCode: string;
  country: string;
}

export interface SchoolInfo {
  name: string;
  shortName: string;
  tagline: string;
  phoneDisplay: string;
  phoneTel: string;
  email?: string;
  hours?: string;
  address: SchoolAddress;
  mapsUrl: string;
}
