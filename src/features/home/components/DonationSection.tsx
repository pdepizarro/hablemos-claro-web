import Link from "next/link";

import { routes } from "@/shared/config";
import { Highlight, Reveal, Section, SectionTitle } from "@/shared/ui";

export function DonationSection() {
  return (
    <Section id="donar" className="relative overflow-hidden !py-24 sm:!py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(241,191,0,0.14),transparent_62%)]"
      />
      <div aria-hidden="true" className="hc-flag-stripe absolute inset-x-0 top-0 h-px opacity-60" />

      <div className="container relative">
        <Reveal className="mx-auto flex max-w-4xl flex-col items-center">
          <SectionTitle
            eyebrow="Apoya el proyecto"
            className="max-w-3xl text-balance !text-2xl !leading-snug sm:!text-3xl lg:!text-4xl"
          >
            Agradecemos <Highlight>toda ayuda</Highlight> para hacer crecer el proyecto y llevar el
            debate político a <Highlight>toda España</Highlight>
          </SectionTitle>

          <Link
            href={routes.donate}
            aria-label="Compra libertad"
            className="group relative mt-12 flex w-full items-center justify-center gap-3 overflow-hidden whitespace-nowrap rounded-full border-2 border-hc-yellow bg-hc-yellow px-6 py-6 font-heading text-[1.65rem] text-black shadow-[0_0_60px_rgba(241,191,0,0.35)] transition-all duration-500 ease-hc-out hover:-translate-y-1 hover:border-hc-red hover:bg-hc-red hover:text-white hover:shadow-[0_0_80px_rgba(170,21,27,0.55)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-hc-yellow focus-visible:ring-offset-4 focus-visible:ring-offset-black sm:w-auto sm:gap-4 sm:px-16 sm:py-7 sm:text-5xl lg:px-20 lg:py-8 lg:text-6xl"
          >
            {/* Brillo que cruza el botón al pasar el ratón */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 -skew-x-12 bg-white/30 opacity-0 transition-all duration-700 ease-hc-out group-hover:left-[110%] group-hover:opacity-100"
            />
            <span className="relative">Compra libertad</span>
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="relative h-6 w-6 shrink-0 transition-transform duration-500 ease-hc-out group-hover:translate-x-2 sm:h-10 sm:w-10 lg:h-12 lg:w-12"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </Link>
        </Reveal>
      </div>
    </Section>
  );
}
