import { WIKI_FACTIONS, type WikiFactionId } from "../../data";

export type TargetChoice = {
  factionId: WikiFactionId;
  enemyId: string;
  partId: string;
};

/**
 * The target picker's state for a requested enemy and part; an empty id means
 * not chosen. Unknown ids are kept, so the UI can name them.
 */
export function targetChoiceFor(enemyId: string, partId: string): TargetChoice {
  const [defaultFaction] = WIKI_FACTIONS;
  const faction =
    WIKI_FACTIONS.find((row) => row.enemies.some((e) => e.id === enemyId)) ??
    defaultFaction;
  const chosenEnemyId = enemyId || (faction.enemies[0]?.id ?? "");
  const enemy = faction.enemies.find((e) => e.id === chosenEnemyId);
  // A part belongs to an enemy, so without one there is nothing to apply it to.
  const requestedPartId = enemyId ? partId : "";

  return {
    factionId: faction.id,
    enemyId: chosenEnemyId,
    partId: requestedPartId || (enemy?.parts[0]?.id ?? ""),
  };
}
