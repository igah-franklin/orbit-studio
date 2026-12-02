import { Reveal } from "@/components/reveal";
import { story } from "../_content/site";
import ui from "./ui.module.css";
import styles from "./story.module.css";

export default function Story() {
  return (
    <section className={ui.section} id="story" aria-labelledby="story-title">
      <div className={`${ui.container} ${styles.grid}`}>
        <Reveal className={styles.intro}>
          <span className={ui.eyebrow}>
            <span className={ui.numeral}>I</span>
            Our kitchen
          </span>
        </Reveal>

        <h2 className={styles.statement} id="story-title">
          {story.statement.map((line, i) => (
            <Reveal as="span" key={line} delay={i * 120} className={styles.line}>
              {i === story.statement.length - 1 ? <em>{line}</em> : line}
            </Reveal>
          ))}
        </h2>

        <Reveal className={styles.visual} delay={120}>
          <figure
            className={styles.photo}
            role="img"
            aria-label="A fire-grilled meal set out for sharing at a warmly lit restaurant table"
          >
            <figcaption>
              <span>From the fire</span>
              <strong>Made for passing around.</strong>
            </figcaption>
            <span className={styles.photoMark} aria-hidden="true">VII</span>
          </figure>
        </Reveal>

        <Reveal className={styles.body} delay={200}>
          <p className={ui.lede}>{story.body}</p>
          <dl className={styles.figures}>
            {story.figures.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>

      <ol className={`${ui.container} ${styles.pillars}`}>
        {story.pillars.map((p, i) => (
          <Reveal as="li" key={p.title} delay={i * 120} className={styles.pillar}>
            <span className={styles.pillarNum} aria-hidden="true">
              {p.numeral}
            </span>
            <h3>{p.title}</h3>
            <p>{p.text}</p>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
