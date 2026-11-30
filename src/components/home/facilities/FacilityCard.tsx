import type { Facility } from "@/types/home";
import { Icon } from "@/components/ui/Icon";

export function FacilityCard({ facility }: { facility: Facility }) {
  return (
    <article id={facility.id} className="h-full rounded-[1.5rem] bg-white p-5 shadow-soft ring-1 ring-mint">
      <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-mint text-primary">
        <Icon name={facility.icon} className="size-6" />
      </span>
      <h3 className="mt-4 font-heading text-xl font-semibold text-navy">{facility.title}</h3>
      <p className="mt-2 text-sm leading-6 text-body">{facility.description}</p>
    </article>
  );
}
