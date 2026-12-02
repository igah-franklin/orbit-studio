import type { CSSProperties } from "react";
import { Reveal } from "@/components/reveal";
import { toRoman } from "./lib/roman";
import SectionHeading from "./section-heading";
import type { RestaurantContent } from "./types";
import ui from "./ui.module.css";
import styles from "./experiences.module.css";

type Props = { experiences: RestaurantContent["experiences"]; numeral: string; fallbackHref: string };

export default function Experiences({ experiences, numeral, fallbackHref }: Props) {
  return (
    <section className={`${ui.section} ${ui.rule}`} id="experiences" aria-labelledby="experiences-title">
      <div className={ui.container}>
        <SectionHeading id="experiences-title" numeral={numeral} heading={experiences} />

        <ul className={styles.cards}>
          {experiences.items.map((x, i) => (
            <Reveal as="li" key={x.title} delay={i * 120}>
              <a
                href={x.href ?? fallbackHref}
                className={styles.card}
                style={{ "--hue": x.hue, ...(x.image && { "--photo": `url(${x.image})` }) } as CSSProperties}
                data-photo={x.image ? "" : undefined}
              >
                <span className={styles.art} aria-hidden="true">
                  <span className={styles.flame} />
                  <span className={styles.big}>{toRoman(i + 1)}</span>
                </span>
                <span className={styles.body}>
                  <span className={styles.meta}>{x.meta}</span>
                  <strong className={styles.title}>{x.title}</strong>
                  <span className={styles.text}>{x.text}</span>
                  <span className={styles.more}>
                    Find out more <span aria-hidden="true">→</span>
                  </span>
                </span>
              </a>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
