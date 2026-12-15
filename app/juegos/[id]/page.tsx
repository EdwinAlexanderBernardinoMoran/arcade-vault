import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { GAMES } from "@/lib/games";
import { seededScores } from "@/lib/scores";

// Los ids son un conjunto cerrado de 8: se prerenderizan todos en build.
export function generateStaticParams() {
  return GAMES.map((game) => ({ id: game.id }));
}

// La página es síncrona: el acceso a `params` ocurre dentro de <Suspense>
// para que el shell estático sea instantáneo (cacheComponents).
export default function GameDetailPage({ params }: { readonly params: PageProps<"/juegos/[id]">["params"] }) {
  return (
    <Suspense fallback={<DetailFallback />}>
      <GameDetail params={params} />
    </Suspense>
  );
}

function DetailFallback() {
  return (
    <div className="av-detail" aria-busy="true">
      <div className="pixel text-[11px] tracking-[0.18em] text-ink-faint">
        CARGANDO<span className="blink">_</span>
      </div>
    </div>
  );
}

async function GameDetail({
  params,
}: {
  readonly params: PageProps<"/juegos/[id]">["params"];
}) {
  const { id } = await params;
  const game = GAMES.find((candidate) => candidate.id === id);
  if (!game) notFound();

  const scores = seededScores(id.length * 17 + 3, 10);
  
  const getLeaderboardRowClassName = (index: number) => {
    if (index === 0) return "lb-row top1";
    if (index === 1) return "lb-row top2";
    if (index === 2) return "lb-row top3";
    return "lb-row";
  };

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
              <div className="v">{game.plays}</div>
            </div>
            <div>
              <div className="l">Mejor global</div>
              <div
                className="v"
                style={{
                  color: "var(--magenta)",
                  textShadow: "0 0 6px rgba(255,0,110,0.5)",
                }}
              >
                {game.best.toLocaleString("es-ES")}
              </div>
            </div>
            <div>
              <div className="l">Dificultad</div>
              <div
                className="v"
                style={{
                  color: "var(--yellow)",
                  textShadow: "0 0 6px rgba(245,255,0,0.5)",
                }}
                aria-label="Dificultad: 3 de 5"
              >
                ★ ★ ★ ☆ ☆
              </div>
            </div>
          </div>
          <div className="detail-actions">
            <Link href={`/juegos/${game.id}/jugar`} className="btn xl pulse">
              ▶ JUGAR AHORA
            </Link>
            <Link href="/" className="btn ghost lg">
              VOLVER AL VAULT
            </Link>
          </div>
        </div>
      </div>

      <aside>
        <div className="leaderboard">
          <h3>MEJORES PUNTUACIONES</h3>
          {scores.map((row, index) => (
            <div
              key={row.name}
              className={getLeaderboardRowClassName(index)}
            >
              <div className="rk">#{String(row.rank).padStart(2, "0")}</div>
              <div className="pl">
                {row.name}
                <div
                  style={{
                    fontSize: 10,
                    color: "var(--ink-faint)",
                    letterSpacing: "0.1em",
                  }}
                >
                  {row.date}
                </div>
              </div>
              <div className="sc">{row.score.toLocaleString("es-ES")}</div>
            </div>
          ))}
        </div>
      </aside>
    </div>
  );
}
