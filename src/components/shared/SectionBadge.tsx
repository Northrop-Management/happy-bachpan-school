import { Leaf } from "lucide-react";
import { cn } from "@/lib/utils";

export function SectionBadge({
  children,
  className,
  tone = "soft",
}: {
  children: React.ReactNode;
  className?: string;
  tone?: "soft" | "plain";
}) {
  return (
    <p
      className={cn(
        "inline-flex items-center gap-2 text-xs font-bold tracking-[0.14em] text-primary uppercase",
        tone === "soft" && "rounded-full bg-mint px-3 py-1.5",
        className,
      )}
    >
      <Leaf className="size-3.5" aria-hidden />
      {children}
    </p>
  );
}
