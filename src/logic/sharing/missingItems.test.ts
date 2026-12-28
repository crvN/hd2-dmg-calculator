import { missingItems } from "./missingItems";

const allKnown = {
  enemyId: "hunter",
  isEnemyKnown: true,
  partId: "head",
  isPartKnown: true,
  weaponId: "railgun",
  isWeaponKnown: true,
};

describe("missingItems", () => {
  it("reports nothing when every item is known", () => {
    expect(missingItems(allKnown)).toEqual([]);
  });

  it("names an unknown weapon and body part, weapon first", () => {
    expect(
      missingItems({ ...allKnown, isWeaponKnown: false, isPartKnown: false }),
    ).toEqual([
      { label: "weapon", id: "railgun" },
      { label: "body part", id: "head" },
    ]);
  });

  it("names only the enemy when it is unknown, not its part", () => {
    expect(
      missingItems({ ...allKnown, isEnemyKnown: false, isPartKnown: false }),
    ).toEqual([{ label: "enemy", id: "hunter" }]);
  });

  it("does not report an item that has not been chosen", () => {
    expect(
      missingItems({
        enemyId: "",
        isEnemyKnown: false,
        partId: "",
        isPartKnown: false,
        weaponId: "",
        isWeaponKnown: false,
      }),
    ).toEqual([]);
  });
});
