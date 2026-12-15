import { Suspense } from "react";
import { HallOfFame } from "@/components/hall-of-fame";
import { GAMES, getGameById } from "@/lib/games";

// `searchParams` (?juego=id) es un dato de petición: se lee dentro de
// <Suspense> para mantener un shell estático (cacheComponents).
export default function HallPage({ searchParams }: PageProps<"/salon">) {
  return (
    <Suspense fallback={<HallFallback />}>
      <Hall searchParams={searchParams} />
    </Suspense>
  );
}

function HallFallback() {
  return (
    <div className="av-hall" aria-busy="true">
      <div className="pixel text-[11px] tracking-[0.18em] text-ink-faint">
        CARGANDO<span className="blink">_</span>
      </div>
    </div>
  );
}

async function Hall({
  searchParams,
}: {
  readonly searchParams: PageProps<"/salon">["searchParams"];
}) {
  const { juego } = await searchParams;
  // Un id inválido o ausente cae al primer juego, como antes.
  const game = getGameById(typeof juego === "string" ? juego : undefined) ?? GAMES[0];
  return <HallOfFame game={game} />;
}
