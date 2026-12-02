"use client";

import { useSyncExternalStore } from "react";
import { menuStore } from "./store";
import styles from "./mobile-menu.module.css";

/** Round “menu” button, shown below 960px. Several can share the one overlay. */
export default function MenuTrigger({ className }: { className?: string }) {
  const { open } = useSyncExternalStore(menuStore.subscribe, menuStore.get, menuStore.getServer);
  return (
    <button
      type="button"
      className={className ? `${styles.trigger} ${className}` : styles.trigger}
      aria-label="Open menu"
      aria-haspopup="dialog"
      aria-expanded={open}
      aria-controls="mobile-menu"
      onClick={(e) => menuStore.open(e.currentTarget)}
    >
      <span className={styles.bars} aria-hidden="true">
        <i />
        <i />
      </span>
    </button>
  );
}
