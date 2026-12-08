import { Button } from "@/shared/ui";
import { routes } from "@/shared/config";

export function HeroSection() {
  return (
    <section
      aria-label="Inicio"
      className="relative flex min-h-[calc(100svh-5rem)] items-center overflow-hidden bg-black sm:min-h-[680px] lg:min-h-[760px]"
    >
      {/* Imagen de fondo con un zoom lento al cargar */}
      <div
        aria-hidden="true"
        className="absolute inset-0 animate-slow-zoom"
        style={{
          backgroundImage: "url(/img/banner/banner.png)",
          backgroundSize: "cover",
          backgroundPosition: "center"
        }}
      />

      {/* Capas de oscurecimiento: lateral para el texto e inferior para fundir con la página */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/75 to-black/60 lg:via-black/60 lg:to-black/20"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-black to-transparent"
      />

      <div className="container relative z-10 py-20 sm:py-28 lg:py-32">
        <div className="max-w-2xl">
          <span className="hc-eyebrow animate-fade-up" style={{ animationDelay: "100ms" }}>
            Asociación cívica
          </span>

          <h1
            className="mt-6 animate-fade-up font-heading text-4xl leading-[1.08] text-hc-text sm:text-5xl lg:text-[4.25rem]"
            style={{
              animationDelay: "220ms",
              textShadow: "0 2px 24px rgba(0,0,0,0.6)"
            }}
          >
            Movilización civil por la <span className="text-hc-yellow">verdad</span>, la{" "}
            <span className="text-hc-yellow">justicia</span> y la{" "}
            <span className="text-hc-yellow">libertad</span> en España
          </h1>

          <p
            className="mt-6 max-w-xl animate-fade-up text-lg leading-relaxed text-hc-muted sm:text-xl"
            style={{ animationDelay: "360ms", textShadow: "0 1px 12px rgba(0,0,0,0.8)" }}
          >
            Fomentamos el pensamiento crítico frente a la manipulación y la censura. Impulsamos la
            participación ciudadana en defensa de los valores del pueblo español.
          </p>

          <div
            className="mt-10 flex animate-fade-up flex-col gap-3 sm:flex-row sm:items-center sm:gap-4"
            style={{ animationDelay: "500ms" }}
          >
            <Button href={routes.about} size="lg">
              Leer manifiesto
              <span aria-hidden="true" className="transition-transform duration-300 group-hover/btn:translate-x-1">
                →
              </span>
            </Button>
            <Button href={routes.contact} size="lg" variant="secondary">
              Quiero participar
            </Button>
          </div>
        </div>
      </div>

      {/* Indicador de scroll */}
      <a
        href="#manifiesto"
        aria-label="Bajar a la siguiente sección"
        className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 animate-fade-in sm:block"
        style={{ animationDelay: "1200ms" }}
      >
        <span className="flex h-11 w-7 justify-center rounded-full border-2 border-white/40 pt-2 transition-colors hover:border-hc-yellow">
          <span className="h-2 w-1 animate-scroll-dot rounded-full bg-hc-yellow" />
        </span>
      </a>
    </section>
  );
}
