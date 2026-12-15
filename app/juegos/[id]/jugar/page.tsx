import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { GamePlayer } from "@/components/game-player";
import { LoadingText } from "@/components/loading-text";
import { GAMES, getGameById } from "@/lib/games";

export async function generateMetadata({
  params,
}: PageProps<"/juegos/[id]/jugar">): Promise<Metadata> {
  const game = getGameById((await params).id);
  return game ? { title: `Jugando ${game.title}` } : {};
}

export function generateStaticParams() {
  return GAMES.map((game) => ({ id: game.id }));
}

// La página es síncrona: el acceso a `params` ocurre dentro de <Suspense>
// para que el shell estático sea instantáneo (cacheComponents).
export default function PlayPage({
  params,
}: Readonly<PageProps<"/juegos/[id]/jugar">>) {
  return (
    <Suspense fallback={<PlayFallback />}>
      <Player params={params} />
    </Suspense>
  );
}

function PlayFallback() {
  return (
    <div className="av-player" aria-busy="true">
      <LoadingText />
    </div>
  );
}

async function Player({
  params,
}: {
  readonly params: PageProps<"/juegos/[id]/jugar">["params"];
}) {
  const { id } = await params;
  const game = getGameById(id);
  if (!game) notFound();

  return <GamePlayer gameId={game.id} gameTitle={game.title} />;
}
