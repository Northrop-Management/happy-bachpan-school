import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { school } from "@/data/school";

export function pageMetadata(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: siteConfig.url ? { canonical: path } : undefined,
    openGraph: {
      title,
      description,
      type: "website",
      locale: siteConfig.locale,
      siteName: siteConfig.name,
      url: path,
    },
    twitter: {
      card: "summary",
      title,
      description,
    },
  };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Preschool",
    name: school.name,
    alternateName: school.shortName,
    description: siteConfig.description,
    slogan: school.tagline,
    url: siteConfig.url,
    telephone: school.phoneTel,
    address: {
      "@type": "PostalAddress",
      streetAddress: school.address.street,
      addressLocality: school.address.city,
      addressRegion: school.address.region,
      postalCode: school.address.postalCode,
      addressCountry: "IN",
    },
    areaServed: "Palam, New Delhi",
  };
}
