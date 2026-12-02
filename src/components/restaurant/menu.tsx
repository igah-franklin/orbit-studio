"use client";

import Image from "next/image";
import { useRef, useState, type KeyboardEvent } from "react";
import { formatPrice } from "./lib/format";
import SectionHeading from "./section-heading";
import type { Dish, RestaurantContent } from "./types";
import ui from "./ui.module.css";
import styles from "./menu.module.css";

type Props = { menu: RestaurantContent["menu"]; numeral: string };

export default function Menu({ menu, numeral }: Props) {
  const [current, setCurrent] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const { sections } = menu;
  const tagLabel = (t: string) => menu.tags?.find((x) => x.tag === t)?.label ?? t;
  const hasHeat = sections.some((s) => s.dishes.some((d) => d.heat));

  // Arrow keys move between tabs (WAI-ARIA tabs pattern, automatic activation).
  function onKeyDown(e: KeyboardEvent) {
    const last = sections.length - 1;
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

  const section = sections[current];

  return (
    <section className={ui.section} id="menu" aria-labelledby="menu-title">
      <div className={ui.container}>
        <SectionHeading id="menu-title" numeral={numeral} heading={menu} />

        <div className={styles.tabs} role="tablist" aria-label="Menu sections" onKeyDown={onKeyDown}>
          {sections.map((s, i) => (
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

        <div key={section.id} id={`panel-${section.id}`} role="tabpanel" aria-labelledby={`tab-${section.id}`} className={styles.panel}>
          <div className={styles.panelGrid} data-photo={section.image ? "" : undefined}>
            {section.image && (
              <figure className={styles.photo}>
                <Image
                  src={section.image.src}
                  alt={section.image.alt}
                  fill
                  sizes="(max-width: 860px) 100vw, 40vw"
                  className={styles.photoImg}
                />
                <figcaption>{section.label}</figcaption>
              </figure>
            )}
            <ul className={styles.dishes}>
              {section.dishes.map((d, i) => (
                <DishRow key={d.name} dish={d} index={i} currency={menu.currency} tagLabel={tagLabel} />
              ))}
            </ul>
          </div>
        </div>

        {Boolean(hasHeat || menu.tags?.length || menu.note) && (
          <div className={styles.footer}>
            <ul className={styles.legend} aria-label="Key">
              {hasHeat && (
                <li>
                  <Heat level={1} /> Heat, from mild to fiery
                </li>
              )}
              {menu.tags?.map((t) => (
                <li key={t.tag}>
                  <b>{t.tag}</b> {t.label}
                </li>
              ))}
            </ul>
            {menu.note && <p className={styles.note}>{menu.note}</p>}
          </div>
        )}

        {menu.feature && (
          <a href={menu.feature.href} className={styles.feature}>
            <span className={styles.featureSeal} aria-hidden="true">
              {menu.feature.seal}
            </span>
            <span className={styles.featureBody}>
              <span className={ui.eyebrow}>{menu.feature.eyebrow}</span>
              <strong>{menu.feature.title}</strong>
              <span>{menu.feature.text}</span>
            </span>
            {menu.feature.price !== undefined && (
              <span className={styles.featurePrice}>
                {formatPrice(menu.feature.price, menu.currency)}
                {menu.feature.priceNote && <small>{menu.feature.priceNote}</small>}
              </span>
            )}
            <span className={styles.featureArrow} aria-hidden="true">
              →
            </span>
          </a>
        )}
      </div>
    </section>
  );
}

type RowProps = { dish: Dish; index: number; currency: string; tagLabel: (t: string) => string };

function DishRow({ dish, index, currency, tagLabel }: RowProps) {
  return (
    <li className={styles.dish} style={{ animationDelay: `${index * 60}ms` }}>
      <div className={styles.dishHead}>
        <h3>
          {dish.name}
          {dish.signature && <span className={styles.signature}>Signature</span>}
        </h3>
        <span className={styles.leader} aria-hidden="true" />
        <span className={styles.price}>{formatPrice(dish.price, currency)}</span>
      </div>
      <p className={styles.desc}>{dish.description}</p>
      {Boolean(dish.heat || dish.tags?.length) && (
        <div className={styles.meta}>
          {dish.heat ? <Heat level={dish.heat} /> : null}
          {dish.tags?.map((t) => (
            <abbr key={t} title={tagLabel(t)} className={styles.tag}>
              {t}
            </abbr>
          ))}
        </div>
      )}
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
