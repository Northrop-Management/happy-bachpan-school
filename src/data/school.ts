import type { SchoolInfo } from "@/types/school";

const addressLine =
  "RZJ-101/A, Raj Nagar, Opposite Pillar No. 33, near Palam Metro Station Gate No. 2, New Delhi – 110045";

export const school: SchoolInfo = {
  name: "Happy Bachpan School",
  shortName: "Happy Bachpan",
  tagline: "Play. Learn. Grow.",
  phoneDisplay: "9999331064",
  phoneTel: "+919999331064",
  address: {
    line: addressLine,
    street:
      "RZJ-101/A, Raj Nagar, Opposite Pillar No. 33, near Palam Metro Station Gate No. 2",
    locality: "Raj Nagar, Palam",
    city: "New Delhi",
    region: "Delhi",
    postalCode: "110045",
    country: "India",
  },
  mapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `Happy Bachpan School ${addressLine}`,
  )}`,
};
