import styles from "./landing.module.css";

export default function Contact() {
  return (
    <section className={styles.contact} id="contact">
      <span className={styles.eyebrow}>Contact</span>
      <h2>
        Let&apos;s talk.
        <br />
        <em>We got you.</em>
      </h2>
      <a className={styles.mail} href="mailto:hello@orbitstudio.co">
        hello@orbitstudio.co
      </a>
    </section>
  );
}
