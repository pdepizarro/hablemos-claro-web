import Image from "next/image";
import Link from "next/link";

import { navLinks, ctaLink } from "@/content/navigation";
import { DesktopNav } from "./DesktopNav";
import { HeaderShell } from "./HeaderShell";
import { MobileNav } from "./MobileNav";

/** Server Component. El estado de scroll y la navegación activa viven en componentes cliente. */
export function Header() {
  return (
    <HeaderShell>
      {/* Fondo de marca, se atenúa al hacer scroll */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-500 ease-hc-out group-data-[scrolled=true]:opacity-60"
        style={{
          backgroundImage: "url(/img/components/hablemos_claro_topbar_bg.png)",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "left center",
          backgroundSize: "cover"
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/10 via-black/30 to-black/60"
      />

      {/* Barra de navegación principal */}
      <div className="container relative flex h-20 items-center justify-between transition-[height] duration-500 ease-hc-out group-data-[scrolled=true]:h-16">
        {/* Logo */}
        <Link
          href="/"
          aria-label="Hablemos Claro — Inicio"
          className="relative z-10 flex h-full items-center overflow-visible"
        >
          <Image
            src="/img/components/logo_hablemos_claro.png"
            alt="Hablemos Claro"
            width={160}
            height={48}
            priority
            className="-mb-5 h-36 w-auto max-w-none origin-left transition-transform duration-500 ease-hc-out group-data-[scrolled=true]:-mb-3 group-data-[scrolled=true]:scale-[0.78]"
          />
        </Link>

        <DesktopNav links={navLinks} />

        {/* CTA escritorio + hamburguesa móvil */}
        <div className="flex items-center gap-3">
          <Link
            href={ctaLink.href}
            className="group/cta hidden items-center gap-2 rounded-full bg-hc-yellow px-5 py-2.5 text-sm font-bold text-black shadow-hc-glow transition-all duration-300 ease-hc-out hover:-translate-y-0.5 hover:bg-hc-red hover:text-white hover:shadow-hc-glow-red focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hc-yellow focus-visible:ring-offset-2 focus-visible:ring-offset-black lg:inline-flex"
          >
            {ctaLink.label}
            <span aria-hidden="true" className="transition-transform duration-300 group-hover/cta:translate-x-0.5">
              →
            </span>
          </Link>
          <MobileNav />
        </div>
      </div>

      {/* Franja inferior con los colores de la bandera */}
      <div aria-hidden="true" className="hc-flag-stripe relative h-[2px] opacity-80" />
    </HeaderShell>
  );
}
