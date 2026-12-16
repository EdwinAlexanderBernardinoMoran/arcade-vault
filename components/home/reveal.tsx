"use client";

import { useEffect, useRef, type ReactNode } from "react";

// Sección que aparece al entrar en pantalla. La clase `.reveal` (que oculta)
// se añade solo tras montar: sin JavaScript el contenido queda visible.
export function Reveal({
  id,
  className,
  children,
}: {
  readonly id?: string;
  readonly className: string;
  readonly children: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);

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
    <section ref={ref} id={id} className={className}>
      {children}
    </section>
  );
}
