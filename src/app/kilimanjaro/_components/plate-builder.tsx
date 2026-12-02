"use client";

import { useState } from "react";
import { SectionHeading, formatPrice } from "@/components/restaurant";
import ui from "@/components/restaurant/ui.module.css";
import { PHONE, plate, type PlateOption, type PlateStep } from "../_content/site";
import styles from "./plate-builder.module.css";

type Choice = Record<PlateStep["id"], string | null>;

/** Plate segments: [start°, end°] for each food step, clockwise from 12 o'clock. */
const SEGMENTS = { base: [0, 200], protein: [200, 295], side: [295, 360] } as const;

function slice(start: number, end: number, r = 100, c = 110) {
  const rad = (deg: number) => ((deg - 90) * Math.PI) / 180;
  const [x1, y1] = [c + r * Math.cos(rad(start)), c + r * Math.sin(rad(start))];
  const [x2, y2] = [c + r * Math.cos(rad(end)), c + r * Math.sin(rad(end))];
  const large = end - start > 180 ? 1 : 0;
  return `M ${c} ${c} L ${x1.toFixed(2)} ${y1.toFixed(2)} A ${r} ${r} 0 ${large} 1 ${x2.toFixed(2)} ${y2.toFixed(2)} Z`;
}

const find = (step: PlateStep, id: string | null) => step.options.find((o) => o.id === id) ?? null;

export default function PlateBuilder() {
  const [choice, setChoice] = useState<Choice>({
    base: plate[0].options[0].id,
    protein: plate[1].options[0].id,
    side: plate[2].options[0].id,
    drink: null,
  });

  const picked = plate.map((step) => [step, find(step, choice[step.id])] as const);
  const total = picked.reduce((sum, [, o]) => sum + (o?.price ?? 0), 0);
  const summary = picked
    .map(([, o]) => o?.name)
    .filter(Boolean)
    .join(" + ");
  const drink = find(plate[3], choice.drink);

  return (
    <section className={`${ui.section} ${styles.section}`} id="plate" aria-labelledby="plate-title">
      <div className={ui.container}>
        <SectionHeading
          id="plate-title"
          numeral="II"
          heading={{
            eyebrow: "Build a plate",
            title: ["Your plate,", "your way"],
            intro: "Pick a base, a protein, a side and a drink. We'll have it hot and ready when you call.",
          }}
        />

        <div className={styles.layout}>
          <div className={styles.visual} aria-hidden="true">
            <svg viewBox="0 0 220 220" className={styles.plate}>
              <circle cx="110" cy="110" r="108" className={styles.rim} />
              {(Object.keys(SEGMENTS) as (keyof typeof SEGMENTS)[]).map((id) => {
                const step = plate.find((s) => s.id === id)!;
                const o = find(step, choice[id]);
                const [a, b] = SEGMENTS[id];
                return <path key={id} d={slice(a + 1.5, b - 1.5, 92)} fill={o?.color ?? "transparent"} className={styles.food} />;
              })}
              <circle cx="110" cy="110" r="92" className={styles.sheen} />
            </svg>
            <div className={styles.glass} data-empty={!drink || undefined}>
              <span style={{ background: drink?.color }} />
            </div>
          </div>

          <div className={styles.panel}>
            {plate.map((step, i) => (
              <fieldset key={step.id} className={styles.step}>
                <legend>
                  <span className={styles.stepNum}>{String(i + 1).padStart(2, "0")}</span>
                  {step.label}
                </legend>
                <div className={styles.options}>
                  {step.id === "drink" && (
                    <Option
                      name={step.id}
                      option={{ id: "none", name: "No drink", price: 0, color: "transparent" }}
                      checked={choice.drink === null}
                      onPick={() => setChoice((c) => ({ ...c, drink: null }))}
                    />
                  )}
                  {step.options.map((o) => (
                    <Option
                      key={o.id}
                      name={step.id}
                      option={o}
                      checked={choice[step.id] === o.id}
                      onPick={() => setChoice((c) => ({ ...c, [step.id]: o.id }))}
                    />
                  ))}
                </div>
              </fieldset>
            ))}

            <div className={styles.total}>
              <div>
                <span className={styles.totalLabel}>Your plate</span>
                <span className={styles.summary}>{summary}</span>
              </div>
              <strong aria-live="polite">{formatPrice(total, "₦")}</strong>
            </div>
            <a className={ui.button} href={`tel:${PHONE.replace(/\s/g, "")}`}>
              Call to order <span className={ui.arrow} aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

type OptionProps = { name: string; option: PlateOption; checked: boolean; onPick: () => void };

function Option({ name, option, checked, onPick }: OptionProps) {
  return (
    <label className={styles.option}>
      <input type="radio" name={name} checked={checked} onChange={onPick} />
      <span>
        <i style={{ background: option.color }} aria-hidden="true" />
        {option.name}
        {option.price > 0 && <small>{formatPrice(option.price, "₦")}</small>}
      </span>
    </label>
  );
}
