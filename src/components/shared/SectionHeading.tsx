import { cn } from "@/lib/utils";
import { SectionBadge } from "@/components/shared/SectionBadge";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  id,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  id?: string;
}) {
  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center")}>
      {eyebrow ? <SectionBadge className={align === "center" ? "mx-auto" : undefined}>{eyebrow}</SectionBadge> : null}
      <h2
        id={id}
        className="mt-3 font-heading text-[2rem] leading-tight font-semibold text-navy md:text-[2.5rem] lg:text-[2.75rem]"
      >
        {title}
      </h2>
      {description ? <p className="mt-3 text-base leading-7 text-body md:text-lg">{description}</p> : null}
    </div>
  );
}
