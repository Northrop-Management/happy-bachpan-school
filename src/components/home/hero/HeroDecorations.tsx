export function HeroDecorations() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <span className="animate-float absolute top-16 left-[8%] hidden size-3 rounded-full bg-sun sm:block" />
      <span className="absolute top-28 right-[6%] hidden size-4 rotate-12 text-pink lg:block">
        <Spark />
      </span>
      <span className="absolute bottom-24 left-[4%] hidden h-10 w-16 text-mint lg:block">
        <Cloud />
      </span>
      <span className="absolute -bottom-8 left-0 h-16 w-full rounded-t-[100%] bg-white/70" />
    </div>
  );
}

function Spark() {
  return (
    <svg viewBox="0 0 24 24" className="size-6 fill-current">
      <path d="M12 0l1.8 8.2L22 12l-8.2 1.8L12 22l-1.8-8.2L2 12l8.2-1.8z" />
    </svg>
  );
}

function Cloud() {
  return (
    <svg viewBox="0 0 80 40" className="h-full w-full fill-current">
      <ellipse cx="28" cy="24" rx="18" ry="12" />
      <ellipse cx="48" cy="20" rx="20" ry="14" />
    </svg>
  );
}
