import type { Metadata } from "next";
import { siteConfig, absoluteUrl } from "@/config/site";
import { school } from "@/data/school";
import { programs } from "@/data/programs";
import type { ProgramData } from "@/types/program";

export function pageMetadata(
  title: string,
  description: string,
  path: string,
  ogImagePath: string = siteConfig.defaultOgImage,
): Metadata {
  const canonicalUrl = absoluteUrl(path);
  const imageUrl = absoluteUrl(ogImagePath) ?? ogImagePath;

  return {
    title,
    description,
    alternates: canonicalUrl ? { canonical: path } : undefined,
    openGraph: {
      title,
      description,
      type: "website",
      locale: siteConfig.locale,
      siteName: siteConfig.name,
      url: path,
      images: [
        {
          url: imageUrl,
          width: 1600,
          height: 731,
          alt: `${school.name} — ${school.tagline}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
  };
}

export function organizationJsonLd() {
  const origin = siteConfig.url?.replace(/\/$/, "");
  const logoUrl = origin
    ? `${origin}/images/branding/happy-bachpan-logo.webp`
    : "/images/branding/happy-bachpan-logo.webp";
  const heroImageUrl = origin
    ? `${origin}${siteConfig.defaultOgImage}`
    : siteConfig.defaultOgImage;

  return {
    "@context": "https://schema.org",
    "@type": ["Preschool", "ChildCare", "EducationalOrganization"],
    "@id": origin ? `${origin}/#organization` : "#organization",
    name: school.name,
    alternateName: school.shortName,
    description: siteConfig.description,
    slogan: school.tagline,
    url: origin,
    logo: logoUrl,
    image: heroImageUrl,
    telephone: school.phoneTel,
    email: school.email,
    hasMap: school.mapsUrl,
    sameAs: [siteConfig.instagramUrl],
    address: {
      "@type": "PostalAddress",
      streetAddress: school.address.street,
      addressLocality: school.address.city,
      addressRegion: school.address.region,
      postalCode: school.address.postalCode,
      addressCountry: "IN",
    },
    areaServed: [
      { "@type": "Place", name: "Raj Nagar, Palam, New Delhi" },
      { "@type": "Place", name: "Palam Colony, New Delhi" },
      { "@type": "Place", name: "Dwarka, New Delhi" },
    ],
    knowsAbout: [
      "Early Childhood Education",
      "Toddlers Program",
      "Play Group",
      "Pre-Nursery",
      "Nursery",
      "Kindergarten",
      "Day Care",
      "Abacus Classes",
      "Vedic Maths",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Programs & Care Services",
      itemListElement: [
        ...programs.map((program) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "EducationalOccupationalProgram",
            name: `${program.name} (${program.ageLabel})`,
            description: program.summary,
            url: origin ? `${origin}/programs/${program.slug}` : `/programs/${program.slug}`,
          },
        })),
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Day Care (Monthly & Hourly)",
            description:
              "Safe, hygienic day care beyond regular school hours with nutritious food and personal care.",
            url: origin ? `${origin}/day-care` : "/day-care",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Tuition Classes, Abacus & Vedic Maths",
            description:
              "Academic tuition support from Nursery to Class 5 along with Abacus and Vedic Maths.",
            url: origin ? `${origin}/tuition` : "/tuition",
          },
        },
      ],
    },
  };
}

export function websiteJsonLd() {
  const origin = siteConfig.url?.replace(/\/$/, "");
  if (!origin) return null;

  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${origin}/#website`,
    url: origin,
    name: school.name,
    description: siteConfig.description,
    inLanguage: "en-IN",
    publisher: { "@id": `${origin}/#organization` },
  };
}

export function faqJsonLd(items: Array<{ question: string; answer: string }>) {
  if (items.length === 0) return null;

  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function breadcrumbJsonLd(items: Array<{ name: string; path: string }>) {
  const origin = siteConfig.url;
  if (!origin || items.length === 0) return null;

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: new URL(item.path, origin).toString(),
    })),
  };
}

export function programJsonLd(data: ProgramData) {
  const origin = siteConfig.url?.replace(/\/$/, "");
  const pageUrl = origin ? `${origin}/programs/${data.slug}` : undefined;

  return {
    "@context": "https://schema.org",
    "@type": "EducationalOccupationalProgram",
    name: `${data.name} Program (${data.ageGroup})`,
    description: data.seo.description,
    url: pageUrl,
    educationalProgramMode: "In-person",
    provider: {
      "@type": "Preschool",
      name: school.name,
      telephone: school.phoneTel,
      address: {
        "@type": "PostalAddress",
        streetAddress: school.address.street,
        addressLocality: school.address.city,
        addressRegion: school.address.region,
        postalCode: school.address.postalCode,
        addressCountry: "IN",
      },
    },
  };
}
