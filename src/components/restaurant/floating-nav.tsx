"use client";

import { useEffect, useState } from "react";
import { MenuTrigger } from "@/components/mobile-menu";
import type { Link, RestaurantContent } from "./types";
import Wordmark from "./wordmark";
import styles from "./floating-nav.module.css";

type Props = { name: string; mark: RestaurantContent["wordmark"]; nav: readonly Link[]; cta: Link };

/** Compact pill nav that drops in once the hero (#top) has scrolled away. */
export default function FloatingNav({ name, mark, nav, cta }: Props) {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("top");
    if (!hero) return;
    const io = new IntersectionObserver(([entry]) => setShown(!entry.isIntersecting), {
      rootMargin: "-20% 0px 0px 0px",
    });
    io.observe(hero);
    return () => io.disconnect();
  }, []);

  return (
    <div className={styles.wrap} data-shown={shown || undefined} inert={!shown}>
      <nav className={styles.nav} aria-label="Sections">
        <a href="#top" className={styles.home} aria-label="Back to top">
          <Wordmark mark={mark} name={name} compact />
        </a>
        <div className={styles.links}>
          {nav.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </div>
        <a href={cta.href} className={styles.cta}>
          {cta.label}
        </a>
        <MenuTrigger className={styles.menu} />
      </nav>
    </div>
  );
}
