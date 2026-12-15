"use client";

import { Button } from "@/components/ui/button";

export default function ErrorPage({
  reset,
}: {
  readonly reset: () => void;
}) {
  return (
    <div className="fade-in px-4 py-20 text-center">
      <div className="pixel neon-magenta text-[11px] tracking-[0.18em]">
        ERROR DE SISTEMA
      </div>
      <h1 className="neon-cyan mt-4 text-[clamp(28px,6vw,56px)] leading-tight">
        FALLO EN EL CARTUCHO
      </h1>
      <p className="mono mx-auto mt-4 max-w-md text-[13px] tracking-[0.08em] text-ink-dim">
        Algo salió mal al cargar esta pantalla. Vuelve a intentarlo.
      </p>
      <Button size="lg" className="mt-8" onClick={reset}>
        REINTENTAR
      </Button>
    </div>
  );
}
