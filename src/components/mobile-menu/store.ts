/**
 * Open/closed state for the mobile menu, shared by every trigger on the page
 * (hero header, floating nav) and the single overlay. `origin` is where the
 * opening trigger sits, so the overlay can grow out of it.
 */
type State = { open: boolean; origin: { x: number; y: number }; opener: HTMLElement | null };

let state: State = { open: false, origin: { x: 0, y: 0 }, opener: null };
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

export const menuStore = {
  subscribe(listener: () => void) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
  get: () => state,
  getServer: () => state,
  open(opener: HTMLElement) {
    const r = opener.getBoundingClientRect();
    state = { open: true, origin: { x: r.left + r.width / 2, y: r.top + r.height / 2 }, opener };
    emit();
  },
  close() {
    if (!state.open) return;
    state = { ...state, open: false };
    emit();
  },
};
