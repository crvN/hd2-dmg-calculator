import { shareUrl, type SharedSelection } from "../logic/sharing";
import {
  copyText,
  currentShareUrl,
  readLinkedSelection,
  updateAddress,
  type AddressBar,
} from "./shareLink";

const PAGE_URL = "https://example.test/hd2-dmg-calculator/?ref=chat#top";

const selection: SharedSelection = {
  enemyId: "hunter",
  partId: "head",
  difficultyLevel: 7,
  weaponId: "x",
  chargeSeconds: null,
};

function fakeAddress(initialUrl: string = PAGE_URL) {
  let url = initialUrl;
  const replace = jest.fn((next: string) => {
    url = next;
  });
  const address: AddressBar = { href: () => url, replace };
  return { address, replace };
}

describe("readLinkedSelection", () => {
  it("reads the selection from the current address", () => {
    const { address } = fakeAddress(
      "https://example.test/hd2-dmg-calculator/?enemy=hunter&weapon=x",
    );

    expect(readLinkedSelection(address)).toMatchObject({
      enemyId: "hunter",
      weaponId: "x",
    });
  });
});

describe("currentShareUrl", () => {
  it("builds a link from the current address without changing it", () => {
    const { address, replace } = fakeAddress();

    expect(currentShareUrl(selection, address)).toBe(shareUrl(PAGE_URL, selection));
    expect(replace).not.toHaveBeenCalled();
  });
});

describe("updateAddress", () => {
  it("replaces the address with the selection", () => {
    const { address, replace } = fakeAddress();

    updateAddress(selection, address);

    expect(replace).toHaveBeenCalledWith(shareUrl(PAGE_URL, selection));
  });

  it("does not touch the address when nothing changed", () => {
    const { address, replace } = fakeAddress();

    updateAddress(selection, address);
    updateAddress(selection, address);

    expect(replace).toHaveBeenCalledTimes(1);
  });

  it("survives a browser that refuses address updates", () => {
    const address: AddressBar = {
      href: () => PAGE_URL,
      replace: () => {
        throw new Error("SecurityError");
      },
    };

    expect(() => updateAddress(selection, address)).not.toThrow();
  });
});

describe("copyText", () => {
  it("reports a successful copy", async () => {
    const writeText = jest.fn(() => Promise.resolve());

    await expect(copyText("x", { writeText })).resolves.toBe(true);
    expect(writeText).toHaveBeenCalledWith("x");
  });

  it("reports a refused copy", async () => {
    const writeText = () => Promise.reject(new Error("NotAllowedError"));

    await expect(copyText("x", { writeText })).resolves.toBe(false);
  });

  it("reports a missing clipboard", async () => {
    await expect(copyText("x", undefined)).resolves.toBe(false);
  });
});
