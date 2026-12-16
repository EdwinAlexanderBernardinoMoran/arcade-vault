import Link from "next/link";
import { Reveal } from "@/components/home/reveal";
import { SectionHead } from "@/components/home/section-head";
import { formatScore } from "@/lib/format";
import { RECENT_SCORES, TOP_PLAYERS } from "@/lib/home";

// Clases de los tres primeros puestos (oro, plata, bronce).
const PODIUM = ["top1", "top2", "top3"];

export function Activity() {
  return (
    <Reveal className="home-section">
      <SectionHead kicker="// 03" title="ACTIVIDAD EN VIVO" tone="yellow" />
      <div className="activity-grid">
        <div className="activity-card">
          <div className="ac-head">
            <div className="ac-title pixel">▸ ÚLTIMAS PUNTUACIONES</div>
          </div>
          <div className="ticker">
            {RECENT_SCORES.map(({ player, game, score, ago, color }, index) => (
              <div
                key={player}
                className="tick-row"
                style={{ animationDelay: `${index * 60}ms` }}
              >
                <span className={`tk-p neon-${color}`}>{player}</span>
                <span className="tk-mid">▸ {game}</span>
                <span className="tk-s">+{formatScore(score)}</span>
                <span className="tk-t">{ago}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="activity-card">
          <div className="ac-head">
            <div className="ac-title pixel neon-magenta">
              ▸ TOP JUGADORES · HOY
            </div>
            <Link href="/salon" className="lb-link">
              VER SALÓN →
            </Link>
          </div>
          <div className="top-list">
            {TOP_PLAYERS.map(({ rank, player, score }, index) => (
              <div
                key={rank}
                className={`top-row ${PODIUM[index] ?? ""}`.trim()}
              >
                <span className="tp-rk">#{String(rank).padStart(2, "0")}</span>
                <span className="tp-bar">
                  <span
                    className="tp-fill"
                    style={{ width: `${100 - index * 16}%` }}
                  />
                </span>
                <span className="tp-p">{player}</span>
                <span className="tp-s">{formatScore(score)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Reveal>
  );
}
