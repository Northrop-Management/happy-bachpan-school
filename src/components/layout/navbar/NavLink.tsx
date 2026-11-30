"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

export function NavLink({
  href,
  children,
  className,
  onClick,
  ...aria
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
} & Pick<React.AriaAttributes, "aria-expanded" | "aria-controls" | "aria-current">) {
  const pathname = usePathname();
  const active = href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <Link
      href={href}
      onClick={onClick}
      aria-current={aria["aria-current"] ?? (active ? "page" : undefined)}
      aria-expanded={aria["aria-expanded"]}
      aria-controls={aria["aria-controls"]}
      className={cn(
        "inline-flex min-h-11 items-center rounded-full px-3 text-sm font-semibold whitespace-nowrap text-navy motion-safe:transition hover:text-primary",
        active && "text-primary",
        className,
      )}
    >
      {children}
    </Link>
  );
}
