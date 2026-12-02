"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { menu, tasting, type Dish } from "../_content/site";
import SectionHeading from "./section-heading";
import ui from "./ui.module.css";
import styles from "./menu.module.css";

const TAG_LABELS = { V: "Vegetarian", VG: "Vegan", GF: "Gluten free" } as const;

export default function Menu() {
  const [current, setCurrent] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  // Arrow keys move between tabs (WAI-ARIA tabs pattern, automatic activation).
  function onKeyDown(e: KeyboardEvent) {
    const last = menu.length - 1;
    const next =
      e.key === "ArrowRight" ? (current === last ? 0 : current + 1)
      : e.key === "ArrowLeft" ? (current === 0 ? last : current - 1)
      : e.key === "Home" ? 0
      : e.key === "End" ? last
      : null;
    if (next === null) return;
    e.preventDefault();
    setCurrent(next);
    tabs.current[next]?.focus();
  }

  const section = menu[current];

  return (
    <section className={ui.section} id="menu" aria-labelledby="menu-title">
      <div className={ui.container}>
        <SectionHeading
          id="menu-title"
          numeral="III"
          eyebrow="The menu"
          title={
            <>
              Plates made <em>for sharing</em>
            </>
          }
          aside={<p className={ui.lede}>The menu follows the market and changes often. Order a few plates each and pass them round.</p>}
        />

        <div className={styles.tabs} role="tablist" aria-label="Menu sections" onKeyDown={onKeyDown}>
          {menu.map((s, i) => (
            <button
              key={s.id}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              id={`tab-${s.id}`}
              role="tab"
              type="button"
              aria-selected={i === current}
              aria-controls={`panel-${s.id}`}
              tabIndex={i === current ? 0 : -1}
              className={styles.tab}
              onClick={() => setCurrent(i)}
            >
              {s.label}
              <span className={styles.count}>{String(s.dishes.length).padStart(2, "0")}</span>
            </button>
          ))}
        </div>

        <div
          key={section.id}
          id={`panel-${section.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${section.id}`}
          className={styles.panel}
        >
          <ul className={styles.dishes}>
            {section.dishes.map((d, i) => (
              <DishRow key={d.name} dish={d} index={i} />
            ))}
          </ul>
        </div>

        <div className={styles.footer}>
          <ul className={styles.legend} aria-label="Key">
            <li>
              <Heat level={1} /> Heat, from mild to fiery
            </li>
            <li>
              <b>V</b> Vegetarian
            </li>
            <li>
              <b>VG</b> Vegan
            </li>
            <li>
              <b>GF</b> Gluten free
            </li>
          </ul>
          <p className={styles.allergy}>Tell us about any allergies — almost everything can be adjusted.</p>
        </div>

        <a href="#reserve" className={styles.tasting}>
          <span className={styles.tastingNum} aria-hidden="true">
            VII
          </span>
          <span className={styles.tastingBody}>
            <span className={ui.eyebrow}>Tasting menu</span>
            <strong>{tasting.title}</strong>
            <span>{tasting.text}</span>
          </span>
          <span className={styles.tastingPrice}>
            {tasting.price}
            <small>per guest</small>
          </span>
          <span className={styles.tastingArrow} aria-hidden="true">
            →
          </span>
        </a>
      </div>
    </section>
  );
}

function DishRow({ dish, index }: { dish: Dish; index: number }) {
  return (
    <li className={styles.dish} style={{ animationDelay: `${index * 60}ms` }}>
      <div className={styles.dishHead}>
        <h3>
          {dish.name}
          {dish.signature && <span className={styles.signature}>Signature</span>}
        </h3>
        <span className={styles.leader} aria-hidden="true" />
        <span className={styles.price}>{dish.price}</span>
      </div>
      <p className={styles.desc}>{dish.description}</p>
      <div className={styles.meta}>
        {dish.heat > 0 && <Heat level={dish.heat} />}
        {dish.tags?.map((t) => (
          <abbr key={t} title={TAG_LABELS[t]} className={styles.tag}>
            {t}
          </abbr>
        ))}
      </div>
    </li>
  );
}

function Heat({ level }: { level: number }) {
  return (
    <span className={styles.heat} role="img" aria-label={`Heat ${level} of 3`}>
      {[1, 2, 3].map((n) => (
        <svg key={n} viewBox="0 0 12 16" data-on={n <= level || undefined} aria-hidden="true">
          <path d="M6 0c.6 3 4.8 5.2 4.8 9.6A4.8 4.8 0 0 1 1.2 9.6C1.2 7 2.8 5.8 3.4 4c.9 1.6 1.6 2.2 2.4 2.4C5.4 4 5.4 2 6 0Z" />
        </svg>
      ))}
    </span>
  );
}
