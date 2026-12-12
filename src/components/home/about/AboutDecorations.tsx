export function AboutDecorations() {
  return (
    <div className="pointer-events-none absolute inset-0 z-30" aria-hidden>
      <svg className="absolute top-[18px] left-[-2px] h-[70px] w-[70px] sm:top-[28px] sm:left-[2px]" viewBox="0 0 70 70" fill="none">
        <path d="M10 48L29 52" stroke="#159447" strokeWidth="7" strokeLinecap="round" />
        <path d="M21 31L35 42" stroke="#159447" strokeWidth="7" strokeLinecap="round" />
        <path d="M43 12L49 30" stroke="#159447" strokeWidth="7" strokeLinecap="round" />
      </svg>

      <svg className="absolute bottom-[88px] left-[4px] hidden h-[54px] w-[54px] sm:bottom-[118px] sm:block tablet:bottom-[150px]" viewBox="0 0 54 54" fill="none">
        <path d="M7 40L24 32" stroke="#FFD52E" strokeWidth="7" strokeLinecap="round" />
        <path d="M17 49L31 43" stroke="#FFD52E" strokeWidth="7" strokeLinecap="round" />
        <path d="M2 27L14 25" stroke="#FFD52E" strokeWidth="7" strokeLinecap="round" />
      </svg>

    </div>
  );
}
