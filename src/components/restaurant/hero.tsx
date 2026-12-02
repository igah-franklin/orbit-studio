import type { CSSProperties } from "react";
import { PendulumCta, PendulumHero } from "@/components/pendulum";
import { MenuTrigger } from "@/components/mobile-menu";
import { ThemeToggle } from "@/components/theme";
import type { RestaurantContent } from "./types";
import Wordmark from "./wordmark";
import styles from "./hero.module.css";

export default function Hero({ content }: { content: RestaurantContent }) {
  const { hero, nav } = content;
  return (
    <section
      className={styles.hero}
      id="top"
      data-photo={hero.image ? "" : undefined}
      style={hero.image ? ({ "--photo": `url(${hero.image})` } as CSSProperties) : undefined}
    >
      <header className={styles.bar}>
        <a href="#top" className={styles.logo}>
          <Wordmark mark={content.wordmark} name={content.name} />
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
          <a className={styles.pill} href={hero.primary.href}>
            <i aria-hidden="true" />
            {hero.primary.label}
          </a>
          <MenuTrigger />
        </div>
      </header>

      <PendulumHero title={hero.title} words={hero.words} sub={hero.sub}>
        <PendulumCta href={hero.primary.href}>{hero.primary.label}</PendulumCta>
        {hero.secondary && <PendulumCta href={hero.secondary.href}>{hero.secondary.label}</PendulumCta>}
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
