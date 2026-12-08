"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

import type { Poster } from "@/content/posters";

type PosterGalleryProps = {
  posters: Poster[];
};

/** Muestra el cartel activo, miniaturas si hay varios y una vista ampliada al pulsar. */
export function PosterGallery({ posters }: PosterGalleryProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  const active = posters[activeIdx];

  useEffect(() => {
    if (!isZoomed) return;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsZoomed(false);
      if (event.key === "ArrowRight") setActiveIdx((i) => (i + 1) % posters.length);
      if (event.key === "ArrowLeft") setActiveIdx((i) => (i - 1 + posters.length) % posters.length);
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [isZoomed, posters.length]);

  if (!active) return null;

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-full max-w-sm">
        {/* Halo de color detrás del cartel */}
        <div
          aria-hidden="true"
          className="absolute -inset-6 rounded-[2rem] bg-[radial-gradient(ellipse_at_center,rgba(241,191,0,0.22),transparent_70%)] blur-xl"
        />

        <button
          type="button"
          onClick={() => setIsZoomed(true)}
          aria-label={`Ampliar ${active.title}`}
          className="group relative block w-full -rotate-2 overflow-hidden rounded-hc-md border border-white/15 bg-black shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)] transition-all duration-700 ease-hc-out hover:rotate-0 hover:scale-[1.02] hover:border-hc-yellow/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hc-yellow focus-visible:ring-offset-4 focus-visible:ring-offset-black"
        >
          <Image
            key={active.id}
            src={active.src}
            alt={`${active.title} de Hablemos Claro con las cuestiones que defendemos`}
            width={active.width}
            height={active.height}
            className="h-auto w-full animate-fade-in"
            sizes="(min-width: 1024px) 384px, 90vw"
          />
          <span className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-center gap-2 bg-gradient-to-t from-black/90 to-transparent pb-4 pt-12 text-sm font-semibold text-hc-text opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="M21 21l-4.3-4.3M11 8v6M8 11h6" />
            </svg>
            Ver cartel completo
          </span>
        </button>

        {/* Transcripción accesible del cartel */}
        <ul className="sr-only">
          {active.statements.map((statement) => (
            <li key={statement}>{statement}</li>
          ))}
        </ul>
      </div>

      {posters.length > 1 && (
        <ul className="mt-8 flex flex-wrap justify-center gap-3" aria-label="Carteles">
          {posters.map((poster, idx) => (
            <li key={poster.id}>
              <button
                type="button"
                onClick={() => setActiveIdx(idx)}
                aria-label={`Mostrar ${poster.title}`}
                aria-pressed={idx === activeIdx}
                className={[
                  "relative block h-20 w-14 overflow-hidden rounded-md border transition-all duration-300 ease-hc-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hc-yellow",
                  idx === activeIdx
                    ? "border-hc-yellow opacity-100 shadow-hc-glow"
                    : "border-white/15 opacity-60 hover:-translate-y-0.5 hover:opacity-100"
                ].join(" ")}
              >
                <Image src={poster.src} alt="" fill className="object-cover" sizes="56px" />
              </button>
            </li>
          ))}
        </ul>
      )}

      {isZoomed && typeof document !== "undefined"
        ? createPortal(
            <div
              role="dialog"
              aria-modal="true"
              aria-label={active.title}
              className="fixed inset-0 z-[60] flex animate-fade-in items-center justify-center bg-black/85 p-4 backdrop-blur-md"
              onClick={() => setIsZoomed(false)}
            >
              <button
                type="button"
                onClick={() => setIsZoomed(false)}
                aria-label="Cerrar cartel"
                autoFocus
                className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-black/60 text-hc-text transition-colors hover:border-hc-yellow hover:text-hc-yellow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hc-yellow"
              >
                ✕
              </button>
              <div
                className="animate-pop-in"
                style={{
                  width: `min(92vw, calc(90svh * ${active.width / active.height}))`
                }}
                onClick={(event) => event.stopPropagation()}
              >
                <Image
                  src={active.src}
                  alt={`${active.title} de Hablemos Claro con las cuestiones que defendemos`}
                  width={active.width}
                  height={active.height}
                  className="h-auto w-full rounded-hc-md shadow-[0_30px_80px_rgba(0,0,0,0.8)]"
                  sizes="(min-width: 768px) 64svh, 92vw"
                />
              </div>
            </div>,
            document.body
          )
        : null}
    </div>
  );
}
