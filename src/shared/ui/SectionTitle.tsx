type HeadingLevel = "h1" | "h2" | "h3" | "h4";

type SectionTitleProps = {
  /** Texto del título. Puede incluir una parte que se resalta. */
  children: React.ReactNode;
  as?: HeadingLevel;
  /** Clases adicionales para el título. */
  className?: string;
  /** Alineación del título. */
  align?: "left" | "center";
  /** Texto corto en mayúsculas que aparece encima del título. */
  eyebrow?: string;
};

const sizes: Record<HeadingLevel, string> = {
  h1: "text-4xl sm:text-5xl lg:text-6xl",
  h2: "text-3xl sm:text-4xl lg:text-5xl",
  h3: "text-2xl sm:text-3xl",
  h4: "text-xl sm:text-2xl"
};

export function SectionTitle({
  children,
  as: Tag = "h2",
  className = "",
  align = "center",
  eyebrow
}: SectionTitleProps) {
  const heading = (
    <Tag
      className={[
        "font-heading font-bold leading-tight text-hc-text",
        sizes[Tag],
        align === "center" ? "text-center" : "text-left",
        className
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </Tag>
  );

  if (!eyebrow) return heading;

  return (
    <div className={align === "center" ? "flex flex-col items-center" : "flex flex-col items-start"}>
      <span className="hc-eyebrow mb-4">{eyebrow}</span>
      {heading}
    </div>
  );
}

/**
 * Envuelve texto para que aparezca en color amarillo acento.
 * Uso: <SectionTitle>Texto <Highlight>resaltado</Highlight></SectionTitle>
 */
export function Highlight({ children }: { children: React.ReactNode }) {
  return <span className="text-hc-yellow">{children}</span>;
}
