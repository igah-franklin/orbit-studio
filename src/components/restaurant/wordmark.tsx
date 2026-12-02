import type { RestaurantContent } from "./types";
import styles from "./wordmark.module.css";

type Props = { mark: RestaurantContent["wordmark"]; name: string; compact?: boolean };

/** The restaurant's lockup; `compact` shows only its round seal. */
export default function Wordmark({ mark, name, compact = false }: Props) {
  return (
    <>
      <span className="sr-only">{name}</span>
      {compact ? (
        <span className={styles.seal} aria-hidden="true">
          {mark.seal}
        </span>
      ) : (
        <span className={styles.mark} aria-hidden="true">
          <span className={styles.primary}>{mark.primary}</span>
          {mark.secondary && <span className={styles.secondary}>{mark.secondary}</span>}
        </span>
      )}
    </>
  );
}
