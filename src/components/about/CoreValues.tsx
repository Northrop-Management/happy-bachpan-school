"use client";

import { useRef, useState } from "react";
import {
  HandHeart,
  HeartHandshake,
  Lightbulb,
  Palette,
  Smile,
  Star,
} from "lucide-react";
import { Container } from "@/components/shared/Container";
import { coreValuesContent } from "@/data/about/core-values";

const valueIcons = {
  heartHandshake: HeartHandshake,
  lightbulb: Lightbulb,
  palette: Palette,
  handHeart: HandHeart,
  star: Star,
  smile: Smile,
} as const;

type CoreValueData = (typeof coreValuesContent.values)[number];

function CoreValueItem({
  value,
  index,
  active,
  onPointerDown,
  onClick,
  onBlur,
}: {
  value: CoreValueData;
  index: number;
  active: boolean;
  onPointerDown: (id: string, pointerType: string) => void;
  onClick: (id: string) => void;
  onBlur: (id: string) => void;
}) {
  const Icon = valueIcons[value.icon];
  const tooltipAlignment =
    index % 3 === 0
      ? "left-0 translate-x-0"
      : index % 3 === 2
        ? "right-0 left-auto translate-x-0"
        : "left-1/2 -translate-x-1/2";
  const tooltipPlacement =
    index >= 3
      ? "top-full mt-2 md:top-auto md:bottom-full md:mt-0 md:mb-2 lg:top-full lg:bottom-auto lg:mt-2 lg:mb-0"
      : "top-full mt-2";

  return (
    <li className="relative flex justify-center">
      <button
        type="button"
        aria-label={value.title}
        aria-describedby={`core-value-description-${value.id}`}
        onPointerDown={(event) => onPointerDown(value.id, event.pointerType)}
        onPointerCancel={() => onBlur(value.id)}
        onClick={() => onClick(value.id)}
        onBlur={() => onBlur(value.id)}
        className="group relative flex w-full flex-col items-center text-center focus-visible:z-30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        <span
          className={`flex aspect-square w-full max-w-[100px] items-center justify-center rounded-[18px] transition-[transform,box-shadow] duration-300 ease-out motion-reduce:transition-none sm:max-w-[132px] sm:rounded-[22px] lg:max-w-[150px] lg:rounded-[26px] motion-safe:group-hover:-translate-y-1 motion-safe:group-focus-visible:-translate-y-1 group-hover:shadow-sm group-focus-visible:shadow-sm ${
            value.tone === "green"
              ? "bg-deep text-white"
              : "bg-sun text-deep"
          }`}
        >
          <Icon
            className="size-7 transition-transform duration-300 ease-out motion-reduce:transition-none sm:size-9 lg:size-12 motion-safe:group-hover:scale-[1.08] motion-safe:group-focus-visible:scale-[1.08]"
            strokeWidth={1.8}
            aria-hidden="true"
          />
        </span>
        <span className="mt-3.5 flex min-h-9 items-start justify-center font-heading text-[14px] leading-tight font-medium text-deep sm:min-h-10 sm:text-base lg:min-h-12 lg:text-[20px]">
          {value.title}
        </span>
        <span
          id={`core-value-description-${value.id}`}
          className="sr-only"
        >
          {value.description}
        </span>
        <span
          role="tooltip"
          aria-hidden="true"
          className={`pointer-events-none absolute z-40 w-[min(220px,calc(100vw-2rem))] rounded-xl bg-white px-3 py-2 text-left text-[11px] leading-4 text-body shadow-md transition-[opacity,transform,visibility] duration-200 ease-out motion-reduce:transition-none ${tooltipAlignment} ${tooltipPlacement} ${
            active
              ? "visible translate-y-0 opacity-100"
              : "invisible translate-y-1 opacity-0"
          } group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:visible group-focus-visible:translate-y-0 group-focus-visible:opacity-100`}
        >
          {value.description}
        </span>
      </button>
    </li>
  );
}

export function CoreValues() {
  const [activeValueId, setActiveValueId] = useState<string | null>(null);
  const lastPointerType = useRef<string | null>(null);

  const handlePointerDown = (id: string, pointerType: string) => {
    lastPointerType.current = pointerType;
    if (pointerType === "touch") {
      setActiveValueId((current) => (current === id ? null : id));
    }
  };

  const handleClick = (id: string) => {
    if (lastPointerType.current === "touch" || lastPointerType.current === "mouse") {
      lastPointerType.current = null;
      return;
    }
    setActiveValueId(id);
  };

  const handleBlur = (id: string) => {
    lastPointerType.current = null;
    setActiveValueId((current) => (current === id ? null : current));
  };

  return (
    <section
      className="bg-mint py-10 sm:py-12 lg:py-[84px]"
      aria-labelledby="core-values-heading"
    >
      <Container>
        <header className="mx-auto max-w-[900px] text-center">
          <p className="text-xs font-bold tracking-[0.15em] text-primary uppercase sm:text-sm">
            {coreValuesContent.eyebrow}
          </p>
          <h2
            id="core-values-heading"
            className="mt-3 font-heading text-[30px] leading-tight font-semibold text-deep sm:text-4xl lg:text-[44px]"
          >
            {coreValuesContent.titleLead}{" "}
            <span className="text-primary">{coreValuesContent.titleEmphasis}</span>
          </h2>
          <p className="mt-3 text-[15px] leading-7 text-body sm:text-base">
            {coreValuesContent.description}
          </p>
        </header>

        <ul className="mt-8 grid grid-cols-3 gap-x-3 gap-y-16 sm:mt-10 sm:gap-x-5 md:gap-x-8 lg:mt-12 lg:grid-cols-6 lg:gap-x-6 lg:gap-y-0 lg:pb-16">
          {coreValuesContent.values.map((value, index) => (
            <CoreValueItem
              key={value.id}
              value={value}
              index={index}
              active={activeValueId === value.id}
              onPointerDown={handlePointerDown}
              onClick={handleClick}
              onBlur={handleBlur}
            />
          ))}
        </ul>

        <hr className="mt-7 border-0 border-t border-primary/25 lg:mt-0" />
        <p className="mt-6 text-center text-[15px] leading-7 text-body sm:text-base">
          {coreValuesContent.closingStatement}
        </p>
      </Container>
    </section>
  );
}
