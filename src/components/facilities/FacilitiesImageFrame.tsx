import { PhotoSlot } from "@/components/shared/PhotoSlot";
import { cn } from "@/lib/utils";
import type { FacilityImage } from "@/types/facilities";

export function FacilitiesImageFrame({
  image,
  placeholderLabel,
  className,
  imageClassName,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  priority = false,
}: {
  image: FacilityImage;
  placeholderLabel: string;
  className?: string;
  imageClassName?: string;
  sizes?: string;
  priority?: boolean;
}) {
  return (
    <figure
      className={cn("relative overflow-hidden bg-mint", className)}
      role={image.src ? undefined : "img"}
      aria-label={image.src ? undefined : image.alt || placeholderLabel}
    >
      <PhotoSlot
        src={image.src ?? ""}
        alt={image.alt}
        className="absolute inset-0 size-full bg-mint"
        imageClassName={imageClassName}
        sizes={sizes}
        priority={priority}
      />
      {!image.src ? (
        <span
          aria-hidden="true"
          className="absolute inset-0 grid place-items-center px-6 text-center"
        >
          <span className="rounded-full border border-primary/15 bg-white/85 px-5 py-2 text-sm font-semibold text-deep">
            Photograph to be added
          </span>
        </span>
      ) : null}
    </figure>
  );
}
