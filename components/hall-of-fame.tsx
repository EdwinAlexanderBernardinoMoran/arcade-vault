import Link from "next/link";
import { YourBestMark } from "@/components/your-best-mark";
import { formatScore } from "@/lib/format";
import { GAMES, type Game } from "@/lib/games";
import { getLeaderboard } from "@/lib/scores";
import { ButtonLink } from "@/components/ui/button";

const pad = (value: number) => String(value).padStart(2, "0");
const ROW_DELAY_MS = 50;
const PODIUM_CLASSES = ["top1", "top2", "top3"] as const;

// Server Component: los datos son determinísticos y se calculan en el
// servidor. El juego activo viene de la URL (?juego=id), no de estado local.
export function HallOfFame({ game }: { readonly game: Game }) {
  const rows = getLeaderboard(game.id, 12);
  const [first, second, third] = rows;

  const youRank = 8 + (game.id.length % 4);
  const youScore = rows[5].score - 2400;

  return (
    <div className="av-hall fade-in">
      <div className="hall-head">
        <h1>SALÓN DE LA FAMA</h1>
        <p className="pixel text-[10px]">
          LOS NOMBRES QUE NUNCA SE BORRAN DE LA PANTALLA
        </p>
      </div>

      <nav className="hall-tabs" aria-label="Juegos">
        {GAMES.map((candidate) => (
          <Link
            key={candidate.id}
            href={`/salon?juego=${candidate.id}`}
            replace
            scroll={false}
            className={candidate.id === game.id ? "chip active" : "chip"}
            aria-current={candidate.id === game.id ? "true" : undefined}
          >
            {candidate.title}
          </Link>
        ))}
      </nav>

      <div className="podium">
        <div className="podium-slot silver">
          <div className="rank-num">02</div>
          <div className="name">{second.name}</div>
          <div className="score">{formatScore(second.score)}</div>
          <div className="date">{second.date}</div>
        </div>
        <div className="podium-slot gold">
          <div className="pixel text-[9px] tracking-[0.18em] text-gold">
            CAMPEÓN
          </div>
          <div className="rank-num mt-1 text-[36px]!">01</div>
          <div className="name">{first.name}</div>
          <div className="score text-[20px]!">{formatScore(first.score)}</div>
          <div className="date">{first.date}</div>
        </div>
        <div className="podium-slot bronze">
          <div className="rank-num">03</div>
          <div className="name">{third.name}</div>
          <div className="score">{formatScore(third.score)}</div>
          <div className="date">{third.date}</div>
        </div>
      </div>

      <div className="hall-table">
        <div className="th">
          <div>RANGO</div>
          <div>JUGADOR</div>
          <div>PUNTUACIÓN</div>
          <div>FECHA</div>
        </div>
        {rows.map((row, index) => {
          const podium = PODIUM_CLASSES[index];
          return (
            <div
              key={`${game.id}-${row.rank}`}
              className={podium ? `tr ${podium}` : "tr"}
              style={{ animationDelay: `${index * ROW_DELAY_MS}ms` }}
            >
              <div className="rk">#{pad(row.rank)}</div>
              <div className="pl">{row.name}</div>
              <div className="sc">{formatScore(row.score)}</div>
              <div className="dt">{row.date}</div>
            </div>
          );
        })}
        <YourBestMark
          gameTitle={game.title}
          rank={youRank}
          score={youScore}
          animationDelayMs={rows.length * ROW_DELAY_MS + ROW_DELAY_MS}
        />
      </div>

      <div className="mt-8 text-center">
        <ButtonLink href="/games" size="lg">
          VOLVER A LA BIBLIOTECA
        </ButtonLink>
      </div>
    </div>
  );
}
