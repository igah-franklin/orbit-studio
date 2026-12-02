import styles from "./wordmark.module.css";

/** “Spices by VII” lockup. `compact` shows only the VII seal. */
export default function Wordmark({ compact = false }: { compact?: boolean }) {
  return (
    <>
      <span className="sr-only">Spices by VII</span>
      {compact ? (
        <span className={styles.seal} aria-hidden="true">
          VII
        </span>
      ) : (
        <span className={styles.mark} aria-hidden="true">
          <span className={styles.name}>Spices</span>
          <span className={styles.by}>
            by <b>VII</b>
          </span>
        </span>
      )}
    </>
  );
}
