import Image from "next/image";

import { posters } from "@/content/posters";
import { Highlight, Reveal, Section, SectionTitle } from "@/shared/ui";

import { PosterGallery } from "./PosterGallery";

const steps = [
  {
    label: "Hablamos",
    text: "Salimos a la calle con nuestro cartel y abrimos el debate a cualquiera que quiera pararse a conversar.",
    src: "/img/help/1.png",
    alt: "Tres personas debatiendo"
  },
  {
    label: "Reflexionamos",
    text: "Exponemos lo que defendemos sin rodeos y escuchamos cada argumento. De esta forma podemos reflexionar y construir consciencia social.",
    src: "/img/help/2.png",
    alt: "Persona leyendo y reflexionando"
  },
  {
    label: "Actuamos",
    text: "Facilitamos herramientas de coordinación y participamos en las manifestaciones que se alinean con los intereses nacionales.",
    src: "/img/help/3.png",
    alt: "Personas tomando acción conjunta"
  }
];

export function ManifestoPreviewSection() {
  return (
    <Section id="manifiesto" className="relative overflow-clip">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/2 hidden h-[600px] w-[600px] -translate-y-1/2 translate-x-1/3 rounded-full lg:block bg-[radial-gradient(circle,rgba(170,21,27,0.14),transparent_65%)]"
      />

      <div className="container relative">
        <div className="grid items-center gap-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          {/* Texto y pasos */}
          <div>
            <Reveal>
              <SectionTitle eyebrow="Debates a pie de calle" align="left">
                <Highlight>¿Cómo lo hacemos?</Highlight>
              </SectionTitle>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-hc-muted">
                Montamos nuestro cartel en plazas y calles de toda España. En él exponemos, sin
                rodeos, las cuestiones que defendemos como asociación, y cualquiera que pase puede
                pararse a debatirlas con nosotros, con respeto y con argumentos.
              </p>
            </Reveal>

            <ol className="mt-10 space-y-4">
              {steps.map(({ label, text, src, alt }, idx) => (
                <Reveal as="li" key={label} delay={idx * 120}>
                  <div className="group flex items-center gap-4 rounded-hc-lg border border-white/10 bg-white/[0.03] p-3 pr-5 transition-all duration-500 ease-hc-out hover:-translate-y-0.5 hover:border-hc-yellow/40 hover:bg-white/[0.05] sm:gap-5">
                    <div className="relative h-20 w-16 shrink-0 overflow-hidden rounded-hc-md sm:h-24 sm:w-20">
                      <Image
                        src={src}
                        alt={alt}
                        fill
                        className="object-cover transition-transform duration-700 ease-hc-out group-hover:scale-110"
                        sizes="80px"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="flex items-baseline gap-3">
                        <span className="font-heading text-sm text-hc-yellow/70" aria-hidden="true">
                          0{idx + 1}
                        </span>
                        <span className="font-heading text-xl text-hc-text sm:text-2xl">{label}</span>
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-hc-muted">{text}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </ol>

            <Reveal delay={360}>
              <p className="mt-6 flex items-start gap-3 text-xs leading-relaxed text-hc-muted/80">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="mt-0.5 h-4 w-4 shrink-0 text-hc-yellow/80"
                >
                  <path d="M3 7h3l2-3h8l2 3h3v13H3z" />
                  <circle cx="12" cy="13" r="4" />
                </svg>
                Grabamos audio y vídeo de los debates para su documentación y difusión. La
                participación es siempre voluntaria.
              </p>
            </Reveal>
          </div>

          {/* Cartel */}
          <Reveal delay={150}>
            <PosterGallery posters={posters} />
            <p className="mt-8 text-center text-xs font-semibold uppercase tracking-[0.28em] text-hc-muted">
              {posters.length > 1 ? "Nuestros carteles" : "Nuestro cartel"}
            </p>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
