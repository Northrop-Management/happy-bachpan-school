import type { AdmissionStep as AdmissionStepType } from "@/types/home";

export function AdmissionStep({ step, index }: { step: AdmissionStepType; index: number }) {
  return (
    <li className="relative flex-1">
      <article className="h-full rounded-[1.5rem] bg-white p-5 text-center shadow-soft ring-1 ring-mint">
        <span className="mx-auto inline-flex size-12 items-center justify-center rounded-full bg-sun font-heading text-lg font-semibold text-navy">
          {index + 1}
        </span>
        <h3 className="mt-3 font-heading text-xl font-semibold text-navy">{step.title}</h3>
        <p className="mt-2 text-sm leading-6 text-body">{step.description}</p>
      </article>
    </li>
  );
}
