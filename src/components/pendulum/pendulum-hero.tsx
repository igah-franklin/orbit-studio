"use client";

import { useRef, type CSSProperties, type ReactNode } from "react";
import { usePendulum, type PendulumOptions } from "./use-pendulum";
import styles from "./pendulum.module.css";

type Props = PendulumOptions & {
  /** Full sentence for screen readers (the animated words are hidden from them). */
  title: string;
  /** Line under the swapping headline. */
  sub: ReactNode;
  /** Optional call(s) to action under the subline. */
  children?: ReactNode;
  bobLabel?: string;
  className?: string;
  style?: CSSProperties;
};

/**
 * A swinging pendulum whose bob paints a new headline on with every swing.
 * Fills its nearest positioned ancestor (give the hero `position: relative` and a height);
 * the page supplies the header and footer around it.
 *
 * Theme it from the host with CSS custom properties — see pendulum.module.css for the list.
 */
export default function PendulumHero({
  title,
  sub,
  children,
  bobLabel = "Give the pendulum a push",
  className,
  style,
  ...options
}: Props) {
  const root = useRef<HTMLDivElement>(null);
  const pendulum = useRef<HTMLDivElement>(null);
  const bob = useRef<HTMLButtonElement>(null);
  const headline = useRef<HTMLDivElement>(null);
  const layerA = useRef<HTMLDivElement>(null);
  const layerB = useRef<HTMLDivElement>(null);
  const flash = useRef<HTMLDivElement>(null);

  usePendulum({ root, pendulum, bob, headline, layerA, layerB, flash }, options);

  return (
    <div ref={root} className={className ? `${styles.root} ${className}` : styles.root} style={style}>
      <div className={styles.arc} aria-hidden="true" />
      <div className={styles.pivot} aria-hidden="true" />
      <div className={styles.pendulum} ref={pendulum}>
        <div className={styles.rod} aria-hidden="true" />
        <button className={styles.bob} ref={bob} type="button" aria-label={bobLabel} />
      </div>

      <div className={styles.stage}>
        <h1 className="sr-only">{title}</h1>
        <div className={styles.headline} ref={headline} aria-hidden="true">
          <div className={styles.layer} ref={layerA}>
            <span>{options.words[0]}</span>
          </div>
          <div className={styles.layer} ref={layerB}>
            <span />
          </div>
          <div className={`${styles.layer} ${styles.flash}`} ref={flash}>
            <span />
          </div>
        </div>
        <p className={styles.sub} aria-hidden="true">
          {sub}
        </p>
        {children && <div className={styles.actions}>{children}</div>}
      </div>
    </div>
  );
}

/** Underlined text link with a growing accent rule, styled to sit under the hero subline. */
export function PendulumCta({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a className={styles.cta} href={href}>
      {children} <span className={styles.arr} aria-hidden="true">→</span>
    </a>
  );
}
