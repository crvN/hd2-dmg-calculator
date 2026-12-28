import { enemiesForWikiFaction } from "../../data";
import { targetChoiceFor } from "./targetSelection";

const DEFAULT_CHOICE = {
  factionId: "terminids",
  enemyId: "scavenger",
  partId: "main",
};

describe("targetChoiceFor", () => {
  it("starts at the first terminid when nothing is chosen", () => {
    expect(targetChoiceFor("", "")).toEqual(DEFAULT_CHOICE);
  });

  it("ignores a part without an enemy", () => {
    expect(targetChoiceFor("", "head")).toEqual(DEFAULT_CHOICE);
  });

  it("finds the faction of an enemy", () => {
    const [enemy] = enemiesForWikiFaction("automatons");
    const [part] = enemy.parts;

    expect(targetChoiceFor(enemy.id, part.id)).toEqual({
      factionId: "automatons",
      enemyId: enemy.id,
      partId: part.id,
    });
  });

  it("uses the first part when none is given", () => {
    expect(targetChoiceFor("hunter", "").partId).toBe("main");
  });

  it("keeps an unknown enemy", () => {
    expect(targetChoiceFor("gone", "head")).toEqual({
      factionId: "terminids",
      enemyId: "gone",
      partId: "head",
    });
  });

  it("keeps an unknown part", () => {
    expect(targetChoiceFor("hunter", "gone")).toMatchObject({
      enemyId: "hunter",
      partId: "gone",
    });
  });
});
