"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { NavLink } from "@/components/layout/navbar/NavLink";
import type { NavItem } from "@/types/school";
import { cn } from "@/lib/utils";

export function NavDropdown({ item }: { item: NavItem }) {
  const [open, setOpen] = useState(false);
  const closeTimer = useRef<number | null>(null);
  const menuId = useId();
  const rootRef = useRef<HTMLDivElement>(null);

  const show = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    setOpen(true);
  };

  const hideSoon = () => {
    closeTimer.current = window.setTimeout(() => setOpen(false), 180);
  };

  useEffect(() => {
    return () => {
      if (closeTimer.current) window.clearTimeout(closeTimer.current);
    };
  }, []);

  return (
    <div
      ref={rootRef}
      className="relative"
      onMouseEnter={show}
      onMouseLeave={hideSoon}
      onFocus={show}
      onBlur={(event) => {
        if (!rootRef.current?.contains(event.relatedTarget as Node | null)) setOpen(false);
      }}
    >
      <NavLink href={item.href} className="gap-1" aria-expanded={open} aria-controls={menuId}>
        {item.label}
        <ChevronDown className={cn("size-4 motion-safe:transition", open && "rotate-180")} aria-hidden />
      </NavLink>
      <div className={cn("absolute top-full left-0 z-40 pt-3", open ? "visible" : "invisible")}>
        <ul
          id={menuId}
          className={cn(
            "w-64 rounded-2xl bg-white p-2 shadow-card ring-1 ring-navy/5 motion-safe:transition motion-safe:duration-200",
            open ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-1 opacity-0",
          )}
        >
          {item.children?.map((child) => (
            <li key={child.href}>
              <NavLink href={child.href} className="w-full justify-between rounded-xl px-3 py-2.5 hover:bg-mint">
                <span>{child.label}</span>
                {child.description ? <span className="text-xs font-medium text-body">{child.description}</span> : null}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
