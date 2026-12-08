import Image from "next/image";

import { Highlight, Reveal, Section, SectionTitle } from "@/shared/ui";

const cards = [
  { label: "Hablamos", src: "/img/help/1.png", alt: "Tres personas debatiendo" },
  { label: "Reflexionamos", src: "/img/help/2.png", alt: "Persona leyendo y reflexionando" },
  { label: "Actuamos", src: "/img/help/3.png", alt: "Personas tomando acción conjunta" }
];

export function ManifestoPreviewSection() {
  return (
    <Section id="manifiesto">
      <div className="container">
        <Reveal className="mb-12 text-center sm:mb-16">
          <SectionTitle eyebrow="Nuestro método">
            <Highlight>¿Cómo lo hacemos?</Highlight>
          </SectionTitle>
        </Reveal>

        <ul className="grid grid-cols-3 gap-3 sm:gap-6 lg:gap-8">
          {cards.map(({ label, src, alt }, idx) => (
            <Reveal as="li" key={label} delay={idx * 140} className="min-w-0">
              <div className="group relative aspect-[2/3] w-full overflow-hidden rounded-hc-lg border border-white/10 bg-white/[0.03] shadow-hc-card transition-all duration-500 ease-hc-out hover:-translate-y-1.5 hover:border-hc-yellow/50">
                <Image
                  src={src}
                  alt={alt}
                  fill
                  className="object-cover transition-transform duration-700 ease-hc-out group-hover:scale-105"
                  sizes="(min-width: 1024px) 26vw, (min-width: 640px) 28vw, 30vw"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent"
                />

                <span
                  aria-hidden="true"
                  className="absolute left-2 top-2 font-heading text-sm text-white/70 sm:left-4 sm:top-4 sm:text-lg"
                >
                  0{idx + 1}
                </span>

                <div className="absolute inset-x-0 bottom-0 p-2 sm:p-5 lg:p-6">
                  <span className="block truncate font-heading text-[0.68rem] leading-tight min-[400px]:text-[0.8rem] text-hc-text sm:text-2xl lg:text-3xl">
                    {label}
                  </span>
                  <span
                    aria-hidden="true"
                    className="mt-2 block h-[3px] w-6 rounded-full bg-hc-yellow transition-all duration-500 ease-hc-out group-hover:w-12 sm:mt-3 sm:w-10 sm:group-hover:w-20"
                  />
                </div>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </Section>
  );
}
