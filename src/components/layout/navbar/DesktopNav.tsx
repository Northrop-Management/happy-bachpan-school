"use client";

import { mainNav } from "@/data/navigation";
import { NavDropdown } from "@/components/layout/navbar/NavDropdown";
import { NavLink } from "@/components/layout/navbar/NavLink";

export function DesktopNav() {
  return (
    <nav aria-label="Primary" className="hidden xl:block">
      <ul className="flex items-center gap-0.5">
        {mainNav.map((item) => (
          <li key={item.href}>
            {item.children ? <NavDropdown item={item} /> : <NavLink href={item.href}>{item.label}</NavLink>}
          </li>
        ))}
      </ul>
    </nav>
  );
}
