import { highlights } from "@/data/home/highlights";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/utils";

const iconTone = [
  "bg-mint text-primary",
  "bg-butter text-[#C47B12]",
  "bg-mint text-deep md:bg-lilac md:text-[#7A4ED0]",
  "bg-butter text-[#C47B12] md:bg-mint md:text-deep",
];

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
    <li className={cn("flex h-full flex-col items-center justify-center rounded-2xl border border-[#ece8dd] bg-[#fffefa] px-2 py-2 text-center md:h-auto md:rounded-none md:border-0 md:bg-transparent md:px-3 md:py-6 sm:px-5", index > 0 && "lg:border-l lg:border-mint")}>
      <span className={cn("inline-flex size-10 items-center justify-center rounded-xl md:size-12 md:rounded-2xl", iconTone[index % iconTone.length])}>
        <Icon name={icon} className="size-5 md:size-6" />
      </span>
      <h3 className="mt-2 max-w-[12rem] font-heading text-[13px] leading-[1.2] font-semibold text-navy md:mt-3 md:text-base md:leading-snug lg:text-lg">{title}</h3>
    </li>
  );
}
