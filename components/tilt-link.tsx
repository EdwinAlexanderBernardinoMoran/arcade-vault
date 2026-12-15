"use client";

import Link from "next/link";
import { useEffect, useRef, type ComponentProps } from "react";

type TiltLinkProps = Omit<
  ComponentProps<typeof Link>,
  "onMouseMove" | "onMouseLeave" | "ref"
>;

// Único fragmento interactivo de la tarjeta: inclina el enlace según el
// cursor. Los hijos se renderizan en el servidor y pasan como `children`.
export function TiltLink(props: Readonly<TiltLinkProps>) {
  const ref = useRef<HTMLAnchorElement>(null);
  const frame = useRef<number | null>(null);

  const cancelFrame = () => {
    if (frame.current !== null) cancelAnimationFrame(frame.current);
    frame.current = null;
  };

  // Evita que quede un frame pendiente si el componente se desmonta.
  useEffect(() => cancelFrame, []);

  const handleMouseMove = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const { clientX, clientY } = event;
    cancelFrame();
    // Una escritura al DOM por frame como máximo.
    frame.current = requestAnimationFrame(() => {
      const card = ref.current;
      if (!card) return;
      const bounds = card.getBoundingClientRect();
      // Posición del cursor respecto al centro de la tarjeta: de -0.5 a 0.5.
      const offsetX = (clientX - bounds.left) / bounds.width - 0.5;
      const offsetY = (clientY - bounds.top) / bounds.height - 0.5;
      card.style.transform = `translateY(-6px) rotateX(${-offsetY * 6}deg) rotateY(${offsetX * 8}deg)`;
    });
  };

  const handleMouseLeave = () => {
    cancelFrame();
    if (ref.current) ref.current.style.transform = "";
  };

  return (
    <Link
      {...props}
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    />
  );
}
