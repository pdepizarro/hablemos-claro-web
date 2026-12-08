import { readFile } from "node:fs/promises";
import { join } from "node:path";

import { ImageResponse } from "next/og";

import { siteConfig } from "@/shared/config";

/**
 * Imagen que muestran WhatsApp, Telegram, X, Facebook, LinkedIn… al compartir
 * cualquier página de la web. Next la genera en el build y añade las etiquetas
 * og:image / twitter:image automáticamente.
 */
export const alt = "Hablemos Claro — Asociación cívica";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const logo = await readFile(join(process.cwd(), "public/img/components/logo_hablemos_claro.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;
  const domain = new URL(siteConfig.url).hostname.replace(/^www\./, "");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background:
            "radial-gradient(circle at 50% 45%, rgba(241,191,0,0.28) 0%, rgba(170,21,27,0.18) 38%, #000000 72%)",
          backgroundColor: "#000000",
          position: "relative"
        }}
      >
        {/* El logo tiene margen transparente: se recorta con un marco algo más pequeño */}
        <div
          style={{
            display: "flex",
            width: 760,
            height: 470,
            alignItems: "center",
            justifyContent: "center",
            overflow: "hidden"
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logoSrc} width={760} height={760} alt="" />
        </div>

        <div
          style={{
            display: "flex",
            marginTop: 8,
            fontSize: 34,
            letterSpacing: 2,
            color: "#FAFAFA",
            opacity: 0.85
          }}
        >
          {domain}
        </div>

        {/* Franja con los colores de la bandera */}
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, display: "flex", height: 14 }}>
          <div style={{ flex: 1, backgroundColor: "#AA151B" }} />
          <div style={{ flex: 2, backgroundColor: "#F1BF00" }} />
          <div style={{ flex: 1, backgroundColor: "#AA151B" }} />
        </div>
      </div>
    ),
    size
  );
}
