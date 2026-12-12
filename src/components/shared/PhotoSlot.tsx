import Image from "next/image";
import { cn } from "@/lib/utils";

export function PhotoSlot({
  src,
  alt,
  className,
  imageClassName,
  fit = "cover",
  sizes = "(min-width: 1024px) 40vw, 100vw",
  priority = false,
  position = "center",
}: {
  src: string;
  alt: string;
  className?: string;
  imageClassName?: string;
  fit?: "cover" | "contain";
  sizes?: string;
  priority?: boolean;
  position?: "center" | "right";
}) {
  return (
    <div className={cn("relative overflow-hidden bg-white/50", className)}>
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          className={cn(fit === "contain" ? "object-contain" : "object-cover", position === "right" && "object-[72%_center]", imageClassName)}
        />
      ) : null}
    </div>
  );
}
