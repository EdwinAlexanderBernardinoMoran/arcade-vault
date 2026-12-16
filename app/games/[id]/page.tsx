import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { LoadingText } from "@/components/loading-text";
import { formatCompact, formatScore } from "@/lib/format";
import { GAMES, getGameById } from "@/lib/games";
import { getLeaderboard } from "@/lib/scores";
import { ButtonLink } from "@/components/ui/button";

// Los ids son un conjunto cerrado de 8: se prerenderizan todos en build.
export function generateStaticParams() {
  return GAMES.map((game) => ({ id: game.id }));
}

export async function generateMetadata({
  params,
}: PageProps<"/games/[id]">): Promise<Metadata> {
  const game = getGameById((await params).id);
  if (!game) return {};
  return {
    title: game.title,
    description: game.short,
  };
}

const ROW_CLASSES = ["lb-row top1", "lb-row top2", "lb-row top3"] as const;

// La página es síncrona: el acceso a `params` ocurre dentro de <Suspense>
// para que el shell estático sea instantáneo (cacheComponents).
export default function GameDetailPage({ params }: { readonly params: PageProps<"/games/[id]">["params"] }) {
  return (
    <Suspense fallback={<DetailFallback />}>
      <GameDetail params={params} />
    </Suspense>
  );
}

function DetailFallback() {
  return (
    <div className="av-detail" aria-busy="true">
      <LoadingText />
    </div>
  );
}

async function GameDetail({
  params,
}: {
  readonly params: PageProps<"/games/[id]">["params"];
}) {
  const { id } = await params;
  const game = getGameById(id);
  if (!game) notFound();

  const scores = getLeaderboard(id, 10);

  return (
    <div className="av-detail fade-in">
      <div>
        <div className="detail-cover">
          <div className={`cover-bg ${game.cover}`} aria-hidden="true" />
        </div>
        <div className="detail-info mt-5">
          <div className="detail-tags">
            <span>{game.cat}</span>
            <span>1 JUGADOR</span>
            <span>TECLADO / TÁCTIL</span>
            <span>RETRO 1985</span>
          </div>
          <h2 className="neon-cyan">{game.title}</h2>
          <p>{game.long}</p>
          <div className="stat-strip">
            <div>
              <div className="l">Partidas</div>
              <div className="v">{formatCompact(game.plays)}</div>
            </div>
            <div>
              <div className="l">Mejor global</div>
              <div className="v text-magenta! [text-shadow:0_0_6px_rgba(255,0,110,0.5)]!">
                {formatScore(game.best)}
              </div>
            </div>
            <div>
              <div className="l">Dificultad</div>
              <div
                className="v text-yellow! [text-shadow:0_0_6px_rgba(245,255,0,0.5)]!"
                aria-label="Dificultad: 3 de 5"
              >
                ★ ★ ★ ☆ ☆
              </div>
            </div>
          </div>
          <div className="detail-actions">
            <ButtonLink href={`/games/${game.id}/jugar`} size="xl" className="pulse">
              ▶ JUGAR AHORA
            </ButtonLink>
            <ButtonLink href="/games" variant="ghost" size="lg">
              VOLVER AL VAULT
            </ButtonLink>
          </div>
        </div>
      </div>

      <aside>
        <div className="leaderboard">
          <h3>MEJORES PUNTUACIONES</h3>
          {scores.map((row, index) => (
            <div key={row.rank} className={ROW_CLASSES[index] ?? "lb-row"}>
              <div className="rk">#{String(row.rank).padStart(2, "0")}</div>
              <div className="pl">
                {row.name}
                <div className="text-[10px]! tracking-widest! text-ink-faint!">
                  {row.date}
                </div>
              </div>
              <div className="sc">{formatScore(row.score)}</div>
            </div>
          ))}
        </div>
      </aside>
    </div>
  );
}
