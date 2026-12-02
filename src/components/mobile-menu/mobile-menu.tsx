"use client";

import { useEffect, useRef, useSyncExternalStore, type CSSProperties, type ReactNode } from "react";
import { ThemeToggle } from "@/components/theme";
import { menuStore } from "./store";
import styles from "./mobile-menu.module.css";

type Link = { label: string; href: string };

type Props = {
  /** Brand shown at the top of the sheet. */
  brand: ReactNode;
  links: readonly Link[];
  cta: Link;
  /** Small print at the bottom, e.g. [{ label: "Hours", lines: ["Daily · 8 – 22"] }]. */
  info?: readonly { label: string; lines: readonly string[] }[];
};

/**
 * Full-screen mobile menu. Grows as a circle out of the trigger that opened it,
 * then staggers the links up. Escape, a link tap or the close button dismiss it;
 * focus moves in on open and back to the trigger on close; the page doesn't scroll behind it.
 */
export default function MobileMenu({ brand, links, cta, info }: Props) {
  const { open, origin, opener } = useSyncExternalStore(menuStore.subscribe, menuStore.get, menuStore.getServer);
  const panel = useRef<HTMLDivElement>(null);
  const firstLink = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (!open) return;
    root.style.overflow = "hidden";
    const focus = setTimeout(() => firstLink.current?.focus({ preventScroll: true }), 350);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") menuStore.close();
      // keep Tab inside the sheet
      if (e.key === "Tab" && panel.current) {
        const items = panel.current.querySelectorAll<HTMLElement>("a, button");
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    // Close if the viewport grows past the mobile breakpoint.
    const mq = matchMedia("(min-width: 960px)");
    const onWide = (e: MediaQueryListEvent) => e.matches && menuStore.close();
    document.addEventListener("keydown", onKey);
    mq.addEventListener("change", onWide);
    return () => {
      clearTimeout(focus);
      root.style.overflow = "";
      document.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onWide);
      opener?.focus({ preventScroll: true });
    };
  }, [open, opener]);

  return (
    <div
      ref={panel}
      id="mobile-menu"
      className={styles.sheet}
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      data-open={open || undefined}
      inert={!open}
      style={{ "--x": `${origin.x}px`, "--y": `${origin.y}px` } as CSSProperties}
    >
      <div className={styles.glow} aria-hidden="true" />

      <div className={styles.top}>
        <div className={styles.brand}>{brand}</div>
        <div className={styles.topActions}>
          <ThemeToggle />
          <button type="button" className={styles.close} aria-label="Close menu" onClick={menuStore.close}>
            <span className={styles.bars} aria-hidden="true">
              <i />
              <i />
            </span>
          </button>
        </div>
      </div>

      <nav className={styles.nav} aria-label="Mobile">
        <ol>
          {links.map((l, i) => (
            <li key={l.href} style={{ "--i": i } as CSSProperties}>
              <a ref={i === 0 ? firstLink : undefined} href={l.href} onClick={menuStore.close}>
                <span className={styles.num}>{String(i + 1).padStart(2, "0")}</span>
                <span className={styles.label}>{l.label}</span>
                <span className={styles.go} aria-hidden="true">
                  →
                </span>
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <div className={styles.bottom} style={{ "--i": links.length } as CSSProperties}>
        <a className={styles.cta} href={cta.href} onClick={menuStore.close}>
          {cta.label}
          <span aria-hidden="true">→</span>
        </a>
        {info && info.length > 0 && (
          <dl className={styles.info}>
            {info.map((block) => (
              <div key={block.label}>
                <dt>{block.label}</dt>
                {block.lines.map((line) => (
                  <dd key={line}>{line}</dd>
                ))}
              </div>
            ))}
          </dl>
        )}
      </div>
    </div>
  );
}
