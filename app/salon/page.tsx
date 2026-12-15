import type { Metadata } from "next";
import { Suspense } from "react";
import { LoadingText } from "@/components/loading-text";
import { HallOfFame } from "@/components/hall-of-fame";
import { GAMES, getGameById } from "@/lib/games";

export const metadata: Metadata = { title: "Salón de la Fama" };

// `searchParams` (?juego=id) es un dato de petición: se lee dentro de
// <Suspense> para mantener un shell estático (cacheComponents).
export default function HallPage({ searchParams }: Readonly<PageProps<"/salon">>) {
  return (
    <Suspense fallback={<HallFallback />}>
      <Hall searchParams={searchParams} />
    </Suspense>
  );
}

function HallFallback() {
  return (
    <div className="av-hall" aria-busy="true">
      <LoadingText />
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
