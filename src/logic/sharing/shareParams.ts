import { DEFAULT_DIFFICULTY_LEVEL, DIFFICULTIES } from "../../data/difficulties";

export type SharedSelection = {
  enemyId: string;
  partId: string;
  difficultyLevel: number;
  weaponId: string;
  /** Null for weapons without a charge control. */
  chargeSeconds: number | null;
};

const PARAM_NAMES = {
  enemyId: "enemy",
  partId: "part",
  difficultyLevel: "difficulty",
  weaponId: "weapon",
  chargeSeconds: "charge",
} as const satisfies Record<keyof SharedSelection, string>;

/** Null for missing or unreadable text; `Number("")` alone would give 0. */
function finiteNumber(text: string): number | null {
  if (text.trim() === "") return null;
  const value = Number(text);
  return Number.isFinite(value) ? value : null;
}

function difficultyFromText(text: string): number {
  const value = finiteNumber(text);
  if (value === null) return DEFAULT_DIFFICULTY_LEVEL;
  const levels = DIFFICULTIES.map((difficulty) => difficulty.level);
  const highest = Math.max(...levels);
  return Math.min(highest, Math.max(Math.min(...levels), Math.round(value)));
}

/** An empty string means the parameter is absent. */
export function selectionFromParams(params: URLSearchParams): SharedSelection {
  const text = (name: string) => params.get(name) ?? "";
  return {
    enemyId: text(PARAM_NAMES.enemyId),
    partId: text(PARAM_NAMES.partId),
    difficultyLevel: difficultyFromText(text(PARAM_NAMES.difficultyLevel)),
    weaponId: text(PARAM_NAMES.weaponId),
    // Not clamped here: the limits depend on the weapon.
    chargeSeconds: finiteNumber(text(PARAM_NAMES.chargeSeconds)),
  };
}

/** Null removes the selection parameters; the rest of the address is kept. */
export function shareUrl(
  currentUrl: string,
  selection: SharedSelection | null,
): string {
  const url = new URL(currentUrl);
  for (const name of Object.values(PARAM_NAMES)) url.searchParams.delete(name);
  if (selection === null) return url.toString();
  for (const [field, name] of Object.entries(PARAM_NAMES)) {
    const value = selection[field as keyof SharedSelection];
    if (value !== null && value !== "") url.searchParams.set(name, String(value));
  }
  return url.toString();
}
