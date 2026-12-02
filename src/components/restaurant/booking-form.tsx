"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { formatDate, requestReservation, todayISO, type ReservationRequest } from "./lib/reservations";
import type { Link } from "./types";
import ui from "./ui.module.css";
import styles from "./booking-form.module.css";

type State = { status: "idle" | "sending" } | { status: "done"; request: ReservationRequest };

type Props = { times: readonly string[]; maxGuests: number; largeGroup?: Link };

export default function BookingForm({ times, maxGuests, largeGroup }: Props) {
  const [state, setState] = useState<State>({ status: "idle" });
  const [guests, setGuests] = useState(2);
  const dateRef = useRef<HTMLInputElement>(null);

  // Set on the client so the server render doesn't bake in a stale "today".
  useEffect(() => {
    if (dateRef.current) dateRef.current.min = todayISO();
  }, [state.status]);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const request: ReservationRequest = {
      date: String(data.get("date")),
      time: String(data.get("time")),
      guests,
      name: String(data.get("name")).trim(),
      email: String(data.get("email")).trim(),
      phone: String(data.get("phone") ?? "").trim() || undefined,
      notes: String(data.get("notes") ?? "").trim() || undefined,
    };
    setState({ status: "sending" });
    await requestReservation(request);
    setState({ status: "done", request });
  }

  if (state.status === "done") {
    const r = state.request;
    return (
      <div className={`${styles.card} ${styles.done}`} role="status">
        <span className={styles.seal} aria-hidden="true">
          <svg viewBox="0 0 24 24">
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
        </span>
        <h3>Thank you, {r.name.split(" ")[0]}.</h3>
        <p>
          We&apos;ve received your request for <b>{r.guests === 1 ? "one guest" : `${r.guests} guests`}</b> on{" "}
          <b>{formatDate(r.date)}</b> at <b>{r.time}</b>. We&apos;ll confirm by email at {r.email} shortly.
        </p>
        <button type="button" className={`${ui.button} ${ui.ghost}`} onClick={() => setState({ status: "idle" })}>
          Make another booking
        </button>
      </div>
    );
  }

  const sending = state.status === "sending";

  return (
    <form className={styles.card} onSubmit={onSubmit} aria-busy={sending}>
      <div className={styles.row2}>
        <label className={styles.field}>
          <span>Date</span>
          <input ref={dateRef} type="date" name="date" required />
        </label>

        <div className={styles.field}>
          <span id="guests-label">Guests</span>
          <div className={styles.stepper} role="group" aria-labelledby="guests-label">
            <button type="button" onClick={() => setGuests((g) => Math.max(1, g - 1))} disabled={guests <= 1} aria-label="Fewer guests">
              −
            </button>
            <output aria-live="polite">{guests}</output>
            <button
              type="button"
              onClick={() => setGuests((g) => Math.min(maxGuests, g + 1))}
              disabled={guests >= maxGuests}
              aria-label="More guests"
            >
              +
            </button>
          </div>
        </div>
      </div>

      <fieldset className={styles.field}>
        <legend>Time</legend>
        <div className={styles.times}>
          {times.map((t, i) => (
            <label key={t} className={styles.time}>
              <input type="radio" name="time" value={t} required defaultChecked={i === Math.floor(times.length / 2)} />
              <span>{t}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className={styles.row2}>
        <label className={styles.field}>
          <span>Name</span>
          <input name="name" autoComplete="name" required placeholder="Your full name" />
        </label>
        <label className={styles.field}>
          <span>Email</span>
          <input type="email" name="email" autoComplete="email" required placeholder="you@example.com" />
        </label>
      </div>

      <label className={styles.field}>
        <span>
          Phone <em>optional</em>
        </span>
        <input type="tel" name="phone" autoComplete="tel" placeholder="For anything on the day" />
      </label>

      <label className={styles.field}>
        <span>
          Notes <em>allergies, occasions, preferences</em>
        </span>
        <textarea name="notes" rows={3} placeholder="Tell us anything that will make the evening better" />
      </label>

      <div className={styles.submit}>
        <button type="submit" className={ui.button} disabled={sending}>
          {sending ? "Sending…" : "Request a table"}
          {!sending && (
            <span className={ui.arrow} aria-hidden="true">
              →
            </span>
          )}
        </button>
        {largeGroup && (
          <p>
            More than {maxGuests} guests? <a href={largeGroup.href}>{largeGroup.label}</a>.
          </p>
        )}
      </div>
    </form>
  );
}
