"use client";

import { useEffect, useRef } from "react";
import { formatScore } from "@/lib/format";
import { MAX_NAME_LENGTH } from "@/lib/session";
import { Button, ButtonLink } from "@/components/ui/button";

interface GameOverDialogProps {
  readonly score: number;
  readonly name: string;
  readonly saved: boolean;
  readonly onNameChange: (name: string) => void;
  readonly onSave: () => void;
  readonly onRestart: () => void;
}

// Diálogo modal nativo: showModal() aporta el foco atrapado, el fondo inerte
// y el ::backdrop sin código extra. Se monta solo cuando la partida termina.
export function GameOverDialog({
  score,
  name,
  saved,
  onNameChange,
  onSave,
  onRestart,
}: GameOverDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
    return () => dialog?.close();
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className="modal"
      aria-labelledby="game-over-title"
      // Esc no debe cerrarlo: el jugador elige guardar, repetir o salir.
      onCancel={(event) => event.preventDefault()}
    >
      <h2 id="game-over-title">FIN DEL JUEGO</h2>
      <div className="final-label">PUNTUACIÓN FINAL</div>
      <div className="final">{formatScore(score)}</div>
      {saved ? (
        <output className="toast-saved">
          ▸ PUNTUACIÓN GUARDADA_
        </output>
      ) : (
        <div className="input-row">
          <input
            value={name}
            onChange={(event) =>
              onNameChange(
                event.target.value.toUpperCase().slice(0, MAX_NAME_LENGTH),
              )
            }
            placeholder="TUS INICIALES"
            aria-label="Tus iniciales"
          />
          <Button variant="yellow" onClick={onSave}>
            GUARDAR PUNTUACIÓN
          </Button>
        </div>
      )}
      <div className="actions">
        <Button onClick={onRestart}>
          JUGAR DE NUEVO
        </Button>
        <ButtonLink href="/games" variant="magenta">
          VOLVER AL VAULT
        </ButtonLink>
      </div>
    </dialog>
  );
}
