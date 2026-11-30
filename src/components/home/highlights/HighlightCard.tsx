import { highlights } from "@/data/home/highlights";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/utils";

const iconTone = ["bg-mint text-primary", "bg-butter text-[#C47B12]", "bg-lilac text-[#7A4ED0]", "bg-mint text-deep"];

export function HighlightCard({
  title,
  icon,
  index,
}: {
  title: string;
  icon: (typeof highlights)[number]["icon"];
  index: number;
}) {
  return (
    <li className={cn("flex flex-col items-center px-3 py-6 text-center sm:px-5", index > 0 && "lg:border-l lg:border-mint")}>
      <span className={cn("inline-flex size-12 items-center justify-center rounded-2xl", iconTone[index % iconTone.length])}>
        <Icon name={icon} className="size-6" />
      </span>
      <h3 className="mt-3 max-w-[12rem] font-heading text-base leading-snug font-semibold text-navy sm:text-lg">{title}</h3>
    </li>
  );
}
