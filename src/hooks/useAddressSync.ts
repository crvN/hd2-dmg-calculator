import { useEffect } from "react";
import type { SharedSelection } from "../logic/sharing";
import { updateAddress } from "../services";

/** A dragged slider changes many times a second, and browsers limit address updates. */
const ADDRESS_DELAY_MS = 250;

/** Undefined: not known yet, so the address is left alone. Null: remove the parameters. */
export function useAddressSync(
  selection: SharedSelection | null | undefined,
): void {
  useEffect(() => {
    if (selection === undefined) return;
    const timer = setTimeout(() => updateAddress(selection), ADDRESS_DELAY_MS);
    return () => clearTimeout(timer);
  }, [selection]);
}
