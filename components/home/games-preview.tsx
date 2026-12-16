import { MiniCard } from "@/components/home/mini-card";
import { Reveal } from "@/components/home/reveal";
import { SectionHead } from "@/components/home/section-head";
import { ButtonLink } from "@/components/ui/button";
import { GAMES } from "@/lib/games";

export function GamesPreview() {
  return (
    <Reveal className="home-section">
      <SectionHead kicker="// 02" title="JUEGOS DISPONIBLES AHORA" tone="cyan" />
      <div className="mini-rail">
        {GAMES.slice(0, 6).map((game) => (
          <MiniCard key={game.id} game={game} />
        ))}
      </div>
      <div className="mt-6 text-center">
        <ButtonLink href="/games" size="lg">
          VER TODOS LOS JUEGOS →
        </ButtonLink>
      </div>
    </Reveal>
  );
}
