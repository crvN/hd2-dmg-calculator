import { useMemo, useState } from "react";
import {
  enemiesForWikiFaction,
  WIKI_FACTIONS,
  type WikiFactionId,
} from "../data";
import { DIFFICULTIES } from "../data/difficulties";
import type { SharedSelection } from "../logic/sharing";
import {
  formatHitPoints,
  partImageModels,
  partOptionLabel,
  resolveManualTarget,
  resolveWikiTarget,
  targetChoiceFor,
} from "../logic/targets";
import type { EntryMode, TargetStats } from "../types";

export function useTargetSelection(
  entryMode: EntryMode,
  linked: SharedSelection,
) {
  const [initialChoice] = useState(() =>
    targetChoiceFor(linked.enemyId, linked.partId),
  );

  const [factionId, setFactionId] = useState(initialChoice.factionId);
  const [enemyId, setEnemyId] = useState(initialChoice.enemyId);
  const [partId, setPartId] = useState(initialChoice.partId);
  const [difficulty, setDifficulty] = useState(linked.difficultyLevel);

  const [hp, setHp] = useState("100");
  const [durablePct, setDurablePct] = useState("30");
  const [armor, setArmor] = useState("2");
  const [explosiveResist, setExplosiveResist] = useState("0");

  const enemies = useMemo(
    () => enemiesForWikiFaction(factionId),
    [factionId],
  );

  const selectedEnemy = useMemo(
    () => enemies.find((enemy) => enemy.id === enemyId),
    [enemies, enemyId],
  );

  const selectedPart = useMemo(
    () => selectedEnemy?.parts.find((part) => part.id === partId),
    [selectedEnemy, partId],
  );

  const partOptions = useMemo(
    () =>
      (selectedEnemy?.parts ?? []).map((part) => ({
        id: part.id,
        label: partOptionLabel(part),
      })),
    [selectedEnemy],
  );

  const partImages = useMemo(
    () =>
      selectedEnemy && selectedPart
        ? partImageModels(selectedPart, selectedEnemy.name)
        : [],
    [selectedEnemy, selectedPart],
  );

  const wikiStats = resolveWikiTarget(
    selectedPart,
    selectedEnemy?.parts ?? [],
    difficulty,
  );

  const stats: TargetStats =
    entryMode === "wiki"
      ? wikiStats
      : resolveManualTarget({
          hitPoints: hp,
          durablePercent: durablePct,
          armorRating: armor,
          explosiveResistPercent: explosiveResist,
        });

  function handleFactionChange(id: WikiFactionId) {
    setFactionId(id);
    const firstEnemy = enemiesForWikiFaction(id)[0];
    if (!firstEnemy) return;
    setEnemyId(firstEnemy.id);
    setPartId(firstEnemy.parts[0]?.id ?? "");
  }

  function handleEnemyChange(id: string) {
    setEnemyId(id);
    const enemy = enemies.find((candidate) => candidate.id === id);
    setPartId(enemy?.parts[0]?.id ?? "");
  }

  return {
    stats,
    choice: {
      enemyId,
      partId,
      difficultyLevel: difficulty,
      isEnemyKnown: selectedEnemy !== undefined,
      isPartKnown: selectedPart !== undefined,
    },
    targetCardProps: {
      entryMode,
      manual: {
        hp,
        onHpChange: setHp,
        durablePct,
        onDurablePctChange: setDurablePct,
        armor,
        onArmorChange: setArmor,
        explosiveResist,
        onExplosiveResistChange: setExplosiveResist,
      },
      wiki: {
        wikiFactionId: factionId,
        wikiFactions: WIKI_FACTIONS,
        onWikiFactionChange: handleFactionChange,
        difficulties: DIFFICULTIES,
        wikiDifficulty: difficulty,
        onWikiDifficultyChange: setDifficulty,
        wikiEnemyId: enemyId,
        wikiPartId: selectedPart?.id ?? "",
        selectedEnemy,
        selectedPart,
        partOptions,
        partStats: wikiStats,
        partHitPointsLabel: formatHitPoints(wikiStats.hitPoints),
        partImages,
        enemies,
        onWikiEnemyChange: handleEnemyChange,
        onWikiPartChange: setPartId,
      },
    },
  };
}
