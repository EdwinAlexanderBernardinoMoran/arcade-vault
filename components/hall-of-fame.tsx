"use client";

import Link from "next/link";
import { useState } from "react";
import { GAMES } from "@/lib/games";
import { seededScores } from "@/lib/scores";
import { useSession } from "@/lib/session";

const fmt = (value: number) => value.toLocaleString("es-ES");
const pad = (value: number) => String(value).padStart(2, "0");

export function HallOfFame() {
  const { user } = useSession();
  const [tab, setTab] = useState(GAMES[0].id);

  const game = GAMES.find((candidate) => candidate.id === tab) ?? GAMES[0];
  const rows = seededScores(game.id.length * 23 + 7, 12);
  const [first, second, third] = rows;

  // Marca ficticia del usuario, igual que la plantilla (no usa av_scores).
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

      <div className="hall-tabs">
        {GAMES.map((candidate) => (
          <button
            key={candidate.id}
            type="button"
            className={`chip${tab === candidate.id ? " active" : ""}`}
            aria-pressed={tab === candidate.id}
            onClick={() => setTab(candidate.id)}
          >
            {candidate.title}
          </button>
        ))}
      </div>

      <div className="podium">
        <div className="podium-slot silver">
          <div className="rank-num">02</div>
          <div className="name">{second.name}</div>
          <div className="score">{fmt(second.score)}</div>
          <div className="date">{second.date}</div>
        </div>
        <div className="podium-slot gold">
          <div className="pixel text-[9px] tracking-[0.18em] text-gold">
            CAMPEÓN
          </div>
          <div className="rank-num mt-1 text-[36px]!">01</div>
          <div className="name">{first.name}</div>
          <div className="score text-[20px]!">{fmt(first.score)}</div>
          <div className="date">{first.date}</div>
        </div>
        <div className="podium-slot bronze">
          <div className="rank-num">03</div>
          <div className="name">{third.name}</div>
          <div className="score">{fmt(third.score)}</div>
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
          let rankClass = "";
          if (index === 0) rankClass = " top1";
          else if (index === 1) rankClass = " top2";
          else if (index === 2) rankClass = " top3";

          return (
            <div
              key={`${game.id}-${row.rank}`}
              className={`tr${rankClass}`}
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="rk">#{pad(row.rank)}</div>
              <div className="pl">{row.name}</div>
              <div className="sc">{fmt(row.score)}</div>
              <div className="dt">{row.date}</div>
            </div>
          );
        })}
        {user && (
          <>
            <div className="tr you-label">
              ▸ TU MEJOR MARCA EN {game.title}
            </div>
            <div
              className="tr you"
              style={{ animationDelay: `${rows.length * 50 + 50}ms` }}
            >
              <div className="rk text-yellow">#{pad(youRank)}</div>
              <div className="pl text-yellow">{user.name}</div>
              <div
                className="sc text-yellow"
                style={{ textShadow: "0 0 6px rgba(245,255,0,0.5)" }}
              >
                {fmt(youScore)}
              </div>
              <div className="dt">11/05/2026</div>
            </div>
          </>
        )}
      </div>

      <div className="mt-8 text-center">
        <Link href="/" className="btn lg">
          VOLVER A LA BIBLIOTECA
        </Link>
      </div>
    </div>
  );
}
