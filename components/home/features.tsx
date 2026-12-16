import { FeatureIcon, type FeatureIconKind } from "@/components/home/feature-icon";
import { Reveal } from "@/components/home/reveal";
import { SectionHead } from "@/components/home/section-head";
import type { GameColor } from "@/lib/games";

const FEATURES: readonly {
  icon: FeatureIconKind;
  title: string;
  description: string;
  color: GameColor;
}[] = [
  {
    icon: "GAMEPAD",
    title: "JUEGOS CLÁSICOS",
    description:
      "Arkanoid, Tetris, Snake y muchos más. Los mejores arcades de todos los tiempos en un solo lugar.",
    color: "cyan",
  },
  {
    icon: "FREE",
    title: "100% GRATIS",
    description:
      "Sin suscripciones, sin pagos ocultos. Todos los juegos disponibles de forma gratuita.",
    color: "yellow",
  },
  {
    icon: "TROPHY",
    title: "LADDER BOARDS",
    description:
      "Compite con jugadores de todo el mundo. Escala el ranking y demuestra quién es el mejor.",
    color: "magenta",
  },
  {
    icon: "ROCKET",
    title: "SIEMPRE CRECIENDO",
    description:
      "Agregamos nuevos juegos constantemente. Vuelve seguido, siempre habrá algo nuevo que jugar.",
    color: "green",
  },
];

export function Features() {
  return (
    <Reveal id="por-que" className="home-section">
      <SectionHead kicker="// 01" title="¿POR QUÉ ARCADE VAULT?" tone="magenta" />
      <div className="feature-grid">
        {FEATURES.map(({ icon, title, description, color }, index) => (
          <div
            key={icon}
            className={`feature-card ${color}`}
            style={{ transitionDelay: `${index * 80}ms` }}
          >
            <FeatureIcon kind={icon} />
            <div className="ft-title pixel">{title}</div>
            <div className="ft-desc">{description}</div>
          </div>
        ))}
      </div>
    </Reveal>
  );
}
