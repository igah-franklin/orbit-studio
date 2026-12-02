import type { CSSProperties } from "react";
import { Reveal } from "@/components/reveal";
import { experiences } from "../_content/site";
import SectionHeading from "./section-heading";
import ui from "./ui.module.css";
import styles from "./experiences.module.css";

export default function Experiences() {
  return (
    <section className={`${ui.section} ${ui.rule}`} id="experiences" aria-labelledby="experiences-title">
      <div className={ui.container}>
        <SectionHeading
          id="experiences-title"
          numeral="IV"
          eyebrow="Ways to dine"
          title={
            <>
              Three ways <em>to sit with us</em>
            </>
          }
        />

        <ul className={styles.cards}>
          {experiences.map((x, i) => (
            <Reveal as="li" key={x.title} delay={i * 120}>
              <a
                href="#reserve"
                className={styles.card}
                style={{ "--hue": x.hue, "--photo": "url(" + x.image + ")" } as CSSProperties}
              >
                <span className={styles.art} aria-hidden="true">
                  <span className={styles.flame} />
                  <span className={styles.big}>{x.numeral}</span>
                </span>
                <span className={styles.body}>
                  <span className={styles.meta}>{x.meta}</span>
                  <strong className={styles.title}>{x.title}</strong>
                  <span className={styles.text}>{x.text}</span>
                  <span className={styles.more}>
                    Enquire <span aria-hidden="true">→</span>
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
