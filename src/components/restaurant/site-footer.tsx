import Link from "next/link";
import Newsletter from "./newsletter";
import Title from "./title";
import type { RestaurantContent } from "./types";
import ui from "./ui.module.css";
import styles from "./site-footer.module.css";

export default function SiteFooter({ content }: { content: RestaurantContent }) {
  const { footer, nav, visit, wordmark } = content;
  const open = visit.hours.filter((h) => h.time !== "Closed");
  return (
    <footer className={styles.footer}>
      <div className={`${ui.container} ${styles.top}`}>
        <div className={styles.signup}>
          <h2>
            <Title value={footer.signup.title} />
          </h2>
          <p>{footer.signup.text}</p>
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
            {open.map((h) => (
              <span key={h.days}>
                {h.short} · {h.time}
              </span>
            ))}
          </div>
          <div>
            <h3>Follow</h3>
            {footer.social.map((s) => (
              <a key={s.label} href={s.href}>
                {s.label}
              </a>
            ))}
            <a href={visit.mapUrl} target="_blank" rel="noreferrer">
              Google Maps
            </a>
          </div>
        </nav>
      </div>

      <div className={styles.mark} aria-hidden="true">
        <span>{wordmark.primary}</span>
        {wordmark.secondary && <em>{wordmark.secondary}</em>}
      </div>

      {content.credits && content.credits.length > 0 && (
        <details className={`${ui.container} ${styles.credits}`}>
          <summary>Photo credits</summary>
          <ul>
            {content.credits.map((c) => (
              <li key={c.source}>
                <a href={c.source} target="_blank" rel="noreferrer">
                  {c.subject}
                </a>{" "}
                by {c.author}, licensed{" "}
                {c.licenseUrl ? (
                  <a href={c.licenseUrl} target="_blank" rel="noreferrer">
                    {c.license}
                  </a>
                ) : (
                  c.license
                )}
              </li>
            ))}
          </ul>
        </details>
      )}

      <div className={`${ui.container} ${styles.bottom}`}>
        <span>© {content.name}</span>
        {visit.address && <span>{visit.address.join(", ")}</span>}
        <Link href={footer.credit.href} className={styles.credit}>
          {footer.credit.label}
        </Link>
      </div>
    </footer>
  );
}
