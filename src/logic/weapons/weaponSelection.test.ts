import type { CatalogWeapon } from "../../data/catalogWeapons";
import { groupWeaponsByKind } from "./catalogWeapons";
import { resolveWeaponSelection } from "./weaponSelection";

function weapon(id: string, kind: string): CatalogWeapon {
  return {
    id,
    kind,
    name: id,
    standardDamage: 90,
    durableDamage: 23,
    penetration: 3,
    damageMode: "ballistic",
    explosiveDamage: 0,
    explosivePenetration: 3,
  };
}

const groups = groupWeaponsByKind([
  weapon("a/1", "support_weapon"),
  weapon("a/2", "support_weapon"),
  weapon("b/1", "primary"),
]);

describe("resolveWeaponSelection", () => {
  it("picks the first weapon when nothing is chosen", () => {
    const selection = resolveWeaponSelection(
      groups,
      { groupKind: "", weaponId: "" },
      false,
    );

    expect(selection.weapon?.id).toBe("a/1");
    expect(selection.status).toBe("found");
  });

  it("picks the first weapon of a chosen group", () => {
    const selection = resolveWeaponSelection(
      groups,
      { groupKind: "primary", weaponId: "" },
      false,
    );

    expect(selection.weapon?.id).toBe("b/1");
    expect(selection.status).toBe("found");
  });

  it("finds the group of a weapon known only by id", () => {
    const selection = resolveWeaponSelection(
      groups,
      { groupKind: "", weaponId: "b/1" },
      false,
    );

    expect(selection.group?.kind).toBe("primary");
    expect(selection.weapon?.id).toBe("b/1");
    expect(selection.status).toBe("found");
  });

  it("never substitutes a weapon that is not in the catalog", () => {
    const selection = resolveWeaponSelection(
      groups,
      { groupKind: "", weaponId: "gone/1" },
      false,
    );

    expect(selection.weapon).toBeUndefined();
    expect(selection.status).toBe("unknown");
  });

  it("waits for a refresh before calling a weapon unknown", () => {
    const selection = resolveWeaponSelection(
      groups,
      { groupKind: "", weaponId: "gone/1" },
      true,
    );

    expect(selection.weapon).toBeUndefined();
    expect(selection.status).toBe("loading");
  });

  it("keeps a found weapon usable during a refresh", () => {
    const selection = resolveWeaponSelection(
      groups,
      { groupKind: "", weaponId: "b/1" },
      true,
    );

    expect(selection.weapon?.id).toBe("b/1");
    expect(selection.status).toBe("found");
  });

  it("waits while no weapons are loaded", () => {
    const selection = resolveWeaponSelection(
      [],
      { groupKind: "", weaponId: "b/1" },
      true,
    );

    expect(selection.status).toBe("loading");
  });

  it("does not blame the link when the catalog is unavailable", () => {
    const selection = resolveWeaponSelection(
      [],
      { groupKind: "", weaponId: "b/1" },
      false,
    );

    expect(selection.weapon).toBeUndefined();
    expect(selection.status).toBe("loading");
  });
});
