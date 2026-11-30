import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({ className, compact = false }: { className?: string; compact?: boolean }) {
  return (
    <Link href="/" className={cn("flex min-w-0 items-center gap-2.5", className)} aria-label="Happy Bachpan School, home">
      <LogoMark />
      <span className="min-w-0 leading-none">
        <span className="block font-heading text-[1.05rem] font-semibold tracking-wide text-navy sm:text-xl">
          HAPPY <span className="text-primary">BACHPAN</span>
        </span>
        {compact ? null : (
          <span className="mt-1 block text-[10px] font-bold tracking-[0.16em] text-primary sm:text-[11px]">
            PLAY · LEARN · GROW
          </span>
        )}
      </span>
    </Link>
  );
}

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 48" className={cn("h-10 w-14 shrink-0", className)} aria-hidden>
      <circle cx="14" cy="16" r="7" fill="#FFD52E" />
      <circle cx="32" cy="12" r="8" fill="#159447" />
      <circle cx="50" cy="16" r="7" fill="#E94B91" />
      <path d="M6 44c2-10 8-14 14-14s8 6 8 10" fill="#159447" />
      <path d="M22 44c2-12 8-18 16-18s10 8 12 14" fill="#FFD52E" />
      <path d="M42 44c1-9 6-13 12-13 4 0 7 3 8 7" fill="#7AC4F0" />
      <circle cx="14" cy="16" r="3" fill="#102D50" />
      <circle cx="32" cy="12" r="3.2" fill="#FFFDF5" />
      <circle cx="50" cy="16" r="3" fill="#102D50" />
    </svg>
  );
}
