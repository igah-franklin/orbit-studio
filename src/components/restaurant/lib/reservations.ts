export type ReservationRequest = {
  date: string; // YYYY-MM-DD
  time: string; // HH:MM
  guests: number;
  name: string;
  email: string;
  phone?: string;
  notes?: string;
};

/**
 * Sends a reservation request.
 *
 * TODO: connect a booking provider or a route handler (e.g. app/api/reservations/route.ts).
 * Until then this only simulates a network call, so nothing is actually booked.
 */
export async function requestReservation(req: ReservationRequest): Promise<{ ok: true }> {
  void req;
  await new Promise((resolve) => setTimeout(resolve, 900));
  return { ok: true };
}

/** "2026-12-05" → "Saturday 5 December" (parsed as a local date, not UTC). */
export function formatDate(value: string): string {
  const [y, m, d] = value.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString(undefined, { weekday: "long", day: "numeric", month: "long" });
}

/** Today as YYYY-MM-DD in local time, for the date input's `min`. */
export function todayISO(): string {
  const now = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}
