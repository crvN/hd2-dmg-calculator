import { useMemo, useState } from "react";
import { calculateShot } from "../logic/damage";
import { missingItems, type SharedSelection } from "../logic/sharing";
import { readLinkedSelection } from "../services";
import type { EntryMode } from "../types";
import { useAddressSync } from "./useAddressSync";
import { useTargetSelection } from "./useTargetSelection";
import { useWeaponSelection } from "./useWeaponSelection";

export function useShotCalculator() {
  const [entryMode, setEntryMode] = useState<EntryMode>("wiki");
  const [linked] = useState(readLinkedSelection);

  const target = useTargetSelection(entryMode, linked);
  const weapon = useWeaponSelection(entryMode, linked);

  const { enemyId, partId, difficultyLevel, isEnemyKnown, isPartKnown } =
    target.choice;
  const { weaponId, chargeSeconds, isWeaponFound, isWeaponUnknown } =
    weapon.choice;
  const isComplete = isEnemyKnown && isPartKnown && isWeaponFound;

  // Keeps its identity while the values do, so the address timer is not restarted.
  const wikiSelection = useMemo<SharedSelection | undefined>(
    () =>
      isComplete
        ? { enemyId, partId, difficultyLevel, weaponId, chargeSeconds }
        : undefined,
    [isComplete, enemyId, partId, difficultyLevel, weaponId, chargeSeconds],
  );
  const isWikiMode = entryMode === "wiki";
  useAddressSync(isWikiMode ? wikiSelection : null);

  return {
    entryMode,
    setEntryMode,
    outcome: calculateShot({ ...target.stats, ...weapon.shot }),
    canShowResult: !isWikiMode || wikiSelection !== undefined,
    shareSelection: isWikiMode ? wikiSelection : undefined,
    missing: isWikiMode
      ? missingItems({
          enemyId,
          isEnemyKnown,
          partId,
          isPartKnown,
          weaponId,
          isWeaponKnown: !isWeaponUnknown,
        })
      : [],
    catalogStatus: weapon.catalogStatus,
    catalogDataVersion: weapon.catalogDataVersion,
    targetCardProps: target.targetCardProps,
    weaponCardProps: weapon.weaponCardProps,
  };
}
