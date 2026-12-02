"use client";

import { useState, type FormEvent } from "react";
import styles from "./site-footer.module.css";

/** Email sign-up. TODO: post to your mailing-list provider; for now it only confirms on screen. */
export default function Newsletter() {
  const [done, setDone] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setDone(true);
  }

  if (done) {
    return (
      <p className={styles.thanks} role="status">
        You&apos;re on the list. See you at the table.
      </p>
    );
  }

  return (
    <form className={styles.form} onSubmit={onSubmit}>
      <label className="sr-only" htmlFor="newsletter-email">
        Email address
      </label>
      <input id="newsletter-email" type="email" required placeholder="Your email" autoComplete="email" />
      <button type="submit" aria-label="Sign up">
        →
      </button>
    </form>
  );
}
