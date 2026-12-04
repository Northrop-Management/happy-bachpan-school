import { highlights } from "@/data/home/highlights";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/utils";

const iconTone = [
  "bg-mint text-primary",
  "bg-butter text-[#C47B12]",
  "bg-mint text-deep tablet:bg-lilac tablet:text-[#7A4ED0]",
  "bg-butter text-[#C47B12] tablet:bg-mint tablet:text-deep",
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
    <li className={cn("flex h-full flex-col items-center justify-center rounded-2xl border border-[#ece8dd] bg-[#fffefa] px-2 py-2 text-center tablet:h-auto tablet:rounded-none tablet:border-0 tablet:bg-transparent tablet:px-3 tablet:py-6 sm:px-5", index > 0 && "tablet:border-l tablet:border-mint")}>
      <span className={cn("inline-flex size-10 items-center justify-center rounded-xl tablet:size-12 tablet:rounded-2xl", iconTone[index % iconTone.length])}>
        <Icon name={icon} className="size-5 tablet:size-6" />
      </span>
      <h3 className="mt-2 max-w-[12rem] font-heading text-[13px] leading-[1.2] font-semibold text-navy tablet:mt-3 tablet:text-base tablet:leading-snug lg:text-lg">{title}</h3>
    </li>
  );
}
