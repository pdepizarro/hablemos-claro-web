import { Button, Reveal, SectionTitle } from "@/shared/ui";
import { routes } from "@/shared/config";

const areas = ["Calle", "Comunicación", "Contenido", "Logística"];

export function VolunteerSection() {
  return (
    <section
      id="voluntariado"
      className="relative overflow-hidden"
      style={{
        backgroundImage: "url(/img/about/contact_us_banner.png)",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "scroll"
      }}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-black via-black/55 to-black"
      />

      <div className="container relative z-10 py-24 sm:py-32">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Zona de vídeo: aún sin URL, se muestra el reproductor inactivo */}
          <Reveal className="flex flex-col items-center gap-4">
            <div
              role="img"
              aria-label="Vídeo de presentación: próximamente"
              className="relative flex h-28 w-28 cursor-not-allowed items-center justify-center"
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 animate-pulse-ring rounded-full border-2 border-hc-yellow/60"
              />
              <span
                aria-hidden="true"
                className="absolute inset-0 animate-pulse-ring rounded-full border-2 border-hc-yellow/40 [animation-delay:1.1s]"
              />
              <span className="relative flex h-full w-full items-center justify-center rounded-full border border-hc-yellow/60 bg-black/60 text-hc-yellow backdrop-blur-md">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="ml-1 h-10 w-10"
                  aria-hidden="true"
                >
                  <path d="M8 5v14l11-7z" />
                </svg>
              </span>
            </div>
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-hc-muted">
              Vídeo próximamente
            </span>
          </Reveal>

          {/* Texto */}
          <Reveal delay={120}>
            <div className="hc-glass rounded-hc-lg p-6 shadow-hc-card sm:p-10">
              <SectionTitle as="h2" align="left" eyebrow="Espacio de voluntarios">
                Comprométete
              </SectionTitle>
              <p className="mt-6 leading-relaxed text-hc-text/90">
                Si quieres realizar activismo por España desde la responsabilidad y el respeto, este
                es tu lugar. Necesitamos personas preparadas para comunicar, organizar y movilizar.
              </p>
              <p className="mt-4 leading-relaxed text-hc-muted">
                Puedes participar en equipos de calle, comunicación, producción de contenido y apoyo
                logístico. Tu tiempo y tu voz son claves para impulsar una alternativa firme y
                constructiva.
              </p>

              <ul className="mt-6 flex flex-wrap gap-2" aria-label="Áreas de participación">
                {areas.map((area) => (
                  <li
                    key={area}
                    className="rounded-full border border-white/15 bg-black/30 px-3 py-1 text-xs font-semibold text-hc-text/80"
                  >
                    {area}
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <Button href={routes.contact} variant="secondary">
                  Quiero ser voluntario
                  <span aria-hidden="true" className="transition-transform duration-300 group-hover/btn:translate-x-1">
                    →
                  </span>
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
