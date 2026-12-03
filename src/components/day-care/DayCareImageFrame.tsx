import Image from "next/image";
import { cn } from "@/lib/utils";
import type { DayCareImage } from "@/types/day-care";

export function DayCareImageFrame({
  image,
  className,
  imageClassName,
  placeholderLabel,
  sizes = "100vw",
  preload = false,
}: {
  image: DayCareImage;
  className?: string;
  imageClassName?: string;
  placeholderLabel: string;
  sizes?: string;
  preload?: boolean;
}) {
  return (
    <figure
      className={cn("relative overflow-hidden bg-mint", className)}
      role={image.src ? undefined : "img"}
      aria-label={image.src ? undefined : placeholderLabel}
    >
      {image.src ? (
        <Image
          src={image.src}
          alt={image.alt}
          fill
          preload={preload}
          sizes={sizes}
          className={cn("object-cover", imageClassName)}
        />
      ) : (
        <div aria-hidden="true" className="absolute inset-0 grid place-items-center bg-mint px-6 text-center">
          <span className="rounded-full border border-primary/15 bg-white/80 px-5 py-2 text-sm font-semibold text-deep">
            Photograph to be added
          </span>
        </div>
      )}
    </figure>
  );
}
