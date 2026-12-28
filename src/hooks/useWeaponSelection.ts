import { useMemo, useState } from "react";
import type { SharedSelection } from "../logic/sharing";
import {
  DEFAULT_WEAPON_TUNING,
  groupWeaponsByKind,
  resolveManualWeapon,
  resolveWeaponSelection,
  resolveWikiWeapon,
  weaponBehaviorFor,
  type WeaponTuning,
} from "../logic/weapons";
import type { DamageMode, EntryMode, WeaponShot } from "../types";
import { useWeaponCatalog } from "./useWeaponCatalog";

export function useWeaponSelection(
  entryMode: EntryMode,
  linked: SharedSelection,
) {
  const { weapons, dataVersion, status, isLoading } = useWeaponCatalog();

  const [groupKind, setGroupKind] = useState("");
  const [weaponId, setWeaponId] = useState(linked.weaponId);
  // Stays unclamped until the weapon loads: only its own behavior knows the limits.
  const [tuning, setTuning] = useState<WeaponTuning>({
    chargeSeconds: linked.chargeSeconds ?? 0,
  });

  const [standardDmg, setStandardDmg] = useState("95");
  const [durableDmg, setDurableDmg] = useState("23");
  const [penetration, setPenetration] = useState("2");
  const [explosiveDmg, setExplosiveDmg] = useState("150");
  const [explosivePenetration, setExplosivePenetration] = useState("3");
  const [damageMode, setDamageMode] = useState<DamageMode>("ballistic");

  const weaponGroups = useMemo(() => groupWeaponsByKind(weapons), [weapons]);

  const selection = useMemo(
    () =>
      resolveWeaponSelection(weaponGroups, { groupKind, weaponId }, isLoading),
    [weaponGroups, groupKind, weaponId, isLoading],
  );
  const { group: selectedGroup, weapon: selectedWeapon } = selection;

  const behavior = useMemo(
    () => weaponBehaviorFor(selectedWeapon),
    [selectedWeapon],
  );

  const activeTuning = behavior.clampTuning(tuning);

  const shot: WeaponShot =
    entryMode === "wiki"
      ? resolveWikiWeapon(selectedWeapon, behavior.damageMultiplier(activeTuning))
      : resolveManualWeapon({
          standardDamage: standardDmg,
          durableDamage: durableDmg,
          penetration,
          explosiveDamage: explosiveDmg,
          explosivePenetration,
          damageMode,
        });

  function handleWeaponChange(id: string) {
    setWeaponId(id);
    setTuning(DEFAULT_WEAPON_TUNING);
  }

  function handleGroupChange(kind: string) {
    setGroupKind(kind);
    handleWeaponChange("");
  }

  function handleChargeSecondsChange(seconds: number) {
    setTuning(behavior.clampTuning({ chargeSeconds: seconds }));
  }

  // A cache being refreshed may simply not have the chosen weapon yet.
  const isAwaitingWeapon = selection.status === "loading" && isLoading;

  return {
    shot,
    choice: {
      weaponId: selectedWeapon?.id ?? weaponId,
      chargeSeconds: behavior.sharedTuning(tuning)?.chargeSeconds ?? null,
      isWeaponFound: selection.status === "found",
      isWeaponUnknown: selection.status === "unknown",
    },
    catalogStatus: isAwaitingWeapon ? "loading" : status,
    catalogDataVersion: dataVersion,
    weaponCardProps: {
      entryMode,
      manual: {
        damageMode,
        onDamageModeChange: setDamageMode,
        standardDmg,
        onStandardDmgChange: setStandardDmg,
        durableDmg,
        onDurableDmgChange: setDurableDmg,
        penetration,
        onPenetrationChange: setPenetration,
        explosiveDmg,
        onExplosiveDmgChange: setExplosiveDmg,
        explosivePenetration,
        onExplosivePenetrationChange: setExplosivePenetration,
      },
      wiki: {
        weaponGroups,
        wikiGroupKind: selectedGroup?.kind ?? "",
        onWikiGroupChange: handleGroupChange,
        groupWeapons: selectedGroup?.weapons ?? [],
        wikiWeaponId: selectedWeapon?.id ?? "",
        onWikiWeaponChange: handleWeaponChange,
        selectedWeapon,
        control: behavior.controlModel(activeTuning),
        onChargeSecondsChange: handleChargeSecondsChange,
      },
    },
  };
}
