"use client";

import { useEffect, useRef, type ReactNode } from "react";

// Sección que aparece al entrar en pantalla. La clase `.reveal` (que oculta)
// se añade solo tras montar: sin JavaScript el contenido queda visible.
// `as="div"` y `decorative` sirven para adornos que los lectores de pantalla
// deben ignorar (p. ej. el divisor de píxeles).
export function Reveal({
  id,
  className,
  as: Tag = "section",
  decorative = false,
  children,
}: {
  readonly id?: string;
  readonly className: string;
  readonly as?: "section" | "div";
  readonly decorative?: boolean;
  readonly children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    element.classList.add("reveal");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        element.classList.add("in");
        observer.disconnect();
      },
      { threshold: 0.12 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      id={id}
      className={className}
      aria-hidden={decorative || undefined}
    >
      {children}
    </Tag>
  );
}
