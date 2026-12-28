export type MissingItem = {
  label: "weapon" | "enemy" | "body part";
  id: string;
};

/** The chosen ids that match nothing; an empty id means not chosen. */
export function missingItems(input: {
  enemyId: string;
  isEnemyKnown: boolean;
  partId: string;
  isPartKnown: boolean;
  weaponId: string;
  isWeaponKnown: boolean;
}): MissingItem[] {
  const { enemyId, partId, weaponId } = input;
  const missing: MissingItem[] = [];
  if (weaponId && !input.isWeaponKnown) {
    missing.push({ label: "weapon", id: weaponId });
  }
  if (enemyId && !input.isEnemyKnown) {
    missing.push({ label: "enemy", id: enemyId });
  } else if (partId && !input.isPartKnown) {
    // Only for a known enemy: an unknown one has no parts to look in.
    missing.push({ label: "body part", id: partId });
  }
  return missing;
}
