"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { signOut, useSession } from "@/lib/session";
import { Button, ButtonLink } from "@/components/ui/button";

type NavSection = "inicio" | "biblioteca" | "salon" | "about" | "auth";

const NAV_LINKS: readonly {
  href: string;
  label: string;
  section: NavSection;
}[] = [
  { href: "/", label: "Inicio", section: "inicio" },
  { href: "/games", label: "Biblioteca", section: "biblioteca" },
  { href: "/salon", label: "Salón de la Fama", section: "salon" },
  { href: "/about", label: "Acerca de", section: "about" },
];

// La biblioteca incluye el detalle y el reproductor (/games/...).
function sectionOf(pathname: string): NavSection | null {
  if (pathname === "/") return "inicio";
  if (pathname.startsWith("/games")) return "biblioteca";
  if (pathname.startsWith("/salon")) return "salon";
  if (pathname.startsWith("/about")) return "about";
  if (pathname.startsWith("/auth")) return "auth";
  return null;
}

export function Nav() {
  const pathname = usePathname();
  const { user } = useSession();
  // El menú recuerda en qué ruta se abrió: al navegar (enlaces, atrás/adelante)
  // deja de coincidir y se cierra solo, sin efectos ni setState en cascada.
  const [openedAt, setOpenedAt] = useState<string | null>(null);
  const open = openedAt === pathname;
  const hamburgerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const section = sectionOf(pathname);
  const activeClass = (target: NavSection) =>
    section === target ? "active" : undefined;
  const close = () => setOpenedAt(null);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpenedAt(null);
      hamburgerRef.current?.focus();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  return (
    <>
      <nav className="av-nav">
        <Link href="/" className="logo" aria-label="Arcade Vault, ir al inicio">
          <div className="logo-mark" aria-hidden="true" />
          <div className="logo-text neon-cyan">
            ARCADE <span className="neon-magenta">VAULT</span>
          </div>
        </Link>
        <div className="links">
          {NAV_LINKS.map(({ href, label, section: target }) => (
            <Link key={href} href={href} className={activeClass(target)}>
              {label}
            </Link>
          ))}
        </div>
        <div className="spacer" />
        <div className="coin-counter">
          <span className="coin" aria-hidden="true" />
          <span>CRÉDITOS · 03</span>
        </div>
        {user ? (
          <Button
            variant="ghost"
            className="auth-btn"
            onClick={signOut}
            title="Cerrar sesión"
            aria-label={`Cerrar sesión de ${user.name}`}
          >
            {user.name} <span aria-hidden="true">✕</span>
          </Button>
        ) : (
          <ButtonLink href="/auth" className="auth-btn">
            Iniciar Sesión
          </ButtonLink>
        )}
        <Button
          ref={hamburgerRef}
          variant="ghost"
          className="hamburger"
          onClick={() => setOpenedAt(pathname)}
          aria-label="Abrir menú"
          aria-expanded={open}
          aria-controls="av-mobile-panel"
        >
          ≡
        </Button>
      </nav>

      <div
        className={open ? "av-mobile-backdrop open" : "av-mobile-backdrop"}
        onClick={close}
        aria-hidden="true"
      />
      {/* `inert` cuando está cerrado: sus enlaces no reciben foco por Tab. */}
      <aside
        id="av-mobile-panel"
        className={open ? "av-mobile-panel open" : "av-mobile-panel"}
        aria-label="Menú de navegación"
        inert={!open}
      >
        <div className="flex items-center justify-between">
          <div className="pixel neon-cyan text-[11px]">MENÚ</div>
          <Button
            ref={closeRef}
            variant="ghost"
            onClick={close}
            aria-label="Cerrar menú"
          >
            ✕
          </Button>
        </div>
        {NAV_LINKS.map(({ href, label, section: target }) => (
          <Link
            key={href}
            href={href}
            className={activeClass(target)}
            onClick={close}
          >
            {label}
          </Link>
        ))}
        {user ? (
          <button
            type="button"
            className="panel-link"
            onClick={() => {
              signOut();
              close();
            }}
          >
            Cerrar sesión ({user.name})
          </button>
        ) : (
          <Link href="/auth" className={activeClass("auth")} onClick={close}>
            Iniciar Sesión
          </Link>
        )}
        <div className="flex-1" />
        <div className="pixel text-[9px] tracking-[0.16em] text-ink-faint">
          CRÉDITOS · 03
        </div>
      </aside>
    </>
  );
}
