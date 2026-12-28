import {
  selectionFromParams,
  shareUrl,
  type SharedSelection,
} from "./shareParams";

const railgunAtHunter: SharedSelection = {
  enemyId: "hunter",
  partId: "head",
  difficultyLevel: 7,
  weaponId: "rs-422-railgun/RS-422 P & more",
  chargeSeconds: 1.25,
};
const PAGE = "https://example.test/hd2-dmg-calculator/";
const read = (query: string) => selectionFromParams(new URLSearchParams(query));

describe("shareUrl", () => {
  it("restores the same selection when the link is read back", () => {
    const url = new URL(shareUrl(PAGE, railgunAtHunter));
    expect(url.pathname).toBe("/hd2-dmg-calculator/");
    expect(selectionFromParams(url.searchParams)).toEqual(railgunAtHunter);
  });

  it("leaves charge out for a weapon without a charge control", () => {
    const url = shareUrl(`${PAGE}?charge=2`, {
      ...railgunAtHunter,
      chargeSeconds: null,
    });
    expect(new URL(url).searchParams.has("charge")).toBe(false);
  });

  it("keeps a zero charge", () => {
    const url = shareUrl(PAGE, { ...railgunAtHunter, chargeSeconds: 0 });
    expect(new URL(url).searchParams.get("charge")).toBe("0");
  });

  it("leaves out parameters that have nothing chosen", () => {
    const url = shareUrl(`${PAGE}?part=head`, {
      ...railgunAtHunter,
      partId: "",
    });
    expect(new URL(url).searchParams.has("part")).toBe(false);
  });

  it("removes only its own parameters when there is no selection", () => {
    expect(shareUrl(`${PAGE}?enemy=hunter&weapon=x&utm=chat#top`, null)).toBe(
      `${PAGE}?utm=chat#top`,
    );
  });
});

describe("selectionFromParams", () => {
  it("reads an address without parameters as nothing chosen", () => {
    expect(read("")).toEqual({
      enemyId: "",
      partId: "",
      difficultyLevel: 10,
      weaponId: "",
      chargeSeconds: null,
    });
  });

  it.each([
    ["abc", 10],
    ["", 10],
    ["Infinity", 10],
    ["0", 1],
    ["-3", 1],
    ["99", 10],
    ["6.6", 7],
  ])("reads difficulty %p as level %p", (text, level) => {
    expect(read(`difficulty=${text}`).difficultyLevel).toBe(level);
  });

  it.each(["abc", "", "Infinity"])("ignores an unreadable charge %p", (text) => {
    expect(read(`charge=${text}`).chargeSeconds).toBeNull();
  });

  it("uses the first of repeated parameters", () => {
    expect(read("enemy=hunter&enemy=hulk").enemyId).toBe("hunter");
  });
});
