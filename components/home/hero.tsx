import { FloatingSilhouettes } from "@/components/home/floating-silhouettes";
import { ButtonLink } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="home-hero">
      <FloatingSilhouettes />
      <div className="home-hero-inner">
        <div className="hero-eyebrow pixel neon-yellow">
          ▸ INSERTA UNA MONEDA<span className="blink">_</span>
        </div>
        <h1 className="home-title">
          <span className="line-1">EL ARCADE</span>
          <span className="line-2">CLÁSICO ESTÁ</span>
          <span className="line-3">DE VUELTA</span>
        </h1>
        <p className="home-sub">
          Juega los mejores clásicos directamente en tu navegador.
          <br />
          Sin descargas. Sin costo. Solo diversión.
        </p>
        <div className="home-ctas">
          <ButtonLink href="/games" size="xl" className="pulse">
            ▶ EXPLORAR JUEGOS
          </ButtonLink>
          <ButtonLink href="/auth" size="xl" variant="magenta">
            ✦ CREAR CUENTA
          </ButtonLink>
        </div>
        <a href="#por-que" className="hero-scroll">
          <span>DESLIZA</span>
          <span className="arrow" aria-hidden="true">
            ▼
          </span>
        </a>
      </div>
    </section>
  );
}
