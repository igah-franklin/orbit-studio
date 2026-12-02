import { marquee } from "../_content/site";
import styles from "./marquee.module.css";

/** Endless ribbon of spice names. The list is rendered twice so the loop is seamless. */
export default function Marquee() {
  const row = (hidden: boolean) => (
    <ul className={styles.row} aria-hidden={hidden || undefined}>
      {marquee.map((name) => (
        <li key={name}>
          {name}
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 0c.8 6.6 4.6 10.9 12 12-7.4 1.1-11.2 5.4-12 12-.8-6.6-4.6-10.9-12-12C7.4 10.9 11.2 6.6 12 0Z" />
          </svg>
        </li>
      ))}
    </ul>
  );

  return (
    <section className={styles.marquee} aria-label="Spices we cook with">
      <div className={styles.track}>
        {row(false)}
        {row(true)}
      </div>
    </section>
  );
}
