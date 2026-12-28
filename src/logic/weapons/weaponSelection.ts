import type { CatalogWeapon } from "../../data/catalogWeapons";
import type { WeaponGroup } from "./catalogWeapons";

/** What the player or a shared link asked for; an empty string means nothing was chosen. */
export type WeaponChoice = { groupKind: string; weaponId: string };

export type WeaponSelection = {
  group?: WeaponGroup;
  weapon?: CatalogWeapon;
  status: "found" | "loading" | "unknown";
};

/** A chosen weapon id is never swapped for another weapon; only an empty choice gets a default. */
export function resolveWeaponSelection(
  groups: WeaponGroup[],
  choice: WeaponChoice,
  isCatalogLoading: boolean,
): WeaponSelection {
  const chosenGroup =
    groups.find((group) => group.kind === choice.groupKind) ?? groups[0];
  const owningGroup = groups.find((group) =>
    group.weapons.some((candidate) => candidate.id === choice.weaponId),
  );
  const group = owningGroup ?? chosenGroup;
  const weapon = choice.weaponId
    ? owningGroup?.weapons.find((candidate) => candidate.id === choice.weaponId)
    : chosenGroup?.weapons[0];

  if (weapon) return { group, weapon, status: "found" };
  // Without any groups there is no catalog to say the weapon is missing from.
  const isUndecided = isCatalogLoading || groups.length === 0;
  return { group, status: isUndecided ? "loading" : "unknown" };
}
