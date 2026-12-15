"use client";

import { useRef, type MouseEvent, type ReactNode } from "react";

// Único cliente del efecto: expone la inclinación como variables CSS
// (--tilt-x / --tilt-y) que `.card:hover` consume en globals.css.
// El contenido (`children`) sigue siendo un Server Component.
export function TiltCard({ children }: { readonly children: ReactNode }) {
  const frame = useRef(0);

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const target = event.currentTarget;
    const { clientX, clientY } = event;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      const bounds = target.getBoundingClientRect();
      // Posición del cursor respecto al centro: de -0.5 a 0.5.
      const offsetX = (clientX - bounds.left) / bounds.width - 0.5;
      const offsetY = (clientY - bounds.top) / bounds.height - 0.5;
      target.style.setProperty("--tilt-x", `${-offsetY * 6}deg`);
      target.style.setProperty("--tilt-y", `${offsetX * 8}deg`);
    });
  };

  const handleMouseLeave = (event: MouseEvent<HTMLDivElement>) => {
    cancelAnimationFrame(frame.current);
    event.currentTarget.style.removeProperty("--tilt-x");
    event.currentTarget.style.removeProperty("--tilt-y");
  };

  return (
    <div
      className="flex *:flex-1"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {children}
    </div>
  );
}
