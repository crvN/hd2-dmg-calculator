import type { CopyStatus } from "../hooks/useCopyLink";
import styles from "./CopyLinkButton.module.css";

type CopyLinkButtonProps = {
  status: CopyStatus;
  onCopy: () => void;
};

export function CopyLinkButton({ status, onCopy }: CopyLinkButtonProps) {
  return (
    <div className={styles.copyLink}>
      <button type="button" className={styles.button} onClick={onCopy}>
        {status === "copied" ? "Copied" : "Copy link"}
      </button>
      <span role="status">
        {status === "copied" && <span className="visually-hidden">Copied</span>}
        {status === "failed" && (
          <span className="warn">
            Could not copy. Copy the address from your browser instead.
          </span>
        )}
      </span>
    </div>
  );
}
