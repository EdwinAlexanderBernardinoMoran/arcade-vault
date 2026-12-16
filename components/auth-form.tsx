"use client";

import { useRouter } from "next/navigation";
import { useId, useState } from "react";
import { MAX_NAME_LENGTH, login, signOut } from "@/lib/session";
import { Button } from "@/components/ui/button";

type Tab = "in" | "up";

// Auth falsa: cualquier usuario y contraseña entra. Los botones sociales
// son decorativos (la autenticación real queda fuera de este spec).
export function AuthForm() {
  const router = useRouter();
  const [tab, setTab] = useState<Tab>("in");
  const userId = useId();
  const emailId = useId();
  const passId = useId();

  // Formulario no controlado: React entrega los campos como FormData al
  // enviar, sin un useState por input. La auth es falsa, así que solo se usa
  // el nombre de usuario; correo y contraseña se ignoran.
  const handleSubmit = (formData: FormData) => {
    const usernameValue = formData.get("username");
    const username =
      typeof usernameValue === "string" ? usernameValue.trim() : "";
    login({ name: username || "PLAYER1" });
    router.push("/games");
  };

  // El invitado no tiene sesión: se limpia cualquier usuario previo.
  const handleContinueAsGuest = () => {
    signOut();
    router.push("/games");
  };

  return (
    <div className="av-auth-wrap fade-in">
      <div className="auth-card">
        <div className="auth-header">
          <div className="mark" aria-hidden="true" />
          <h2 className="neon-cyan">ARCADE VAULT</h2>
          <div className="mono mt-1.5 text-[11px] tracking-[0.16em] text-ink-faint">
            ACCESO AL SISTEMA · v2.6
          </div>
        </div>

        <div className="auth-tabs">
          <button
            type="button"
            className={tab === "in" ? "on" : ""}
            aria-pressed={tab === "in"}
            onClick={() => setTab("in")}
          >
            INICIAR SESIÓN
          </button>
          <button
            type="button"
            className={tab === "up" ? "on" : ""}
            aria-pressed={tab === "up"}
            onClick={() => setTab("up")}
          >
            CREAR CUENTA
          </button>
        </div>

        <form action={handleSubmit}>
          <div className="field">
            <label htmlFor={userId}>Usuario</label>
            <input
              id={userId}
              name="username"
              maxLength={MAX_NAME_LENGTH}
              placeholder="px_kai"
              autoComplete="username"
            />
          </div>
          {tab === "up" && (
            <div className="field slide-in">
              <label htmlFor={emailId}>Correo electrónico</label>
              <input
                id={emailId}
                name="email"
                type="email"
                placeholder="jugador@vault.gg"
                autoComplete="email"
              />
            </div>
          )}
          <div className="field">
            <label htmlFor={passId}>Contraseña</label>
            <input
              id={passId}
              name="password"
              type="password"
              placeholder="••••••••"
              autoComplete={tab === "in" ? "current-password" : "new-password"}
            />
          </div>

          <Button type="submit" size="lg" className="mt-2 w-full">
            {tab === "in" ? "ENTRAR AL VAULT" : "CREAR Y JUGAR"}
          </Button>
        </form>

        <Button
          variant="ghost"
          className="mt-2.5 w-full"
          onClick={handleContinueAsGuest}
        >
          JUGAR COMO INVITADO
        </Button>

        <div className="auth-divider">O CONTINÚA CON</div>
        <div className="social">
          <Button
            variant="ghost"
            className="disabled:cursor-not-allowed disabled:opacity-50"
            disabled
            title="Próximamente"
          >
            ◆ GOOGLE
          </Button>
          <Button
            variant="ghost"
            className="disabled:cursor-not-allowed disabled:opacity-50"
            disabled
            title="Próximamente"
          >
            ▣ GITHUB
          </Button>
        </div>

        <div className="mt-4.5 text-center text-[11px] tracking-widest text-ink-faint">
          AL ENTRAR ACEPTAS LOS TÉRMINOS DEL SALÓN ARCADE
        </div>
      </div>
    </div>
  );
}
