import { useEffect, useRef, useState } from "react";
import type { SharedSelection } from "../logic/sharing";
import { copyText, currentShareUrl } from "../services";

export type CopyStatus = "idle" | "copied" | "failed";

/** The outcome of a copy, with the selection whose link it was. */
type CopyResult = {
  status: "copied" | "failed";
  selection: SharedSelection;
};

/** A failure has no reset: its message must stay long enough to act on. */
const COPIED_RESET_MS = 2000;

export function useCopyLink(selection: SharedSelection | undefined) {
  const [result, setResult] = useState<CopyResult | null>(null);
  const latestAttempt = useRef(0);

  useEffect(() => {
    if (result?.status !== "copied") return;
    const timer = setTimeout(() => setResult(null), COPIED_RESET_MS);
    return () => clearTimeout(timer);
  }, [result]);

  const copyStatus: CopyStatus =
    result && result.selection === selection ? result.status : "idle";

  function copyLink() {
    if (!selection) return;
    const attempt = ++latestAttempt.current;
    // So that a repeated copy is announced again.
    setResult(null);
    // Built from the selection: the address bar may still be behind it.
    copyText(currentShareUrl(selection)).then((isCopied) => {
      if (attempt !== latestAttempt.current) return;
      setResult({ status: isCopied ? "copied" : "failed", selection });
    });
  }

  return { copyStatus, copyLink };
}
