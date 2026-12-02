"use client";

import { useState, type CSSProperties } from "react";
import { blend } from "../_content/site";
import { toRoman } from "../_lib/roman";
import SectionHeading from "./section-heading";
import ui from "./ui.module.css";
import styles from "./blend.module.css";

/** The seven spices of the house blend, as an orbiting wheel paired with a list. */
export default function Blend() {
  const [active, setActive] = useState<number | null>(null);
  const spice = active === null ? null : blend[active];

  const bind = (i: number) => ({
    onMouseEnter: () => setActive(i),
    onFocus: () => setActive(i),
    onClick: () => setActive((a) => (a === i ? null : i)),
    "aria-pressed": active === i,
  });

  return (
    <section className={`${ui.section} ${styles.blend}`} id="blend" aria-labelledby="blend-title">
      <div className={ui.container}>
        <SectionHeading
          id="blend-title"
          numeral="II"
          eyebrow="The house blend"
          title={
            <>
              The <em>VII</em> blend
            </>
          }
          aside={
            <p className={ui.lede}>
              Seven spices, toasted and ground together every morning. It seasons almost everything we cook — and no two
              dishes use it the same way.
            </p>
          }
        />

        <div className={styles.layout} onMouseLeave={() => setActive(null)} data-active={active !== null || undefined}>
          <div className={styles.wheel}>
            <div className={styles.rings} aria-hidden="true" />
            <div className={styles.orbit}>
              {blend.map((s, i) => (
                <button
                  key={s.name}
                  type="button"
                  className={styles.node}
                  data-on={active === i || undefined}
                  style={{ "--i": i, "--n": blend.length, "--c": s.color } as CSSProperties}
                  aria-label={`${s.name}: ${s.note}`}
                  {...bind(i)}
                >
                  <span className={styles.upright}>
                    <span className={styles.disc} />
                    <span className={styles.nodeLabel}>{s.name}</span>
                  </span>
                </button>
              ))}
            </div>
            <div className={styles.core} aria-live="polite">
              {spice ? (
                <>
                  <span className={styles.coreNum}>{toRoman(active! + 1)}</span>
                  <strong>{spice.name}</strong>
                  <span>{spice.note}</span>
                </>
              ) : (
                <>
                  <strong className={styles.coreMark}>VII</strong>
                  <span>Hover a spice</span>
                </>
              )}
            </div>
          </div>

          <ol className={styles.list}>
            {blend.map((s, i) => (
              <li key={s.name}>
                <button
                  type="button"
                  className={styles.row}
                  data-on={active === i || undefined}
                  style={{ "--c": s.color } as CSSProperties}
                  {...bind(i)}
                >
                  <span className={styles.rowNum}>{toRoman(i + 1)}</span>
                  <span className={styles.rowName}>{s.name}</span>
                  <span className={styles.rowNote}>{s.note}</span>
                  <span className={styles.rowOrigin}>{s.origin}</span>
                  <span className={styles.rowDesc}>
                    <span>{s.description}</span>
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
