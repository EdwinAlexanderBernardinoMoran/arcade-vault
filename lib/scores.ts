export interface ScoreRow {
  rank: number;
  name: string;
  score: number;
  date: string; // "dd/mm/2026"
}

const PLAYERS = [
  "PX_KAI", "NEONFOX", "Z3R0COOL", "M00NRYU", "VAULT_07", "GLITCHA",
  "ATARI_KID", "CYBER_LU", "MAGENTA88", "SCANLINE", "BIT_LORD", "ARKADYA",
  "DROID_X", "RGB_QUEEN", "PIXEL_DAD", "RETROVIRA", "VECTORX", "JOY_STK",
];

// Hash FNV-1a de 32 bits: semilla estable y distinta para cada id de juego.
function hashSeed(value: string): number {
  let hash = 0x811c9dc5;
  for (const char of value) {
    hash ^= char.codePointAt(0) ?? 0;
    hash = Math.imul(hash, 0x01000193);
  }
  return hash >>> 0;
}

// Tabla de posiciones simulada de un juego. La misma para todas las pantallas
// (detalle y Salón de la Fama), con más o menos filas según `count`.
export function getLeaderboard(gameId: string, count = 12): ScoreRow[] {
  return seededScores(hashSeed(gameId), count);
}

function seededScores(seed: number, count = 12): ScoreRow[] {
  let state = seed;
  const random = () => {
    state = (state * 9301 + 49297) % 233280;
    return state / 233280;
  };
  const used = new Set<string>();
  const rows: ScoreRow[] = [];
  for (let index = 0; index < count; index++) {
    let name: string;
    do {
      name = PLAYERS[Math.floor(random() * PLAYERS.length)];
    } while (used.has(name) && used.size < PLAYERS.length);
    used.add(name);
    const base = Math.floor(50000 + random() * 250000);
    const score = base - index * Math.floor(2000 + random() * 4000);
    const day = String(1 + Math.floor(random() * 28)).padStart(2, "0");
    const month = String(1 + Math.floor(random() * 12)).padStart(2, "0");
    rows.push({
      rank: index + 1,
      name,
      score: Math.max(score, 1000),
      date: `${day}/${month}/2026`,
    });
  }
  return rows
    .toSorted((first, second) => second.score - first.score)
    .map((row, index) => ({ ...row, rank: index + 1 }));
}
