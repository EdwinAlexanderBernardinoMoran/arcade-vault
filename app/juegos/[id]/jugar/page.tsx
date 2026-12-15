import { notFound } from "next/navigation";
import { Suspense } from "react";
import { GamePlayer } from "@/components/game-player";
import { GAMES } from "@/lib/games";

export function generateStaticParams() {
  return GAMES.map((game) => ({ id: game.id }));
}

// La página es síncrona: el acceso a `params` ocurre dentro de <Suspense>
// para que el shell estático sea instantáneo (cacheComponents).
export default function PlayPage({
  params,
}: PageProps<"/juegos/[id]/jugar">) {
  return (
    <Suspense fallback={<PlayFallback />}>
      <Player params={params} />
    </Suspense>
  );
}

function PlayFallback() {
  return (
    <div className="av-player" aria-busy="true">
      <div className="pixel text-[11px] tracking-[0.18em] text-ink-faint">
        CARGANDO<span className="blink">_</span>
      </div>
    </div>
  );
}

async function Player({
  params,
}: {
  readonly params: PageProps<"/juegos/[id]/jugar">["params"];
}) {
  const { id } = await params;
  const game = GAMES.find((candidate) => candidate.id === id);
  if (!game) notFound();

  return <GamePlayer gameId={game.id} gameTitle={game.title} />;
}
