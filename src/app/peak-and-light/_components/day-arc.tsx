"use client";

import { useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { SectionHeading } from "@/components/restaurant";
import ui from "@/components/restaurant/ui.module.css";
import { moments } from "../_content/site";
import styles from "./day-arc.module.css";

/**
 * “First light to last”: a mountain skyline whose sun (or moon) travels along an arc
 * as you move through the four moments of the restaurant's day.
 */
export default function DayArc() {
  const [current, setCurrent] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const m = moments[current];
  const night = m.id === "night";

  function onKeyDown(e: KeyboardEvent) {
    const last = moments.length - 1;
    const next =
      e.key === "ArrowRight" ? Math.min(last, current + 1)
      : e.key === "ArrowLeft" ? Math.max(0, current - 1)
      : e.key === "Home" ? 0
      : e.key === "End" ? last
      : null;
    if (next === null) return;
    e.preventDefault();
    setCurrent(next);
    tabs.current[next]?.focus();
  }

  return (
    <section className={ui.section} id="day" aria-labelledby="day-title">
      <div className={ui.container}>
        <SectionHeading
          id="day-title"
          numeral="II"
          heading={{
            eyebrow: "Our day",
            title: ["First light", "to last"],
            intro: "From the first coffee to the last candle, the room changes with the light. Pick a moment.",
          }}
        />

        <div
          className={styles.stage}
          data-night={night || undefined}
          style={{ "--deg": m.angle } as CSSProperties}
          id="day-panel"
          role="tabpanel"
          aria-labelledby={`day-tab-${m.id}`}
        >
          {moments.map((x) => (
            <div key={x.id} className={styles.sky} data-sky={x.id} data-on={x.id === m.id || undefined} aria-hidden="true" />
          ))}
          <div className={styles.stars} aria-hidden="true" />

          <svg className={styles.arc} viewBox="0 0 200 100" preserveAspectRatio="none" aria-hidden="true">
            <path d="M 0 100 A 100 100 0 0 1 200 100" />
          </svg>
          <div className={styles.orbit} aria-hidden="true">
            <span className={styles.orb} />
          </div>

          <svg className={styles.peaks} viewBox="0 0 1600 360" preserveAspectRatio="none" aria-hidden="true">
            <path className={styles.far} d="M0 260 L170 150 L290 220 L450 90 L600 210 L760 120 L900 230 L1060 70 L1230 200 L1380 130 L1600 240 L1600 360 L0 360Z" />
            <path className={styles.near} d="M0 300 L140 230 L260 280 L420 190 L560 290 L720 210 L860 300 L1010 180 L1160 290 L1320 220 L1460 290 L1600 250 L1600 360 L0 360Z" />
          </svg>

          <div key={m.id} className={styles.card}>
            <span className={styles.time}>{m.time}</span>
            <h3>{m.title}</h3>
            <p>{m.text}</p>
            <ul>
              {m.serving.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className={styles.tabs} role="tablist" aria-label="Moments of the day" onKeyDown={onKeyDown}>
          {moments.map((x, i) => (
            <button
              key={x.id}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              id={`day-tab-${x.id}`}
              role="tab"
              type="button"
              aria-selected={i === current}
              aria-controls="day-panel"
              tabIndex={i === current ? 0 : -1}
              className={styles.tab}
              onClick={() => setCurrent(i)}
            >
              <span className={styles.tabLabel}>{x.label}</span>
              <span className={styles.tabTime}>{x.time}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
