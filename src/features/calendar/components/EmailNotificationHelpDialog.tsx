"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

type EmailNotificationHelpDialogProps = {
  associationName: string;
};

export function EmailNotificationHelpDialog({ associationName }: EmailNotificationHelpDialogProps) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="group inline-flex items-center justify-center gap-3 rounded-full border border-white/15 bg-white/[0.04] px-5 py-2.5 text-center transition-all duration-300 ease-hc-out hover:border-hc-yellow/60 hover:bg-hc-yellow/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hc-yellow"
      >
        <Image
          src="/img/icons/bell_notification.svg"
          alt=""
          width={28}
          height={28}
          className="h-6 w-6 shrink-0 origin-top transition-transform duration-300 group-hover:rotate-12"
          aria-hidden
        />
        <span className="text-sm font-semibold text-hc-yellow">
          Activa las notificaciones por email
        </span>
      </button>

      {isOpen && typeof document !== "undefined"
        ? createPortal(
            <div
              className="fixed inset-0 z-50 flex animate-fade-in items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
              onClick={() => setIsOpen(false)}
              role="dialog"
              aria-modal="true"
              aria-labelledby="email-help-title"
            >
              <div
                className="relative w-full max-w-2xl animate-pop-in text-left rounded-hc-lg border border-white/10 bg-[#0b0b0b] p-5 shadow-[0_30px_80px_rgba(0,0,0,0.7)] sm:p-8"
                onClick={(event) => event.stopPropagation()}
              >
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full text-hc-muted transition-colors hover:bg-white/10 hover:text-hc-yellow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hc-yellow"
                  aria-label="Cerrar"
                >
                  ✕
                </button>

                <h3
                  id="email-help-title"
                  className="pr-10 font-heading text-2xl text-hc-yellow sm:text-3xl"
                >
                  Cómo recibir avisos por email
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-hc-muted sm:text-base">
                  Para que te llegue un correo cada vez que publiquemos un nuevo evento, sigue estos
                  pasos:
                </p>

                <ol className="mt-5 space-y-3 text-sm leading-relaxed text-hc-text [counter-reset:step] sm:text-base">
                  <li className="relative pl-10 [counter-increment:step] before:absolute before:left-0 before:top-0 before:flex before:h-7 before:w-7 before:items-center before:justify-center before:rounded-full before:border before:border-hc-yellow/40 before:text-xs before:font-semibold before:text-hc-yellow before:content-[counter(step)]">
                    Abre Google Calendar en tu ordenador o móvil.
                  </li>
                  <li className="relative pl-10 [counter-increment:step] before:absolute before:left-0 before:top-0 before:flex before:h-7 before:w-7 before:items-center before:justify-center before:rounded-full before:border before:border-hc-yellow/40 before:text-xs before:font-semibold before:text-hc-yellow before:content-[counter(step)]">
                    En el lado izquierdo, busca el calendario de {associationName} y haz clic en los
                    tres puntitos.
                  </li>
                  <li className="relative pl-10 [counter-increment:step] before:absolute before:left-0 before:top-0 before:flex before:h-7 before:w-7 before:items-center before:justify-center before:rounded-full before:border before:border-hc-yellow/40 before:text-xs before:font-semibold before:text-hc-yellow before:content-[counter(step)]">
                    Selecciona “Configuración”.
                  </li>
                  <li className="relative pl-10 [counter-increment:step] before:absolute before:left-0 before:top-0 before:flex before:h-7 before:w-7 before:items-center before:justify-center before:rounded-full before:border before:border-hc-yellow/40 before:text-xs before:font-semibold before:text-hc-yellow before:content-[counter(step)]">
                    Baja hasta la sección “Otras notificaciones”.
                  </li>
                  <li className="relative pl-10 [counter-increment:step] before:absolute before:left-0 before:top-0 before:flex before:h-7 before:w-7 before:items-center before:justify-center before:rounded-full before:border before:border-hc-yellow/40 before:text-xs before:font-semibold before:text-hc-yellow before:content-[counter(step)]">
                    En “Nuevos eventos” elige la opción “Correo electrónico”.
                  </li>
                  <li className="relative pl-10 [counter-increment:step] before:absolute before:left-0 before:top-0 before:flex before:h-7 before:w-7 before:items-center before:justify-center before:rounded-full before:border before:border-hc-yellow/40 before:text-xs before:font-semibold before:text-hc-yellow before:content-[counter(step)]">
                    (Opcional) También puedes activar “Eventos modificados” y “Eventos cancelados”.
                  </li>
                </ol>

                <p className="mt-6 rounded-hc-md border border-hc-yellow/20 bg-hc-yellow/[0.06] p-4 text-sm leading-relaxed text-hc-muted">
                  Una vez hecho esto, recibirás un email automáticamente cada vez que se publique un
                  nuevo evento.
                </p>
              </div>
            </div>,
            document.body
          )
        : null}
    </>
  );
}
