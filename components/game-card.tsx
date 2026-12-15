import { TiltLink } from "@/components/tilt-link";
import { formatScore } from "@/lib/format";
import type { Game, GameColor } from "@/lib/games";
import { buttonClass, type ButtonVariant } from "@/components/ui/button";

// El prototipo solo da variante propia al magenta y al amarillo.
const BTN_VARIANT: Record<GameColor, ButtonVariant> = {
  cyan: "primary",
  green: "primary",
  magenta: "magenta",
  yellow: "yellow",
};

// Server Component: no envía JS propio. Solo el efecto de inclinación
// vive en el Client Component <TiltLink>.
export function GameCard({ game }: { readonly game: Game }) {
  return (
    <TiltLink
      href={`/juegos/${game.id}`}
      className="card"
      aria-label={`Jugar ${game.title}`}
    >
      <div className="cover">
        <div className={`cover-bg ${game.cover}`} aria-hidden="true" />
        <div className="label">{game.cat}</div>
      </div>
      <div className="meta">
        <div className="title">{game.title}</div>
        <div className="desc">{game.short}</div>
        <div className="row">
          <div className="score-badge">
            <span>MEJOR PUNTUACIÓN</span>
            <b>{formatScore(game.best)}</b>
          </div>
          <span className={buttonClass({ variant: BTN_VARIANT[game.color] })}>JUGAR</span>
        </div>
      </div>
    </TiltLink>
  );
}
