"use client";

import { useEffect, useState } from "react";

/**
 * Envoltorio del header que expone `data-scrolled` para que los estilos
 * puedan compactar la barra al hacer scroll (variantes `group-data-[scrolled=true]`).
 */
export function HeaderShell({ children }: { children: React.ReactNode }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let ticking = false;
    const update = () => {
      setScrolled(window.scrollY > 24);
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      data-scrolled={scrolled}
      className="group sticky top-0 z-50 bg-black transition-shadow duration-500 ease-hc-out data-[scrolled=true]:shadow-[0_12px_40px_-12px_rgba(0,0,0,0.9)]"
    >
      {children}
    </header>
  );
}
