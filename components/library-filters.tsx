"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { CATS, libraryHref, type GameFilter } from "@/lib/games";

const SEARCH_DEBOUNCE_MS = 250;

interface LibraryFiltersProps {
  // Valores actuales de la URL, resueltos en el servidor.
  readonly query: string;
  readonly category: GameFilter;
}

// La URL es la fuente de verdad (?q=...&cat=...): el filtrado ocurre en el
// servidor. Aquí solo se mantiene el texto del input mientras se escribe y se
// sincroniza con la URL tras una pausa, sin añadir entradas al historial.
export function LibraryFilters({ query, category }: LibraryFiltersProps) {
  const router = useRouter();
  const [text, setText] = useState(query);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  const handleChange = (value: string) => {
    setText(value);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      router.replace(libraryHref({ query: value, category }), {
        scroll: false,
      });
    }, SEARCH_DEBOUNCE_MS);
  };

  return (
    <div className="av-filters">
      <div className="av-search">
        <span className="ico" aria-hidden="true">
          ⌕
        </span>
        <input
          type="search"
          value={text}
          onChange={(event) => handleChange(event.target.value)}
          placeholder="Buscar un juego por nombre…"
          aria-label="Buscar un juego por nombre"
        />
      </div>
      <nav className="av-chips" aria-label="Categorías">
        {CATS.map((filter) => (
          <Link
            key={filter}
            href={libraryHref({ query: text, category: filter })}
            replace
            scroll={false}
            className={filter === category ? "chip active" : "chip"}
            aria-current={filter === category ? "true" : undefined}
          >
            {filter}
          </Link>
        ))}
      </nav>
    </div>
  );
}
