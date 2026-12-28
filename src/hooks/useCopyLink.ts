import { useEffect, useState } from "react";
import type { SharedSelection } from "../logic/sharing";
import { copyText, currentShareUrl } from "../services";

export type CopyStatus = "idle" | "copied" | "failed";

const STATUS_RESET_MS = 2000;

export function useCopyLink(selection: SharedSelection | undefined) {
  const [copyStatus, setCopyStatus] = useState<CopyStatus>("idle");

  useEffect(() => {
    if (copyStatus === "idle") return;
    const timer = setTimeout(() => setCopyStatus("idle"), STATUS_RESET_MS);
    return () => clearTimeout(timer);
  }, [copyStatus]);

  function copyLink() {
    if (!selection) return;
    // So that a repeated copy restarts the reset timer and is announced again.
    setCopyStatus("idle");
    // Built from the selection: the address bar may still be behind it.
    copyText(currentShareUrl(selection)).then((isCopied) =>
      setCopyStatus(isCopied ? "copied" : "failed"),
    );
  }

  return { copyStatus, copyLink };
}
