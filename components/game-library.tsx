"use client";

import { useState } from "react";
import { GameCard } from "@/components/game-card";
import { CATS, GAMES, type GameFilter } from "@/lib/games";

export function GameLibrary() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<GameFilter>("TODOS");

  // Valor derivado del estado: se calcula en el render, sin useMemo ni efectos.
  const term = query.trim().toLowerCase();
  const games = GAMES.filter(
    (game) =>
      (category === "TODOS" || game.cat === category) &&
      game.title.toLowerCase().includes(term),
  );

  return (
    <>
      <div className="av-filters">
        <div className="av-search">
          <span className="ico" aria-hidden="true">
            ⌕
          </span>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Buscar un juego por nombre…"
            aria-label="Buscar un juego por nombre"
          />
        </div>
        <div className="av-chips">
          {CATS.map((filter) => (
            <button
              key={filter}
              type="button"
              className={filter === category ? "chip active" : "chip"}
              aria-pressed={filter === category}
              onClick={() => setCategory(filter)}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      <div className="av-grid">
        {games.map((game) => (
          <GameCard key={game.id} game={game} />
        ))}
        {games.length === 0 && (
          <div className="col-span-full px-4 py-20 text-center text-ink-faint">
            <div className="pixel mb-3 text-sm text-magenta">
              NO HAY RESULTADOS
            </div>
            <div>Intenta otra búsqueda o categoría.</div>
          </div>
        )}
      </div>
    </>
  );
}
