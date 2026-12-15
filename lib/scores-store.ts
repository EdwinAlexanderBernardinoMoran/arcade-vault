import { parseJson, readItem, writeItem } from "@/lib/storage";

const SCORES_KEY = "av_scores";

export interface SavedScore {
  game: string;
  score: number;
  name: string;
  at: number;
}

function isSavedScore(value: unknown): value is SavedScore {
  return (
    typeof value === "object" &&
    value !== null &&
    "game" in value &&
    typeof value.game === "string" &&
    "score" in value &&
    typeof value.score === "number" &&
    "name" in value &&
    typeof value.name === "string" &&
    "at" in value &&
    typeof value.at === "number"
  );
}

// Descarta entradas que no cumplan la forma esperada (datos corruptos o
// editados a mano) en lugar de confiar en un cast.
export function readScores(): SavedScore[] {
  const parsed = parseJson(readItem(SCORES_KEY));
  return Array.isArray(parsed) ? parsed.filter(isSavedScore) : [];
}

export function saveScore(entry: Omit<SavedScore, "at">): void {
  writeItem(
    SCORES_KEY,
    JSON.stringify([...readScores(), { ...entry, at: Date.now() }]),
  );
}
