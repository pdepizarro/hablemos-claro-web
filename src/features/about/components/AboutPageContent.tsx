import { Reveal, Section } from "@/shared/ui";

import { CollaboratorsSection } from "./CollaboratorsSection";
import { MembersSection } from "./MembersSection";

const paragraphs = [
  "Hablemos Claro nace para despertar el sentido crítico de la población de España, poniendo sobre la mesa las cuestiones que comprometen nuestra soberanía, seguridad y bienestar en un ejercicio de nuestro derecho de libertad de expresión.",
  "Las cuestiones que deben ser abordadas son inevitablemente incómodas para una sociedad polarizada a beneficio de intereses políticos. Es necesario encontrar vías comunicativas por las cuales discutamos, a todos los niveles, las decisiones colectivas y sus consecuencias reales.",
  "Frente a la observación de múltiples evidencias que reflejan el malestar de la España actual, debemos aceptar que, ya sea por aquello que promovemos por convicción, por aquello que impedimos con nuestra oposición o, sobre todo, por aquello que permitimos con nuestra pasividad, todos somos responsables de las consecuencias que terminan, inevitablemente, repercutiendo tanto en la calidad de nuestra vida como en el futuro de nuestra nación.",
  "Tenemos, por tanto, el deber de verificar que nuestras convicciones se basen en la razón, que aquello que rechazamos no obedece a intereses ajenos que se benefician de nuestro engaño o que nuestra pasividad no suceda en nuestro perjuicio.",
  "La creación y defensa de los espacios de debate que tienen como fin influenciar las decisiones políticas del Gobierno constituirá la prioridad fundamental de Hablemos Claro. Cualquier mecanismo de censura será confrontado frontalmente, y también se realizará la labor de coordinación de la sociedad civil pertinente para ejercer aquello que, muy acertadamente, ya queda recogido en el artículo 30 de la Constitución española:"
];

export function AboutPageContent() {
  return (
    <>
      <Section className="relative overflow-hidden">
        {/* Halo de color detrás del título */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(ellipse_at_top,rgba(241,191,0,0.12),transparent_65%)]"
        />

        <div className="container relative">
          <header className="mx-auto flex max-w-3xl flex-col items-center text-center">
            <span className="hc-eyebrow animate-fade-up" style={{ animationDelay: "80ms" }}>
              Quiénes somos
            </span>
            <h1
              className="mt-5 animate-fade-up font-heading text-5xl text-hc-yellow sm:text-6xl lg:text-7xl"
              style={{ animationDelay: "180ms" }}
            >
              Manifiesto
            </h1>
            <div
              aria-hidden="true"
              className="hc-flag-stripe mt-8 h-1 w-24 animate-fade-up rounded-full"
              style={{ animationDelay: "280ms" }}
            />
          </header>

          <article className="mx-auto mt-14 max-w-2xl sm:mt-20">
            <div className="space-y-7 text-[1.0625rem] leading-[1.85] text-hc-muted sm:text-lg sm:leading-[1.9]">
              {paragraphs.map((text, idx) => (
                <Reveal key={idx} delay={idx === 0 ? 350 : 0}>
                  <p
                    className={
                      idx === 0
                        ? "text-hc-text first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-heading first-letter:text-[4.5rem] first-letter:leading-[0.8] first-letter:text-hc-yellow sm:first-letter:text-[5.25rem]"
                        : undefined
                    }
                  >
                    {text}
                  </p>
                </Reveal>
              ))}
            </div>

            <Reveal className="mt-12">
              <figure className="relative overflow-hidden rounded-hc-lg border border-white/10 bg-gradient-to-br from-hc-red/25 via-[#140b0b] to-black px-6 py-10 text-center shadow-hc-card sm:px-12 sm:py-14">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-6 left-4 select-none font-heading text-[9rem] leading-none text-hc-yellow/15 sm:left-8"
                >
                  “
                </span>
                <div aria-hidden="true" className="hc-flag-stripe absolute inset-x-0 top-0 h-1" />
                <blockquote
                  cite="https://www.boe.es/eli/es/c/1978/12/27/(1)"
                  className="relative font-heading text-2xl leading-snug text-[#FFE48A] sm:text-3xl"
                >
                  Los españoles tienen el derecho y el deber de defender a España.
                </blockquote>
                <figcaption className="relative mt-5 text-xs font-semibold uppercase tracking-[0.28em] text-hc-muted">
                  Artículo 30 · Constitución española
                </figcaption>
              </figure>
            </Reveal>

            <Reveal className="mt-10 flex items-center justify-end gap-4">
              <span aria-hidden="true" className="h-px w-12 bg-hc-yellow/50" />
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-hc-muted">
                Asociación Hablemos Claro
              </p>
            </Reveal>
          </article>
        </div>
      </Section>

      <div aria-hidden="true" className="container">
        <div className="h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
      </div>

      <MembersSection />
      <CollaboratorsSection />
    </>
  );
}
