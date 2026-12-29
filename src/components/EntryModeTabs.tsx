import type { EntryMode } from "../types";
import styles from "./EntryModeTabs.module.css";

type EntryModeTabsProps = {
  entryMode: EntryMode;
  onChange: (mode: EntryMode) => void;
};

export function EntryModeTabs({ entryMode, onChange }: EntryModeTabsProps) {
  return (
    <div className={styles.tabs} role="tablist" aria-label="Input mode">
      <button
        type="button"
        role="tab"
        aria-selected={entryMode === "wiki"}
        className={`${styles.tab} ${entryMode === "wiki" ? styles.active : ""}`}
        onClick={() => onChange("wiki")}
      >
        Wiki presets (WIP)
      </button>
      <button
        type="button"
        role="tab"
        aria-selected={entryMode === "manual"}
        className={`${styles.tab} ${entryMode === "manual" ? styles.active : ""}`}
        onClick={() => onChange("manual")}
      >
        Custom numbers
      </button>
    </div>
  );
}
