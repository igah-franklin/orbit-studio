import { PendulumCta, PendulumHero } from "@/components/pendulum";
import { ThemeToggle } from "@/components/theme";
import styles from "./landing.module.css";

const WORDS = ["Need branding?", "Need a website?", "Need an app?", "Need to grow?", "Need SEO?"];

export default function OrbitHero() {
  return (
    <section className={styles.hero} id="top">
      <header className={styles.bar}>
        <a className={styles.logo} href="#top" aria-label="orbitstudio home">
          orbit<b>studio</b>
        </a>
        <div className={styles.actions}>
          <ThemeToggle />
          <a className={styles.pill} href="#contact">
            <i aria-hidden="true" />
            Let&apos;s talk
          </a>
        </div>
      </header>

      <PendulumHero title="Need branding, a website, an app, growth or SEO? We got you." words={WORDS} sub="We got you.">
        <PendulumCta href="#contact">Start a project</PendulumCta>
      </PendulumHero>

      <footer className={`${styles.bar} ${styles.foot}`}>
        <span>Design · Development · Growth</span>
        <span>orbitstudio.co</span>
      </footer>
    </section>
  );
}
