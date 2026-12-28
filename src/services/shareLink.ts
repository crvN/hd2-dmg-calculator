import {
  selectionFromParams,
  shareUrl,
  type SharedSelection,
} from "../logic/sharing";

export type AddressBar = {
  href: () => string;
  replace: (url: string) => void;
};

/** Reads `window` only when called, so the module loads without one. */
const browserAddress: AddressBar = {
  href: () => window.location.href,
  // Replaces instead of pushing, so selection changes add no history entries.
  replace: (url) => window.history.replaceState(window.history.state, "", url),
};

export function readLinkedSelection(
  address: AddressBar = browserAddress,
): SharedSelection {
  return selectionFromParams(new URL(address.href()).searchParams);
}

export function currentShareUrl(
  selection: SharedSelection,
  address: AddressBar = browserAddress,
): string {
  return shareUrl(address.href(), selection);
}

/** Null removes the selection from the address. */
export function updateAddress(
  selection: SharedSelection | null,
  address: AddressBar = browserAddress,
): void {
  const currentUrl = address.href();
  const nextUrl = shareUrl(currentUrl, selection);
  if (nextUrl === currentUrl) return;
  try {
    address.replace(nextUrl);
  } catch {
    // Ignored: browsers throw when called too often; the next change retries.
  }
}

/** False when the browser did not allow copying. */
export async function copyText(
  text: string,
  // The DOM types claim a clipboard always exists; insecure pages have none.
  clipboard: Pick<Clipboard, "writeText"> | undefined = globalThis.navigator
    ?.clipboard,
): Promise<boolean> {
  if (!clipboard) return false;
  try {
    await clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}
