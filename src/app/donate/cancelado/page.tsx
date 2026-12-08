import type { Metadata } from "next";
import Link from "next/link";

import { routes } from "@/shared/config";
import { Highlight, Section, SectionTitle } from "@/shared/ui";

export const metadata: Metadata = {
  title: "Pago cancelado",
  description: "Has cancelado el proceso de donación."
};

export default function DonateCanceledPage() {
  return (
    <Section>
      <div className="container">
        <div className="relative mx-auto max-w-3xl animate-pop-in overflow-hidden rounded-hc-lg border border-white/10 bg-gradient-to-b from-hc-red/[0.12] to-white/[0.02] p-6 text-center shadow-hc-card sm:p-12">
          <div aria-hidden="true" className="hc-flag-stripe absolute inset-x-0 top-0 h-1" />
          <SectionTitle as="h1" eyebrow="Sin cargos">
            <Highlight>Proceso cancelado</Highlight>
          </SectionTitle>
          <p className="mt-4 text-hc-muted sm:text-lg">
            No se ha realizado ningún cargo. Si quieres, puedes volver a la pantalla de donaciones
            y completar el proceso.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href={routes.donate}
              className="inline-flex items-center justify-center rounded-full bg-hc-yellow px-7 py-3.5 font-bold text-black shadow-hc-glow transition-all duration-300 ease-hc-out hover:-translate-y-0.5 hover:bg-hc-red hover:text-white hover:shadow-hc-glow-red focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hc-yellow focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            >
              Volver a donar
            </Link>
            <Link
              href={routes.home}
              className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/[0.04] px-7 py-3.5 font-semibold text-hc-text transition-all duration-300 ease-hc-out hover:-translate-y-0.5 hover:border-hc-yellow/60 hover:text-hc-yellow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hc-yellow focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            >
              Ir al inicio
            </Link>
          </div>
        </div>
      </div>
    </Section>
  );
}
