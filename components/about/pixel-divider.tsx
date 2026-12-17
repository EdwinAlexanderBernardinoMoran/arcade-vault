import { Reveal } from "@/components/home/reveal";

const PIXELS = Array.from({ length: 24 }, (_, index) => index);

// Banda decorativa entre la cabecera y el contacto: barras de neón y una
// fila de píxeles que parpadean en cascada.
export function PixelDivider() {
  return (
    <Reveal as="div" decorative className="about-divider">
      <div className="div-bar" />
      <div className="div-pixels">
        {PIXELS.map((index) => (
          <span key={index} style={{ animationDelay: `${index * 80}ms` }} />
        ))}
      </div>
      <div className="div-bar" />
    </Reveal>
  );
}
