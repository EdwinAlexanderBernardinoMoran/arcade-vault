"use client";

import Link from "next/link";
import { useEffect, useReducer, useState } from "react";
import { GameOverDialog } from "@/components/game-over-dialog";
import { saveScore } from "@/lib/scores-store";
import { useSession } from "@/lib/session";

const TICK_MS = 220;
const POINTS_PER_LEVEL = 2500;
const INITIAL_LIVES = 3;

interface GamePlayerProps {
  readonly gameId: string;
  readonly gameTitle: string;
}

// --- Estado de la partida --------------------------------------------------
// Un solo estado con `status` hace imposibles combinaciones como "guardada
// pero sin terminar" o "en pausa y terminada a la vez".

type Status = "playing" | "paused" | "over";

interface GameState {
  status: Status;
  score: number;
  lives: number;
  saved: boolean;
}

type GameAction =
  | { type: "tick"; points: number }
  | { type: "togglePause" }
  | { type: "end" }
  | { type: "saved" }
  | { type: "restart" };

const INITIAL_STATE: GameState = {
  status: "playing",
  score: 0,
  lives: INITIAL_LIVES,
  saved: false,
};

function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case "tick":
      return state.status === "playing"
        ? { ...state, score: state.score + action.points }
        : state;
    case "togglePause":
      if (state.status === "over") return state;
      return { ...state, status: state.status === "paused" ? "playing" : "paused" };
    case "end":
      return { ...state, status: "over" };
    case "saved":
      return state.status === "over" ? { ...state, saved: true } : state;
    case "restart":
      return INITIAL_STATE;
  }
}

// Simulación de la plantilla: el área de juego es solo el marco CRT con
// decoración; el puntaje sube al azar. Aquí se montarán los juegos reales.
export function GamePlayer({ gameId, gameTitle }: GamePlayerProps) {
  const { user } = useSession();
  const [{ status, score, lives, saved }, dispatch] = useReducer(
    gameReducer,
    INITIAL_STATE,
  );
  // null = el usuario aún no editó el nombre: se usa el de la sesión.
  // Así el primer render coincide con el servidor (invitado).
  const [typedName, setTypedName] = useState<string | null>(null);

  const name = typedName ?? user?.name ?? "INVITADO";
  const level = 1 + Math.floor(score / POINTS_PER_LEVEL);
  const paused = status === "paused";

  useEffect(() => {
    if (status !== "playing") return;
    const timer = setInterval(() => {
      dispatch({ type: "tick", points: Math.floor(10 + Math.random() * 90) });
    }, TICK_MS);
    return () => clearInterval(timer);
  }, [status]);

  const handleSave = () => {
    saveScore({ game: gameId, score, name });
    dispatch({ type: "saved" });
  };

  return (
    <div className="av-player fade-in">
      <div className="player-hud">
        <div className="flex flex-wrap gap-6">
          <div className="hud-stat">
            <div className="l">Jugador</div>
            <div className="v text-ink">{name}</div>
          </div>
          <div className="hud-stat">
            <div className="l">Puntuación</div>
            <div className="v">{score.toLocaleString("es-ES")}</div>
          </div>
          <div className="hud-stat lives">
            <div className="l">Vidas</div>
            <div className="v">{"♥ ".repeat(lives).trim() || "—"}</div>
          </div>
          <div className="hud-stat level">
            <div className="l">Nivel</div>
            <div className="v">{String(level).padStart(2, "0")}</div>
          </div>
        </div>
        <div className="hud-actions">
          <button
            type="button"
            className="btn yellow"
            onClick={() => dispatch({ type: "togglePause" })}
          >
            {paused ? "REANUDAR" : "PAUSA"}
          </button>
          <button
            type="button"
            className="btn magenta"
            onClick={() => dispatch({ type: "end" })}
          >
            FIN
          </button>
          <Link href={`/juegos/${gameId}`} className="btn ghost">
            SALIR
          </Link>
        </div>
      </div>

      <div className="crt">
        <div className="crt-screen">
          <div className="game-arena" aria-hidden="true">
            <div className="grid-floor" />
            <div className="enemy e1" />
            <div className="enemy e2" />
            <div className="enemy e3" />
            <div className="player-ship" />
          </div>
          {paused && (
            <output className="crt-content z-5 bg-black/60">
              <div>
                <div className="pixel neon-yellow text-[22px]">EN PAUSA</div>
                <div className="mono mt-2.5 text-[11px] tracking-[0.16em] text-ink-dim">
                  PULSA REANUDAR PARA CONTINUAR
                </div>
              </div>
            </output>
          )}
        </div>
        <div className="crt-bottom">
          <span className="led">SEÑAL OK</span>
          <span>{gameTitle} · CRT-83 · 60 HZ</span>
          <span>CARGA · 1MB</span>
        </div>
      </div>

      {status === "over" && (
        <GameOverDialog
          score={score}
          name={name}
          saved={saved}
          onNameChange={setTypedName}
          onSave={handleSave}
          onRestart={() => dispatch({ type: "restart" })}
        />
      )}
    </div>
  );
}
