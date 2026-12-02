import Link from "next/link";
import { hours, nav, site } from "../_content/site";
import Newsletter from "./newsletter";
import ui from "./ui.module.css";
import styles from "./site-footer.module.css";

export default function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={`${ui.container} ${styles.top}`}>
        <div className={styles.signup}>
          <h2>
            First tables, <em>new menus.</em>
          </h2>
          <p>One short letter each season. Nothing else.</p>
          <Newsletter />
        </div>

        <nav className={styles.cols} aria-label="Footer">
          <div>
            <h3>Explore</h3>
            {nav.map((n) => (
              <a key={n.href} href={n.href}>
                {n.label}
              </a>
            ))}
          </div>
          <div>
            <h3>Open</h3>
            {hours
              .filter((h) => h.time !== "Closed")
              .map((h) => (
                <span key={h.days}>
                  {h.short} · {h.time}
                </span>
              ))}
          </div>
          <div>
            <h3>Follow</h3>
            {site.social.map((s) => (
              <a key={s.label} href={s.href}>
                {s.label}
              </a>
            ))}
            <a href={`mailto:${site.email}`}>Email</a>
          </div>
        </nav>
      </div>

      <div className={styles.mark} aria-hidden="true">
        <span>Spices</span>
        <em>by VII</em>
      </div>

      <div className={`${ui.container} ${styles.bottom}`}>
        <span>© {site.name}</span>
        <span>{site.address.join(", ")}</span>
        <Link href="/" className={styles.credit}>
          Designed &amp; built by <b>orbitstudio</b>
        </Link>
      </div>
    </footer>
  );
}
