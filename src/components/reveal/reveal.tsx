"use client";

import { useEffect, useRef, type CSSProperties, type ElementType, type ReactNode } from "react";
import styles from "./reveal.module.css";

type Props = {
  children: ReactNode;
  /** Element to render. */
  as?: ElementType;
  /** Stagger delay in ms. */
  delay?: number;
  className?: string;
  style?: CSSProperties;
};

/** Fades and lifts its content in the first time it scrolls into view. */
export default function Reveal({ children, as: Tag = "div", delay = 0, className, style }: Props) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current!;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.dataset.visible = "";
        io.disconnect();
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={className ? `${styles.reveal} ${className}` : styles.reveal}
      style={{ ...style, "--reveal-delay": `${delay}ms` } as CSSProperties}
    >
      {children}
    </Tag>
  );
}
