import { Reveal } from "@/components/reveal";
import { hours, site } from "../_content/site";
import BookingForm from "./booking-form";
import ui from "./ui.module.css";
import styles from "./reserve.module.css";

export default function Reserve() {
  return (
    <section className={`${ui.section} ${styles.reserve}`} id="reserve" aria-labelledby="reserve-title">
      <div className={`${ui.container} ${styles.grid}`}>
        <Reveal className={styles.info}>
          <span className={ui.eyebrow}>
            <span className={ui.numeral}>V</span>
            Visit
          </span>
          <h2 className={ui.title} id="reserve-title">
            Book <em>a table</em>
          </h2>
          <p className={ui.lede}>
            We hold a few tables and every counter seat for walk-ins each night. For everything else, request a table
            and we&apos;ll confirm by email.
          </p>

          <div className={styles.details}>
            <div>
              <h3>Hours</h3>
              <dl className={styles.hours}>
                {hours.map((h) => (
                  <div key={h.days} data-closed={h.time === "Closed" || undefined}>
                    <dt>{h.days}</dt>
                    <dd>{h.time}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div>
              <h3>Find us</h3>
              <address className={styles.address}>
                {site.address.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </address>
              <a className={styles.link} href={site.mapUrl} target="_blank" rel="noreferrer">
                Get directions <span aria-hidden="true">↗</span>
              </a>
              <h3 className={styles.gap}>Talk to us</h3>
              <a className={styles.link} href={`tel:${site.phone.replace(/\s/g, "")}`}>
                {site.phone}
              </a>
              <a className={styles.link} href={`mailto:${site.email}`}>
                {site.email}
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal delay={150}>
          <BookingForm />
        </Reveal>
      </div>
    </section>
  );
}
