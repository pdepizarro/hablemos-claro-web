"use client";

import Image from "next/image";

type CalendarSubscribeButtonProps = {
  cid: string;
  label: string;
};

function isMobileDevice(): boolean {
  return /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);
}

export function CalendarSubscribeButton({ cid, label }: CalendarSubscribeButtonProps) {
  const openSubscription = () => {
    const encodedCid = encodeURIComponent(cid);
    const calendarUrl = `https://calendar.google.com/calendar/u/0?cid=${encodedCid}`;

    if (!isMobileDevice()) {
      window.open(calendarUrl, "_blank", "noopener,noreferrer");
      return;
    }

    // Usamos el enlace universal oficial de Google Calendar:
    // si la app está instalada, el SO puede abrirla; si no, cae a la web.
    window.location.href = calendarUrl;
  };

  return (
    <button
      type="button"
      onClick={openSubscription}
      className="group inline-flex w-full items-center justify-center rounded-full border border-transparent bg-hc-yellow px-6 py-3.5 text-base font-semibold text-black shadow-hc-glow transition-all duration-300 ease-hc-out hover:-translate-y-0.5 hover:bg-hc-red hover:text-white hover:shadow-hc-glow-red active:scale-[0.98] sm:w-auto sm:px-8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hc-yellow focus-visible:ring-offset-2 focus-visible:ring-offset-black"
    >
      <span className="inline-flex items-center gap-2">
        <Image
          src="/img/icons/google_calendar.webp"
          alt=""
          width={22}
          height={22}
          className="h-[22px] w-[22px] rounded-sm bg-white p-px transition-transform duration-300 group-hover:scale-110"
          aria-hidden
        />
        {label}
      </span>
    </button>
  );
}
