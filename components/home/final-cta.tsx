import { Reveal } from "@/components/home/reveal";
import { ButtonLink } from "@/components/ui/button";

export function FinalCta() {
  return (
    <Reveal className="home-final">
      <h2 className="final-title pixel">¿LISTO PARA JUGAR?</h2>
      <ButtonLink href="/games" size="xl" className="pulse final-cta">
        INSERTAR MONEDA →
      </ButtonLink>
      <div className="final-tag">
        Gratis. Sin registro obligatorio. Empieza en segundos.
      </div>
    </Reveal>
  );
}
