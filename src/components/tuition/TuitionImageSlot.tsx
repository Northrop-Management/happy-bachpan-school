import Image from "next/image";
import { cn } from "@/lib/utils";
import type { TuitionImage } from "@/types/tuition";

export function TuitionImageSlot({
  image,
  placeholderLabel,
  className,
  imageClassName,
  sizes = "(min-width: 1024px) 40vw, 100vw",
  priority = false,
}: {
  image: TuitionImage;
  placeholderLabel: string;
  className?: string;
  imageClassName?: string;
  sizes?: string;
  priority?: boolean;
}) {
  return (
    <div
      className={cn("relative overflow-hidden bg-mint", className)}
      role={image.src ? undefined : "img"}
      aria-label={image.src ? undefined : image.alt || placeholderLabel}
    >
      {image.src ? (
        <Image
          src={image.src}
          alt={image.alt}
          fill
          preload={priority}
          sizes={sizes}
          className={cn(
            "object-cover transition-transform duration-500 ease-out motion-reduce:transition-none",
            imageClassName,
          )}
        />
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0 grid place-items-center bg-mint px-6 text-center"
        >
          <span className="rounded-full border border-primary/15 bg-white/80 px-5 py-2 text-sm font-semibold text-deep">
            Photograph to be added
          </span>
        </div>
      )}
    </div>
  );
}
