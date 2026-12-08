import { Section } from "@/shared/ui";

import { ContactForm } from "./ContactForm";

export function ContactPageContent() {
  return (
    <Section>
      <div className="container">
        <div className="mx-auto max-w-4xl">
          <header className="mb-10 flex flex-col items-center text-center sm:mb-12">
            <span className="hc-eyebrow mb-4">Contacto</span>
            <h1 className="font-heading text-4xl text-hc-text sm:text-5xl lg:text-6xl">Escríbenos</h1>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-hc-muted sm:text-lg">
              Si quieres colaborar, proponer iniciativas o trasladar cualquier consulta, estaremos
              encantados de escucharte.
            </p>
          </header>

          <div className="rounded-hc-lg border border-white/10 bg-gradient-to-b from-white/[0.05] to-white/[0.02] p-5 shadow-hc-card backdrop-blur-md sm:p-10">
            <ContactForm />
          </div>
        </div>
      </div>
    </Section>
  );
}
