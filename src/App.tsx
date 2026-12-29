import { AppHeader } from "./components/AppHeader";
import { CopyLinkButton } from "./components/CopyLinkButton";
import { EntryModeTabs } from "./components/EntryModeTabs";
import { MissingItemsNote } from "./components/MissingItemsNote";
import { ResultCard } from "./components/ResultCard";
import { TargetCard } from "./components/TargetCard";
import { WeaponCard } from "./components/WeaponCard";
import { WikiDataNote } from "./components/WikiDataNote";
import { useCopyLink } from "./hooks/useCopyLink";
import { useShotCalculator } from "./hooks/useShotCalculator";
import "./App.css";
import styles from "./App.module.css";

export default function App() {
  const {
    entryMode,
    setEntryMode,
    outcome,
    canShowResult,
    shareSelection,
    missing,
    catalogStatus,
    catalogDataVersion,
    targetCardProps,
    weaponCardProps,
  } = useShotCalculator();
  const { copyStatus, copyLink } = useCopyLink(shareSelection);

  return (
    <div className={styles.app}>
      <AppHeader />
      <EntryModeTabs entryMode={entryMode} onChange={setEntryMode} />

      {entryMode === "wiki" && (
        <WikiDataNote status={catalogStatus} dataVersion={catalogDataVersion} />
      )}

      <div className={styles.grid}>
        <TargetCard {...targetCardProps} />
        <WeaponCard {...weaponCardProps} />
      </div>

      {missing.length > 0 && <MissingItemsNote items={missing} />}
      {canShowResult && (
        <ResultCard outcome={outcome}>
          {shareSelection && (
            <CopyLinkButton status={copyStatus} onCopy={copyLink} />
          )}
        </ResultCard>
      )}
    </div>
  );
}
