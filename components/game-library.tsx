import { GameCard } from "@/components/game-card";
import { LibraryFilters } from "@/components/library-filters";
import { GAMES, filterGames, type LibraryFilters as Filters } from "@/lib/games";

// Server Component: filtra en el servidor según la URL y solo delega al
// cliente el input de búsqueda.
export function GameLibrary({ query, category }: Readonly<Filters>) {
  const games = filterGames(GAMES, { query, category });

  return (
    <>
      <LibraryFilters query={query} category={category} />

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
