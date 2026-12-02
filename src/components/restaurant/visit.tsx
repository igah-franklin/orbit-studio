import { Reveal } from "@/components/reveal";
import BookingForm from "./booking-form";
import Title from "./title";
import type { RestaurantContent } from "./types";
import ui from "./ui.module.css";
import styles from "./visit.module.css";

type Props = { visit: RestaurantContent["visit"]; numeral: string };

/** Hours, address and contact, beside a table-request form (or a set of actions for walk-in places). */
export default function Visit({ visit, numeral }: Props) {
  return (
    <section className={`${ui.section} ${styles.visit}`} id="visit" aria-labelledby="visit-title">
      <div className={`${ui.container} ${styles.grid}`}>
        <Reveal className={styles.info}>
          <span className={ui.eyebrow}>
            <span className={ui.numeral}>{numeral}</span>
            {visit.eyebrow}
          </span>
          <h2 className={ui.title} id="visit-title">
            <Title value={visit.title} />
          </h2>
          {visit.intro && <p className={ui.lede}>{visit.intro}</p>}
        </Reveal>

        <Reveal delay={150} className={styles.side}>
          {visit.booking ? (
            <BookingForm {...visit.booking} />
          ) : (
            visit.actions && (
              <div className={styles.actions}>
                {visit.actions.map((a, i) => (
                  <a key={a.href} href={a.href} className={i === 0 ? ui.button : `${ui.button} ${ui.ghost}`}>
                    {a.label} <span className={ui.arrow} aria-hidden="true">→</span>
                  </a>
                ))}
              </div>
            )
          )}

          <div className={styles.details}>
            <div>
              <h3>Hours</h3>
              <dl className={styles.hours}>
                {visit.hours.map((h) => (
                  <div key={h.days} data-closed={h.time === "Closed" || undefined}>
                    <dt>{h.days}</dt>
                    <dd>{h.time}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div>
              <h3>Find us</h3>
              {visit.address && (
                <address className={styles.address}>
                  {visit.address.map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                </address>
              )}
              <a className={styles.link} href={visit.mapUrl} target="_blank" rel="noreferrer">
                Open in Google Maps <span aria-hidden="true">↗</span>
              </a>
              {(visit.phone || visit.email) && <h3 className={styles.gap}>Talk to us</h3>}
              {visit.phone && (
                <a className={styles.link} href={`tel:${visit.phone.replace(/\s/g, "")}`}>
                  {visit.phone}
                </a>
              )}
              {visit.email && (
                <a className={styles.link} href={`mailto:${visit.email}`}>
                  {visit.email}
                </a>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
