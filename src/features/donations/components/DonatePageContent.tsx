import { Highlight, Section, SectionTitle } from "@/shared/ui";

import { DonationForm } from "./DonationForm";

export function DonatePageContent() {
  return (
    <Section>
      <div className="container">
        <div className="mx-auto max-w-3xl">
          <div className="mb-8 animate-fade-up text-center sm:mb-12">
            <SectionTitle as="h1" eyebrow="Apoya el proyecto" className="text-[2.1rem] sm:text-5xl lg:text-6xl">
              <span className="inline-block whitespace-nowrap">
                <Highlight>Compra libertad</Highlight>
              </span>
            </SectionTitle>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-hc-muted sm:mt-5 sm:text-lg">
              Elige entre aportación puntual o suscripción mensual para apoyar actividades,
              materiales y organización territorial.
            </p>
          </div>

          <div className="relative animate-fade-up overflow-hidden rounded-hc-lg border border-white/10 bg-gradient-to-b from-white/[0.05] to-white/[0.02] p-5 shadow-hc-card [animation-delay:150ms] sm:p-8">
            <div inert aria-hidden="true" className="pointer-events-none select-none opacity-40 blur-[3px]">
              <DonationForm />
            </div>

            <div
              role="status"
              className="absolute inset-0 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm sm:p-8"
            >
              <div className="relative w-full max-w-md animate-pop-in overflow-hidden rounded-hc-lg border border-white/10 bg-black/85 px-5 py-7 text-center shadow-[0_30px_80px_rgba(0,0,0,0.7)] [animation-delay:400ms] sm:px-8 sm:py-10">
                <span
                  aria-hidden="true"
                  className="relative mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-hc-yellow/50 bg-hc-yellow/10 text-hc-yellow"
                >
                  <span className="absolute inset-0 animate-pulse-ring rounded-full border border-hc-yellow/50" />
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
                    <path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4 2.6-2.6Z" />
                  </svg>
                </span>
                <p className="font-heading text-xl text-hc-yellow sm:text-2xl">
                  Estamos trabajando en las donaciones
                </p>
                <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-gradient-to-r from-hc-red via-hc-yellow to-hc-red" aria-hidden="true" />
                <p className="mt-3 text-sm text-hc-muted sm:text-base">
                  Muy pronto podrás apoyar a Hablemos Claro desde aquí. Gracias por tu interés y tu paciencia.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
