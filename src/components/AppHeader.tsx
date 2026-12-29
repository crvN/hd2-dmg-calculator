import styles from "./AppHeader.module.css";

export function AppHeader() {
  return (
    <header className={styles.header}>
      <h1>Helldivers 2 — shots to break</h1>
      <p className={styles.subtitle}>
        Armor (AP vs rating), durable mix, explosive AP and resistance. Educational helper; verify in-game.
      </p>
    </header>
  )
}
