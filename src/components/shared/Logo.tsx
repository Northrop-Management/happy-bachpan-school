import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({
  className,
  compact = false,
  mobileBranding = false,
}: {
  className?: string;
  compact?: boolean;
  mobileBranding?: boolean;
}) {
  const imageSize = mobileBranding ? "size-14 md:size-16 lg:size-[4.5rem]" : compact ? "size-24" : "size-32";
  const imageSizes = mobileBranding ? "(min-width: 1024px) 72px, (min-width: 768px) 64px, 56px" : compact ? "96px" : "128px";

  return (
    <Link
      href="/"
      className={cn("flex min-w-0 items-center", className)}
      aria-label="Happy Bachpan School, home"
    >
      <Image
        src="/images/branding/happy-bachpan-logo.png"
        alt=""
        width={1254}
        height={1254}
        sizes={imageSizes}
        fetchPriority={mobileBranding ? "high" : "auto"}
        className={cn("shrink-0 object-contain", imageSize)}
      />
    </Link>
  );
}
