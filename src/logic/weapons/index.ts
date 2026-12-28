export {
  DEFAULT_WEAPON_TUNING,
  weaponBehaviorFor,
  type ChargeControlModel,
  type WeaponBehavior,
  type WeaponControlModel,
  type WeaponTuning,
} from "./behavior";
export {
  chargeDamageMultiplier,
  chargeHeatPercent,
  clampChargeSeconds,
  railgunUnsafeChargeMultiplier,
} from "./charge";
export {
  resolveManualWeapon,
  resolveWikiWeapon,
  type ManualWeaponFields,
} from "./resolveWeapon";
export {
  catalogWeaponsFrom,
  groupWeaponsByKind,
  penetrationRating,
  primaryWeaponsFrom,
  stratagemWeaponsFrom,
  type WeaponGroup,
} from "./catalogWeapons";
export {
  resolveWeaponSelection,
  type WeaponChoice,
  type WeaponSelection,
} from "./weaponSelection";
