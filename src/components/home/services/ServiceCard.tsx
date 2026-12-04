import type { ServiceOffering } from "@/types/home";
import { Icon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";
import { PhotoSlot } from "@/components/shared/PhotoSlot";
import { surfaceTone } from "@/lib/utils";

export function ServiceCard({ service }: { service: ServiceOffering }) {
  return (
    <article className={`grid overflow-hidden rounded-[1.75rem] shadow-card tablet:grid-cols-[0.9fr_1.1fr] ${surfaceTone[service.tone]}`}>
      <PhotoSlot src={service.image} alt={service.imageAlt} className="min-h-56 w-full tablet:h-full" sizes="(min-width: 44rem) 40vw, 100vw" />
      <div className="p-6 sm:p-8">
        <span className="inline-flex size-11 items-center justify-center rounded-2xl bg-white text-primary">
          <Icon name={service.icon} className="size-5" />
        </span>
        <h3 className="mt-4 font-heading text-3xl font-semibold text-navy">{service.title}</h3>
        <p className="mt-2 text-base leading-7">{service.summary}</p>
        <ul className="mt-4 space-y-2 text-sm font-semibold text-navy">
          {service.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
        <Button href={service.cta.href} variant="deep" className="mt-6">
          {service.cta.label}
        </Button>
      </div>
    </article>
  );
}
