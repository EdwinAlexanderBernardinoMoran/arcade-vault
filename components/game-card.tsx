import { TiltLink } from "@/components/tilt-link";
import type { Game, GameColor } from "@/lib/games";

// El prototipo solo da variante propia al magenta y al amarillo.
const BTN_CLASS: Record<GameColor, string> = {
  cyan: "btn",
  green: "btn",
  magenta: "btn magenta",
  yellow: "btn yellow",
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
            <b>{game.best.toLocaleString("es-ES")}</b>
          </div>
          <span className={BTN_CLASS[game.color]}>JUGAR</span>
        </div>
      </div>
    </TiltLink>
  );
}
