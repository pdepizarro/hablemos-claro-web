type SectionProps = {
  children: React.ReactNode;
  id?: string;
  className?: string;
  /** Equivalente a py-20/24 por defecto. */
  noPadding?: boolean;
};

export function Section({ children, id, className = "", noPadding = false }: SectionProps) {
  return (
    <section id={id} className={[noPadding ? "" : "py-20 sm:py-24", className].filter(Boolean).join(" ")}>
      {children}
    </section>
  );
}
