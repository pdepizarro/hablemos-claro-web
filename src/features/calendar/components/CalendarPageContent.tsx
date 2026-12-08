import { Highlight, Reveal, Section, SectionTitle } from "@/shared/ui";
import { getCalendarEvents } from "../lib/calendar-events";
import { CalendarSubscribeButton } from "./CalendarSubscribeButton";
import { EmailNotificationHelpDialog } from "./EmailNotificationHelpDialog";
import { EventsCalendar } from "./EventsCalendar";

const manifestacionesCalendarId =
  process.env["NEXT_PUBLIC_GOOGLE_CALENDAR_ID"] ?? "asociacionhablemosclaro@gmail.com";
const manifestacionesCalendarCid =
  process.env["NEXT_PUBLIC_GOOGLE_CALENDAR_CID"] ??
  "YXNvY2lhY2lvbmhhYmxlbW9zY2xhcm9AZ21haWwuY29t";

const hablemosClaroCalendarId =
  process.env["NEXT_PUBLIC_GOOGLE_CALENDAR_2_ID"] ??
  "e1f6e58ae5904699245611a177b9d20b3fbe90b2fcaeca5bb9719efbb8da3bc6@group.calendar.google.com";
const hablemosClaroCalendarCid =
  process.env["NEXT_PUBLIC_GOOGLE_CALENDAR_2_CID"] ??
  "ZTFmNmU1OGFlNTkwNDY5OTI0NTYxMWExNzdiOWQyMGIzZmJlOTBiMmZjYWVjYTViYjk3MTllZmJiOGRhM2JjNkBncm91cC5jYWxlbmRhci5nb29nbGUuY29t";

const madridDayFormatter = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Europe/Madrid",
  year: "numeric",
  month: "2-digit",
  day: "2-digit"
});

export async function CalendarPageContent() {
  const { events, hasError } = await getCalendarEvents([
    { id: manifestacionesCalendarId, source: "manifestaciones" },
    { id: hablemosClaroCalendarId, source: "hablemos" }
  ]);
  const todayIso = madridDayFormatter.format(new Date());

  return (
    <Section>
      <div className="container">
        <div className="mx-auto max-w-6xl space-y-8">
          <div className="animate-fade-up text-center">
            <SectionTitle as="h1" eyebrow="Agenda">
              <Highlight>Calendario</Highlight>
            </SectionTitle>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-hc-muted">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 backdrop-blur-sm">
              <span className="h-2.5 w-2.5 rounded-full bg-hc-red shadow-[0_0_10px_rgba(170,21,27,0.9)]" aria-hidden />
              Manifestaciones
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 backdrop-blur-sm">
              <span className="h-2.5 w-2.5 rounded-full bg-hc-yellow shadow-[0_0_10px_rgba(241,191,0,0.8)]" aria-hidden />
              Eventos de Hablemos Claro
            </span>
          </div>

          <div className="animate-fade-up overflow-hidden rounded-hc-lg border border-white/10 bg-gradient-to-b from-white/[0.05] to-white/[0.015] shadow-hc-card backdrop-blur-md [animation-delay:150ms]">
            <EventsCalendar events={events} todayIso={todayIso} hasError={hasError} />
          </div>

          <Reveal className="rounded-hc-lg border border-white/10 bg-white/[0.03] p-6 text-center sm:p-10">
            <h2 className="font-heading text-2xl text-hc-text sm:text-3xl">
              No te pierdas <Highlight>ningún evento</Highlight>
            </h2>
            <div className="mx-auto mt-4 mb-8 h-px w-16 bg-hc-yellow/50" aria-hidden="true" />
            <div className="flex flex-col items-center gap-3 sm:flex-row sm:items-center sm:justify-center sm:gap-4">
              <CalendarSubscribeButton
                cid={manifestacionesCalendarCid}
                label="Añadir calendario de manifestaciones"
              />
              <CalendarSubscribeButton
                cid={hablemosClaroCalendarCid}
                label="Añadir calendario de Hablemos Claro"
              />
            </div>
            <div className="mt-5 flex justify-center">
              <EmailNotificationHelpDialog associationName="Hablemos Claro" />
            </div>

            <p className="mx-auto mt-8 max-w-2xl text-sm text-hc-muted">
              Te suscribirás con permisos de <strong className="text-hc-text">solo lectura</strong>:
              podrás ver todos los eventos, pero no editarlos ni crear nuevos.
            </p>

            <p className="mx-auto mt-2 max-w-2xl text-sm text-hc-muted">
              Los próximos eventos se actualizarán automáticamente en tu Google Calendar. Las
              notificaciones por correo dependen de tu configuración personal en Google Calendar.
            </p>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
