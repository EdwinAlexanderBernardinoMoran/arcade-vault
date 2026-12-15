// Almacenamiento con respaldo en memoria y suscripción para
// useSyncExternalStore. Si localStorage está bloqueado (modo privado) todo
// sigue funcionando mientras dure la pestaña, aunque no persista.
// Solo se usa desde Client Components.

const memory = new Map<string, string>();
const listeners = new Set<() => void>();

export function readItem(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return memory.get(key) ?? null;
  }
}

export function writeItem(key: string, value: string | null): void {
  try {
    if (value === null) localStorage.removeItem(key);
    else localStorage.setItem(key, value);
  } catch {
    if (value === null) memory.delete(key);
    else memory.set(key, value);
  }
  listeners.forEach((notify) => notify());
}

export function subscribe(onChange: () => void): () => void {
  listeners.add(onChange);
  // Sincroniza cambios hechos desde otras pestañas.
  window.addEventListener("storage", onChange);
  return () => {
    listeners.delete(onChange);
    window.removeEventListener("storage", onChange);
  };
}

export function parseJson(raw: string | null): unknown {
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    // JSON corrupto: se trata como ausente.
    return null;
  }
}
