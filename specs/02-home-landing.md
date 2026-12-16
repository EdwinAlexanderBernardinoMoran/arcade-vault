# SPEC 02 — Home como landing page y biblioteca en `/games`

> **Estado:** Aprobado
> **Depende de:** SPEC 01
> **Fecha:** 2026-12-15
> **Objetivo:** Convertir `/` en la landing page de `references/templates/home-about/home.jsx` y mover la biblioteca y las páginas de juego a `/games`.

---

## Por qué existe este spec

SPEC 01 puso la biblioteca en `/`. La plantilla `home-about` añade una página de inicio que presenta el producto antes de llegar a los juegos. Este spec porta esa página y cambia las rutas de SPEC 01 para hacerle sitio.

`app/globals.css` no tiene los estilos del Home. La fuente es `references/templates/home-about/styles.css`.

---

## Alcance

**Dentro:**

- Home en `/` con las secciones de `home.jsx`, en este orden: hero con siluetas flotantes, "¿Por qué Arcade Vault?", "Juegos disponibles ahora", estadísticas, "Actividad en vivo", "Precios" con preguntas frecuentes y CTA final.
- Animación de aparición al hacer scroll (`.reveal`).
- Biblioteca actual movida de `/` a `/games`, sin cambios visuales ni de comportamiento.
- Detalle y reproductor renombrados de `/juegos/[id]` y `/juegos/[id]/jugar` a `/games/[id]` y `/games/[id]/jugar`.
- Enlace "Inicio" en el nav y en el panel móvil.
- Enlaces y redirecciones que hoy vuelven a `/` pasan a `/games`.
- Datos de actividad, top de jugadores y estadísticas como mock fijo en `lib/`.
- Estilos del Home portados a `app/globals.css`.

**Fuera de alcance (para otros specs):**

- Página "Acerca de" y formulario de contacto (`about.jsx`), junto con su enlace en el nav.
- Cambiar el Home según haya sesión iniciada o no.
- Actividad, ranking y estadísticas reales.
- Redirecciones desde las URLs antiguas (`/juegos/...`, `/?q=`, `/?cat=`).
- Cambios en el footer.
- Renombrar `/salon` y `/auth`.

---

## Modelo de datos

Un archivo nuevo, `lib/home.ts`, con los valores literales de `home.jsx`. No hay persistencia nueva.

```ts
// lib/home.ts
import type { GameColor } from "@/lib/games";

export interface RecentScore {
  player: string;
  game: string; // título visible, p. ej. "Caída"
  score: number;
  ago: string; // texto fijo, p. ej. "hace 2 min"
  color: GameColor;
}

export interface TopPlayer {
  rank: number;
  player: string;
  score: number;
}

export interface HomeStat {
  value: string; // "12+", "MILES", "GLOBAL"
  unit: string;
  detail: string;
}

export const RECENT_SCORES: readonly RecentScore[]; // 7 filas
export const TOP_PLAYERS: readonly TopPlayer[]; // 5 filas
export const HOME_STATS: readonly HomeStat[]; // 3 bloques
```

Convenciones:

- La vista previa de juegos usa `GAMES.slice(0, 6)` de `lib/games.ts`.
- Las puntuaciones se formatean con `formatScore` de `lib/format.ts`.
- Los textos de ventajas, precios y preguntas frecuentes viven en su componente, no en `lib/`.

---

## Mapa de navegación

| Origen                                                | Destino       |
| ----------------------------------------------------- | ------------- |
| Logo y enlace "Inicio" del nav                        | `/`           |
| Enlace "Biblioteca" del nav                           | `/games`      |
| "Explorar juegos", "Ver todos", "Insertar moneda"     | `/games`      |
| "Crear cuenta" (hero) y "Empezar gratis" (precios)    | `/auth`       |
| Tarjeta de la vista previa                            | `/games/[id]` |
| "Ver salón →"                                         | `/salon`      |
| Envío de `/auth` y "Jugar como invitado"              | `/games`      |
| Botones de volver: detalle, fin de juego, salón y 404 | `/games`      |

En el nav, "Inicio" está activo solo en `/`. "Biblioteca" está activo en `/games` y en sus subrutas.

---

## Plan de implementación

Antes de empezar, leer en `node_modules/next/dist/docs/` la guía de páginas, rutas dinámicas y Client Components con `cacheComponents`. Usar la skill `/frontend-design` al construir la interfaz.

