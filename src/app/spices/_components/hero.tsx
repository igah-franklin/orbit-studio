import { PendulumCta, PendulumHero } from "@/components/pendulum";
import { MenuTrigger } from "@/components/mobile-menu";
import { ThemeToggle } from "@/components/theme";
import { hero, nav } from "../_content/site";
import Wordmark from "./wordmark";
import styles from "./hero.module.css";

export default function Hero() {
  return (
    <section className={styles.hero} id="top">
      <header className={styles.bar}>
        <a href="#top" className={styles.logo}>
          <Wordmark />
        </a>
        <nav className={styles.nav} aria-label="Primary">
          {nav.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <div className={styles.actions}>
          <ThemeToggle className={styles.toggle} />
          <a className={styles.pill} href="#reserve">
            <i aria-hidden="true" />
            Book a table
          </a>
          <MenuTrigger />
        </div>
      </header>

      <PendulumHero title={hero.title} words={hero.words} sub={hero.sub} bobLabel="Give the pendulum a push">
        <PendulumCta href="#reserve">Book a table</PendulumCta>
        <PendulumCta href="#menu">See the menu</PendulumCta>
      </PendulumHero>

      <footer className={`${styles.bar} ${styles.foot}`}>
        <span>{hero.footnote[0]}</span>
        <span className={styles.open}>
          <i aria-hidden="true" />
          {hero.footnote[1]}
        </span>
      </footer>
    </section>
  );
}
