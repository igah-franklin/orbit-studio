"use client";

import { useState, type CSSProperties } from "react";
import { SectionHeading } from "@/components/restaurant";
import ui from "@/components/restaurant/ui.module.css";
import { soups } from "../_content/site";
import styles from "./soup-pairing.module.css";

/** Pick a soup, see it in the pot, and get the swallows that suit it best. */
export default function SoupPairing() {
  const [current, setCurrent] = useState(0);
  const soup = soups[current];

  return (
    <section className={`${ui.section} ${styles.section}`} id="soups" aria-labelledby="soups-title">
      <div className={ui.container}>
        <SectionHeading
          id="soups-title"
          numeral="II"
          heading={{
            eyebrow: "Soup & swallow",
            title: ["Find your", "perfect pair"],
            intro: "Every soup has a swallow it loves best. Choose a pot and we'll tell you what to eat it with.",
          }}
        />

        <div className={styles.layout} style={{ "--soup": soup.color } as CSSProperties}>
          <ul className={styles.list}>
            {soups.map((s, i) => (
              <li key={s.id}>
                <button
                  type="button"
                  className={styles.item}
                  aria-pressed={i === current}
                  onClick={() => setCurrent(i)}
                  style={{ "--c": s.color } as CSSProperties}
                >
                  <i aria-hidden="true" />
                  <span className={styles.itemName}>{s.name}</span>
                  <span className={styles.itemRegion}>{s.region}</span>
                </button>
              </li>
            ))}
          </ul>

          <div className={styles.potWrap} aria-hidden="true">
            <div className={styles.steam}>
              <span />
              <span />
              <span />
            </div>
            <div className={styles.pot}>
              <div className={styles.surface} />
              {/* real photos of each soup, cross-faded as you switch */}
              {soups.map((s, i) => (
                <div
                  key={s.id}
                  className={styles.photo}
                  data-on={i === current || undefined}
                  style={{ backgroundImage: `url(${s.image})` }}
                />
              ))}
              <div className={styles.oil} />
            </div>
          </div>

          <div key={soup.id} className={styles.detail} aria-live="polite">
            <h3>{soup.name}</h3>
            <p>{soup.text}</p>
            <div className={styles.heat}>
              <span>Heat</span>
              <span className={styles.dots} role="img" aria-label={`${soup.heat} of 3`}>
                {[1, 2, 3].map((n) => (
                  <i key={n} data-on={n <= soup.heat || undefined} />
                ))}
              </span>
            </div>
            <div className={styles.pairs}>
              <span>Best with</span>
              <ul>
                {soup.swallows.map((w, i) => (
                  <li key={w} data-first={i === 0 || undefined}>
                    {w}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
