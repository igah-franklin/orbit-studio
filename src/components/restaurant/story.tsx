import type { CSSProperties } from "react";
import { Reveal } from "@/components/reveal";
import { toRoman } from "./lib/roman";
import type { RestaurantContent } from "./types";
import ui from "./ui.module.css";
import styles from "./story.module.css";

export default function Story({ story, numeral }: { story: RestaurantContent["story"]; numeral: string }) {
  const last = story.statement.length - 1;
  return (
    <section className={ui.section} id="story" aria-labelledby="story-title">
      <div className={`${ui.container} ${styles.grid}`} data-image={story.image ? "" : undefined}>
        <Reveal className={styles.intro}>
          <span className={ui.eyebrow}>
            <span className={ui.numeral}>{numeral}</span>
            {story.eyebrow}
          </span>
        </Reveal>

        <h2 className={styles.statement} id="story-title">
          {story.statement.map((line, i) => (
            <Reveal as="span" key={line} delay={i * 120} className={styles.line}>
              {i === last ? <em>{line}</em> : line}
            </Reveal>
          ))}
        </h2>

        {story.image && (
          <Reveal className={styles.visual} delay={120}>
            <figure
              className={styles.photo}
              role="img"
              aria-label={story.image.alt}
              style={{ "--photo": `url(${story.image.src})` } as CSSProperties}
            >
              {story.image.caption && <figcaption>{story.image.caption}</figcaption>}
            </figure>
          </Reveal>
        )}

        <Reveal className={styles.body} delay={200}>
          <p className={ui.lede}>{story.body}</p>
        </Reveal>
      </div>

      <ol className={`${ui.container} ${styles.pillars}`}>
        {story.pillars.map((p, i) => (
          <Reveal as="li" key={p.title} delay={i * 120} className={styles.pillar}>
            <span className={styles.pillarNum} aria-hidden="true">
              {toRoman(i + 1)}
            </span>
            <h3>{p.title}</h3>
            <p>{p.text}</p>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
