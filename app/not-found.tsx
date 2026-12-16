import { ButtonLink } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="fade-in px-4 py-20 text-center">
      <div className="pixel neon-magenta text-[11px] tracking-[0.18em]">
        ERROR 404
      </div>
      <h1 className="neon-cyan mt-4 text-[clamp(28px,6vw,56px)] leading-tight">
        SEÑAL PERDIDA
      </h1>
      <p className="mono mx-auto mt-4 max-w-md text-[13px] tracking-[0.08em] text-ink-dim">
        Esta página no existe en el Vault. Quizá el cartucho se quedó sin
        corriente.
      </p>
      <ButtonLink href="/games" size="lg" className="mt-8">
        VOLVER AL VAULT
      </ButtonLink>
    </div>
  );
}
