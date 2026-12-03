"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { CircleHelp, Minus, Plus } from "lucide-react";
import { Container } from "@/components/shared/Container";
import type { ProgramData, ProgramFAQData } from "@/types/program";

export function ProgramFAQ({
  data,
}: {
  data: ProgramData | ProgramFAQData;
}) {
  const faqData = "faqs" in data ? data.faqs : data;
  const [openId, setOpenId] = useState<string | null>(
    faqData.items[0]?.id ?? null,
  );
  const instanceId = useId();

  return (
    <section
      className="bg-mint py-16 sm:py-20 lg:py-[88px]"
      aria-labelledby="program-faq-heading"
    >
      <Container className="grid gap-8 lg:grid-cols-[0.72fr_1.28fr] lg:gap-14">
        <div>
          <span className="flex size-12 items-center justify-center rounded-2xl bg-sun text-deep">
            <CircleHelp className="size-6" aria-hidden="true" />
          </span>
          <h2
            id="program-faq-heading"
            className="mt-4 font-heading text-3xl leading-tight font-semibold text-deep sm:text-4xl"
          >
            {faqData.heading}
          </h2>
          <p className="mt-3 max-w-md text-base leading-7 text-body">
            {faqData.description}
          </p>
        </div>

        <div className="space-y-3">
          {faqData.items.map((item) => {
            const isOpen = openId === item.id;
            const triggerId = `${instanceId}-${item.id}-trigger`;
            const panelId = `${instanceId}-${item.id}-panel`;

            return (
              <div
                className={`overflow-hidden rounded-2xl border transition-colors duration-300 motion-reduce:transition-none ${
                  isOpen
                    ? "border-primary/20 bg-white"
                    : "border-primary/15 bg-white"
                }`}
                key={item.id}
              >
                <h3>
                  <button
                    id={triggerId}
                    className="flex min-h-14 w-full items-center justify-between gap-4 px-4 py-4 text-left font-semibold text-deep outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary sm:px-5"
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                  >
                    <span>{item.question}</span>
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-mint text-primary">
                      {isOpen ? (
                        <Minus className="size-4" aria-hidden="true" />
                      ) : (
                        <Plus className="size-4" aria-hidden="true" />
                      )}
                    </span>
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  aria-hidden={!isOpen}
                  inert={!isOpen}
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-4 pb-5 text-sm leading-6 text-body sm:px-5">
                      <p>{item.answer}</p>
                      {item.link ? (
                        <Link
                          className="mt-3 inline-flex font-semibold text-primary underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                          href={item.link.href}
                        >
                          {item.link.label}
                        </Link>
                      ) : null}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
