"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown } from "lucide-react";
import { mainNav, admissionCta } from "@/data/navigation";
import { NavLink } from "@/components/layout/navbar/NavLink";
import { AdmissionEnquiryButton } from "@/components/contact/AdmissionEnquiryButton";
import { cn } from "@/lib/utils";

export function MobileNav() {
  const pathname = usePathname();
  const [openPathname, setOpenPathname] = useState<string | null>(null);
  const open = openPathname === pathname;
  const [programsOpen, setProgramsOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    panelRef.current?.querySelector<HTMLElement>("a, button")?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenPathname(null);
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
        className="inline-flex size-12 items-center justify-center rounded-full bg-butter/60 text-navy"
        aria-expanded={open}
        aria-controls="mobile-navigation"
        onClick={() => setOpenPathname((value) => (value === pathname ? null : pathname))}
      >
        {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
        <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
      </button>
      {open
        ? createPortal(
            <div
              className="fixed inset-x-0 bottom-0 top-[3.75rem] z-50 bg-navy/35 backdrop-blur-[2px] md:top-16 lg:top-[4.5rem]"
              onClick={() => setOpenPathname(null)}
            >
              <div
                ref={panelRef}
                id="mobile-navigation"
                role="dialog"
                aria-modal="true"
                aria-label="Mobile navigation"
                className="ml-auto flex h-full w-[min(100%,22rem)] flex-col overflow-y-auto border-l border-mint/60 bg-cream px-4 pb-5 pt-4 shadow-card"
                onClick={(event) => event.stopPropagation()}
                onKeyDown={trapFocus}
              >
                <h2 className="border-b border-mint/80 pb-3 font-heading text-xl font-semibold text-navy">
                  Explore
                </h2>
                <ul className="mt-4 space-y-1.5">
                  {mainNav.map((item) => (
                    <li key={item.href}>
                      {item.children ? (
                        <div>
                          <button
                            type="button"
                            className="flex min-h-12 w-full items-center justify-between rounded-xl px-4 font-semibold text-navy hover:bg-mint"
                            aria-expanded={programsOpen}
                            onClick={() => setProgramsOpen((value) => !value)}
                          >
                            {item.label}
                            <ChevronDown className={cn("size-4", programsOpen && "rotate-180")} aria-hidden />
                          </button>
                          {programsOpen ? (
                            <ul className="mt-1 rounded-xl bg-white/70 py-1">
                              <li>
                                <NavLink
                                  href={item.href}
                                  className="w-full justify-start rounded-lg px-4 text-sm"
                                  onClick={() => setOpenPathname(null)}
                                >
                                  All programs
                                </NavLink>
                              </li>
                              {item.children.map((child) => (
                                <li key={child.href}>
                                  <NavLink
                                    href={child.href}
                                    className="w-full justify-start rounded-lg px-4 text-sm"
                                    onClick={() => setOpenPathname(null)}
                                  >
                                    {child.label}
                                  </NavLink>
                                </li>
                              ))}
                            </ul>
                          ) : null}
                        </div>
                      ) : (
                        <NavLink
                          href={item.href}
                          className="w-full justify-start rounded-xl px-4 text-base hover:bg-mint"
                          onClick={() => setOpenPathname(null)}
                        >
                          {item.label}
                        </NavLink>
                      )}
                    </li>
                  ))}
                </ul>
                <AdmissionEnquiryButton
                  className="mt-auto min-h-12 w-full justify-center rounded-xl px-4 text-base hover:bg-sun"
                  onClick={() => setOpenPathname(null)}
                >
                  {admissionCta.label}
                </AdmissionEnquiryButton>
              </div>
            </div>,
            document.body,
          )
        : null}
    </div>
  );
}