1. **Mover la biblioteca.** Crear `app/games/page.tsx` con el contenido de `app/page.tsx`, con `PageProps<"/games">` y título "Biblioteca". Hacer que `libraryHref` en `lib/games.ts` devuelva rutas bajo `/games`. Dejar `app/page.tsx` como redirección temporal a `/games`.
2. **Renombrar las rutas de juego.** Mover `app/juegos/` a `app/games/`, actualizar sus `PageProps` y los enlaces de `components/game-card.tsx`, `components/game-player.tsx` y `app/games/[id]/page.tsx`.
3. **Actualizar destinos.** Cambiar a `/games` las redirecciones de `components/auth-form.tsx` y los botones de volver de `components/game-over-dialog.tsx`, `components/hall-of-fame.tsx`, `app/games/[id]/page.tsx` y `app/not-found.tsx`.
4. **Actualizar el nav.** En `components/nav.tsx`, añadir "Inicio", apuntar "Biblioteca" a `/games` y ajustar `sectionOf`.
5. **Datos mock.** Crear `lib/home.ts`.
6. **Estilos.** Portar a `app/globals.css` los bloques del Home de `home-about/styles.css`, incluidos actividad, precios, `.lb-link`, `.reveal` y sus media queries. No duplicar reglas ni `@keyframes` que ya existan. Con `prefers-reduced-motion`, desactivar las animaciones nuevas y mostrar `.reveal` sin transición.
7. **Hero.** Crear `components/home/hero.tsx` y `components/home/floating-silhouettes.tsx`. Reemplazar la redirección de `app/page.tsx` por el Home con el hero.
8. **Aparición al hacer scroll.** Crear `components/home/reveal.tsx` (cliente, con `IntersectionObserver`) como envoltorio de cada sección.
9. **Ventajas y juegos.** Crear `components/home/section-head.tsx`, `features.tsx`, `feature-icon.tsx`, `games-preview.tsx` y `mini-card.tsx`, y montarlos en `app/page.tsx`.
10. **Estadísticas y actividad.** Crear `components/home/stats.tsx` y `components/home/activity.tsx`.
11. **Precios y CTA final.** Crear `components/home/pricing.tsx` y `components/home/final-cta.tsx`.

Cada paso deja la app ejecutable con `npm run dev`.

---

## Criterios de aceptación

- [x] `npm run lint` y `npm run build` terminan sin errores.
- [x] `/` muestra las siete secciones en el orden indicado en el alcance.
- [x] La vista previa muestra los 6 primeros juegos de `GAMES`.
- [x] "Actividad en vivo" muestra 7 puntuaciones y el top muestra 5 jugadores.
- [x] Cada botón y enlace del Home lleva al destino del mapa de navegación.
- [x] `/games` muestra las 8 tarjetas.
- [x] En `/games`, buscar o elegir categoría mantiene la ruta `/games` con `?q=` y `?cat=`.
- [x] `/games/bloque-buster` muestra el detalle y `/games/bloque-buster/jugar` el reproductor.
- [x] `/games/no-existe` y `/juegos/bloque-buster` muestran la página 404.
- [x] Enviar `/auth` y "Jugar como invitado" llevan a `/games`.
- [x] Los botones de volver de detalle, fin de juego, salón y 404 llevan a `/games`.
- [x] El nav marca "Inicio" solo en `/` y "Biblioteca" en `/games` y sus subrutas.
- [x] Las secciones bajo el hero aparecen al hacer scroll.
- [x] Con movimiento reducido activado, todo el contenido es visible y las siluetas no se mueven.
- [x] A 360 px de ancho, `/` no tiene scroll horizontal y "Inicio" está en el panel móvil.
- [x] La consola no muestra errores de hidratación en `/`.

---

## Decisiones

- **Sí:** Home en `/` y biblioteca en `/games`. El Home es la landing page.
- **Sí:** renombrar `/juegos/...` a `/games/...`, para no mezclar dos nombres para lo mismo. `/jugar`, `/salon` y `/auth` se quedan en español.
- **Sí:** tras entrar en `/auth` o volver desde un juego se va a `/games`. **No:** volver a la landing, porque aleja al jugador de los juegos.
- **Sí:** actividad y estadísticas como mock fijo, aunque digan "12+ juegos" y hoy haya 8. **No:** derivarlas de `GAMES` ni quitar las secciones.
- **Sí:** el Home es igual con o sin sesión, como la plantilla.
- **No:** redirecciones desde las URLs antiguas. El proyecto solo tiene datos mock.
- **Sí:** clases del Home en `app/globals.css`, consumidas solo desde `components/home/`. Sigue la convención de SPEC 01.
- **Sí:** tarjetas y botones como `Link` y `ButtonLink`. **No:** `div` con `onClick` como en la plantilla, porque no son accesibles.

---

## Riesgos

| Riesgo                                                                    | Mitigación                                                               |
| ------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| El contenido `.reveal` queda invisible si el JavaScript no carga          | Ocultarlo solo cuando el componente cliente ya está montado.             |
| Las clases portadas chocan con reglas existentes (`.btn.pulse`, `.blink`) | Comparar antes de copiar y añadir solo lo que falte.                     |
| Queda algún enlace apuntando a `/juegos` o usando `/` como biblioteca     | Buscar `juegos` y `href="/"` en `app/`, `components/` y `lib/` al final. |

---

## Lo que **no** está en este spec

- Página "Acerca de" ni formulario de contacto.
- Datos reales de actividad o ranking.
- Home distinto para usuarios con sesión.
- Redirecciones desde las URLs antiguas.

Cada uno, si se hace, va en su propio spec.
