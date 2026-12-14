function resolveSiteUrl(): string | undefined {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/$/, "");
  if (explicit && !explicit.includes("localhost") && !explicit.includes("127.0.0.1")) {
    return explicit;
  }
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  if (explicit) return explicit;
  return process.env.NODE_ENV === "production" ? "https://happybachpan.com" : undefined;
}

export const siteConfig = {
  name: "Happy Bachpan School",
  title: "Happy Bachpan School | Preschool & Play School in Palam, Delhi",
  description:
    "Discover Happy Bachpan School in Raj Nagar, Palam, New Delhi. Explore preschool, playgroup, nursery, kindergarten, day care and tuition programs in a caring learning environment.",
  locale: "en_IN",
  url: resolveSiteUrl(),
  defaultOgImage: "/images/home/hero-smiling-children-rainbow-toys.webp",
  instagramUrl: "https://www.instagram.com/reel/DfueNtSh7EN/?cnvx=MTNsZmk0NmU3MGVvbw==",
} as const;

export function absoluteUrl(path = "/"): string | undefined {
  if (!siteConfig.url) return undefined;
  return new URL(path, siteConfig.url).toString();
}
