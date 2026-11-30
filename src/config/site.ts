export const siteConfig = {
  name: "Happy Bachpan School",
  title: "Happy Bachpan School | Preschool & Play School in Palam, Delhi",
  description:
    "Discover Happy Bachpan School in Raj Nagar, Palam, New Delhi. Explore preschool, playgroup, nursery, kindergarten, day care and tuition programs in a caring learning environment.",
  locale: "en_IN",
  url: process.env.NEXT_PUBLIC_SITE_URL,
} as const;

export function absoluteUrl(path = "/"): string | undefined {
  if (!siteConfig.url) return undefined;
  return new URL(path, siteConfig.url).toString();
}
