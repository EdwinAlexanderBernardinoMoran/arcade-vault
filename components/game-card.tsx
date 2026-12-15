"use client";

import Link from "next/link";
import { useRef } from "react";
import type { Game, GameColor } from "@/lib/games";

// El prototipo solo da variante propia al magenta y al amarillo.
const BTN_CLASS: Record<GameColor, string> = {
  cyan: "btn",
  green: "btn",
  magenta: "btn magenta",
  yellow: "btn yellow",
};

export function GameCard({ game }: { readonly game: Game }) {
  const tiltRef = useRef<HTMLAnchorElement>(null);
  const href = `/juegos/${game.id}`;

  const handleMouseMove = (event: React.MouseEvent<HTMLAnchorElement>) => {
    const card = tiltRef.current;
    if (!card) return;
    const bounds = card.getBoundingClientRect();
    // Posición del cursor respecto al centro de la tarjeta: de -0.5 a 0.5.
    const offsetX = (event.clientX - bounds.left) / bounds.width - 0.5;
    const offsetY = (event.clientY - bounds.top) / bounds.height - 0.5;
    card.style.transform = `translateY(-6px) rotateX(${-offsetY * 6}deg) rotateY(${offsetX * 8}deg)`;
  };

  const handleMouseLeave = () => {
    const card = tiltRef.current;
    if (card) card.style.transform = "";
  };

  return (
    <Link
      href={href}
      ref={tiltRef}
      className="card"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      aria-label={`Jugar ${game.title}`}
    >
      <div className="cover">
        <div className={`cover-bg ${game.cover}`} aria-hidden="true" />
        <div className="label">{game.cat}</div>
      </div>
      <div className="meta">
        <div className="title">{game.title}</div>
        <div className="desc">{game.short}</div>
        <div className="row">
          <div className="score-badge">
            <span>MEJOR PUNTUACIÓN</span>
            <b>{game.best.toLocaleString("es-ES")}</b>
          </div>
          <span className={BTN_CLASS[game.color]}>JUGAR</span>
        </div>
      </div>
    </Link>
  );
}
