"use client";

import { useEffect, useRef, useState } from "react";

type RevealProps = {
  children: React.ReactNode;
  /** Retardo en ms para escalonar varios elementos. */
  delay?: number;
  className?: string;
  as?: "div" | "li" | "section" | "header";
};

/**
 * Hace aparecer su contenido con un fundido suave cuando entra en pantalla.
 * Respeta `prefers-reduced-motion` (vía CSS) y no oculta nada si no hay JS.
 */
export function Reveal({ children, delay = 0, className = "", as: Tag = "div" }: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.12 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      ref={ref as any}
      data-visible={visible}
      className={["hc-reveal", className].filter(Boolean).join(" ")}
      style={{ "--hc-delay": `${delay}ms` } as React.CSSProperties}
    >
      {children}
    </Tag>
  );
}
