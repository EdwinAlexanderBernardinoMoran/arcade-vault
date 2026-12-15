"use client";

import {
  createContext,
  use,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { parseJson, readItem, subscribe, writeItem } from "@/lib/storage";

export interface SessionUser {
  name: string; // máx. 10 caracteres, mayúsculas
}

const USER_KEY = "av_user";
export const MAX_NAME_LENGTH = 10;

const getUserSnapshot = (): string | null => readItem(USER_KEY);
// En el servidor y durante la hidratación siempre hay invitado.
const getServerSnapshot = (): string | null => null;

function isSessionUser(value: unknown): value is SessionUser {
  return (
    typeof value === "object" &&
    value !== null &&
    "name" in value &&
    typeof value.name === "string"
  );
}

function parseUser(raw: string | null): SessionUser | null {
  const parsed = parseJson(raw);
  return isSessionUser(parsed) ? { name: parsed.name } : null;
}

// --- Acciones: no dependen de React, se importan directamente -------------

export function login(next: SessionUser): void {
  const name = next.name.trim().toUpperCase().slice(0, MAX_NAME_LENGTH);
  writeItem(USER_KEY, JSON.stringify({ name }));
}

export function signOut(): void {
  writeItem(USER_KEY, null);
}

// --- Contexto: solo expone el estado (el usuario actual) ------------------

interface SessionContextValue {
  user: SessionUser | null;
}

const SessionContext = createContext<SessionContextValue | null>(null);

export function SessionProvider({
  children,
}: {
  readonly children: ReactNode;
}) {
  const rawUser = useSyncExternalStore(
    subscribe,
    getUserSnapshot,
    getServerSnapshot,
  );
  const value = useMemo(() => ({ user: parseUser(rawUser) }), [rawUser]);

  return <SessionContext value={value}>{children}</SessionContext>;
}

export function useSession(): SessionContextValue {
  const ctx = use(SessionContext);
  if (!ctx) throw new Error("useSession debe usarse dentro de <SessionProvider>");
  return ctx;
}
