"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import type { NavLink } from "@/content/navigation";

export function DesktopNav({ links }: { links: NavLink[] }) {
  const pathname = usePathname();

  return (
    <nav aria-label="Navegación principal" className="hidden lg:block">
      <ul className="flex items-center gap-1 rounded-full border border-white/10 bg-black/35 p-1 backdrop-blur-md">
        {links.map((link) => {
          const isActive = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
          return (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={[
                  "relative block rounded-full px-4 py-2 text-sm font-semibold transition-all duration-300 ease-hc-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hc-yellow",
                  isActive
                    ? "bg-hc-yellow/15 text-hc-yellow"
                    : "text-hc-text/85 hover:bg-white/[0.07] hover:text-hc-text"
                ].join(" ")}
              >
                {link.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
