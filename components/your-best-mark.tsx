"use client";

import { formatScore } from "@/lib/format";
import { useSession } from "@/lib/session";

interface YourBestMarkProps {
  readonly gameTitle: string;
  readonly rank: number;
  readonly score: number;
  readonly animationDelayMs: number;
}

const pad = (value: number) => String(value).padStart(2, "0");

// Única parte del Salón que depende de la sesión (localStorage), por eso es
// el único Client Component. Los invitados no la ven.
// Marca ficticia del usuario, igual que la plantilla (no usa av_scores).
export function YourBestMark({
  gameTitle,
  rank,
  score,
  animationDelayMs,
}: YourBestMarkProps) {
  const { user } = useSession();
  if (!user) return null;

  return (
    <>
      <div className="tr you-label">▸ TU MEJOR MARCA EN {gameTitle}</div>
      <div className="tr you" style={{ animationDelay: `${animationDelayMs}ms` }}>
        <div className="rk text-yellow">#{pad(rank)}</div>
        <div className="pl text-yellow">{user.name}</div>
        <div
          className="sc text-yellow"
          style={{ textShadow: "0 0 6px rgba(245,255,0,0.5)" }}
        >
          {formatScore(score)}
        </div>
        <div className="dt">11/05/2026</div>
      </div>
    </>
  );
}
