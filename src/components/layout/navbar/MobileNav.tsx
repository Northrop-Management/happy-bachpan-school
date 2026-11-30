"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown } from "lucide-react";
import { mainNav, admissionCta } from "@/data/navigation";
import { NavLink } from "@/components/layout/navbar/NavLink";
import { cn } from "@/lib/utils";

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const [programsOpen, setProgramsOpen] = useState(false);
  const pathname = usePathname();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    panelRef.current?.querySelector<HTMLElement>("a, button")?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      previous?.focus();
    };
  }, [open]);

  const trapFocus = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "Tab" || !panelRef.current) return;
    const items = panelRef.current.querySelectorAll<HTMLElement>("a, button");
    const first = items[0];
    const last = items[items.length - 1];
    if (!first || !last) return;
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  return (
    <div className="xl:hidden">
      <button
        ref={buttonRef}
        type="button"
        className="inline-flex size-11 items-center justify-center rounded-full bg-mint text-navy"
        aria-expanded={open}
        aria-controls="mobile-navigation"
        onClick={() => setOpen((value) => !value)}
      >
        {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
        <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
      </button>
      {open ? (
        <div className="fixed inset-0 z-50 bg-navy/40" onClick={() => setOpen(false)}>
          <div
            ref={panelRef}
            id="mobile-navigation"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            className="ml-auto flex h-full w-[min(100%,22rem)] flex-col bg-cream p-5 shadow-card"
            onClick={(event) => event.stopPropagation()}
            onKeyDown={trapFocus}
          >
            <ul className="mt-8 space-y-1">
              {mainNav.map((item) => (
                <li key={item.href}>
                  {item.children ? (
                    <div>
                      <button
                        type="button"
                        className="flex min-h-12 w-full items-center justify-between rounded-2xl px-3 font-semibold text-navy"
                        aria-expanded={programsOpen}
                        onClick={() => setProgramsOpen((value) => !value)}
                      >
                        {item.label}
                        <ChevronDown className={cn("size-4", programsOpen && "rotate-180")} aria-hidden />
                      </button>
                      {programsOpen ? (
                        <ul className="pb-2 pl-3">
                          <li>
                            <NavLink href={item.href} onClick={() => setOpen(false)}>
                              All programs
                            </NavLink>
                          </li>
                          {item.children.map((child) => (
                            <li key={child.href}>
                              <NavLink href={child.href} onClick={() => setOpen(false)}>
                                {child.label}
                              </NavLink>
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </div>
                  ) : (
                    <NavLink href={item.href} className="w-full rounded-2xl" onClick={() => setOpen(false)}>
                      {item.label}
                    </NavLink>
                  )}
                </li>
              ))}
            </ul>
            <NavLink href={admissionCta.href} className="mt-4 justify-center bg-sun" onClick={() => setOpen(false)}>
              {admissionCta.label}
            </NavLink>
          </div>
        </div>
      ) : null}
    </div>
  );
}
