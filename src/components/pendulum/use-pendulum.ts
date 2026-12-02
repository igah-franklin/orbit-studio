"use client";

import { useEffect, type RefObject } from "react";

export type PendulumRefs = {
  /** Element the pendulum fills; receives --amp and --glow, and is observed for visibility. */
  root: RefObject<HTMLElement | null>;
  pendulum: RefObject<HTMLDivElement | null>;
  bob: RefObject<HTMLButtonElement | null>;
  headline: RefObject<HTMLDivElement | null>;
  layerA: RefObject<HTMLDivElement | null>;
  layerB: RefObject<HTMLDivElement | null>;
  flash: RefObject<HTMLDivElement | null>;
};

export type PendulumOptions = {
  /** Words painted on, one per swing. */
  words: readonly string[];
  /** CSS colour for each word, by index (cycles). Defaults to var(--word-0) … var(--word-4). */
  colors?: readonly string[];
  /** Fraction of the width the bob's centre sweeps across. */
  reach?: number;
  /** Seconds for one swing, left → right. */
  swingTime?: number;
};

const MAX_AMP = 84; // degrees — never swing up past (near) horizontal
const MAX_TILT = 6; // degrees of mouse parallax
const MAX_EXTRA = 30; // extra degrees from pushes

const DEFAULT_COLORS = [0, 1, 2, 3, 4].map((i) => `var(--word-${i})`);
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

/**
 * Drives the pendulum hero: the swing, the word that is painted on behind the bob,
 * pushes on the bob, mouse tilt, a reduced-motion cross-fade, and pausing off-screen.
 * All DOM work happens here so the component stays declarative.
 */
export function usePendulum(refs: PendulumRefs, options: PendulumOptions) {
  const { words, colors = DEFAULT_COLORS, reach = 0.95, swingTime = 2.2 } = options;
  const wordsKey = words.join("\u0000");
  const colorsKey = colors.join("\u0000");

  useEffect(() => {
    const host = refs.root.current!;
    const pend = refs.pendulum.current!;
    const bob = refs.bob.current!;
    const hl = refs.headline.current!;
    const flash = refs.flash.current!;
    let cur = refs.layerA.current!; // layer showing / revealing the current word
    let old = refs.layerB.current!; // layer holding the outgoing word

    const WORDS = wordsKey.split("\u0000");
    const COLORS = colorsKey.split("\u0000");
    const OMEGA = Math.PI / swingTime; // angle = amp * sin(OMEGA * t)
    const reducedMQ = matchMedia("(prefers-reduced-motion: reduce)");

    let idx = -1;
    let phase = -Math.PI / 2; // start at the left extreme
    let swing: number | null = null; // index of the swing in progress
    let dir = 1; // +1 sweeping right, -1 sweeping left
    let extra = 0;
    let extraTarget = 0;
    let tilt = 0;
    let tiltTarget = 0;
    let bounds = { l: 0, r: 0, w: 0 };
    let last = 0;
    let raf = 0;
    let fadeTimer: ReturnType<typeof setInterval> | undefined;
    let visible = true;
    let reduced = reducedMQ.matches;
    let disposed = false;
    let baseAmp = 60;

    // Amplitude such that the bob reaches `reach` of the width: len · sin(amp) = reach · width / 2.
    function fitSwing() {
      const len = pend.offsetHeight;
      host.style.setProperty("--len-px", `${len}px`);
      const half = (host.clientWidth * reach) / 2;
      baseAmp = Math.min(MAX_AMP, (Math.asin(Math.min(1, half / len)) * 180) / Math.PI);
      host.style.setProperty("--amp", `${baseAmp.toFixed(2)}deg`);
    }

    // Colours are CSS values (usually var()), so a theme switch recolours the word in place.
    const paintColor = (layer: HTMLElement, i: number) => {
      const c = COLORS[i % COLORS.length];
      layer.style.color = c;
      host.style.setProperty("--glow", c);
    };
    const text = (layer: HTMLElement, t: string) => {
      layer.firstElementChild!.textContent = t;
    };
    const inset = (right: number, left: number) =>
      `inset(-40% ${clamp(right, 0, bounds.w)}px -40% ${clamp(left, 0, bounds.w)}px)`;
    const resetStyle = (el: HTMLElement) => {
      el.style.clipPath = el.style.filter = el.style.transform = el.style.opacity = "";
    };

    // Horizontal span (px, relative to the headline) covered by the outgoing + incoming words.
    function measure() {
      const box = hl.getBoundingClientRect();
      let l = Infinity;
      let r = -Infinity;
      for (const layer of [cur, old]) {
        const span = layer.firstElementChild!;
        if (!span.textContent) continue;
        const b = span.getBoundingClientRect();
        l = Math.min(l, b.left - box.left);
        r = Math.max(r, b.right - box.left);
      }
      if (!isFinite(l)) {
        l = 0;
        r = box.width;
      }
      const pad = box.height * 0.2; // room for skew and letter overhang
      bounds = { l: l - pad, r: r + pad, w: box.width };
    }

    // Called at each extreme: the next word gets painted on during the coming swing.
    function nextWord(direction: number) {
      dir = direction;
      [cur, old] = [old, cur];
      idx = (idx + 1) % WORDS.length;
      text(cur, WORDS[idx]);
      text(flash, WORDS[idx]);
      paintColor(cur, idx);
      resetStyle(cur);
      resetStyle(old);
      cur.style.zIndex = "2";
      old.style.zIndex = "1";
      measure();
    }

    // p: 0 → 1 progress of the current swing (follows the bob's horizontal position).
    function paint(p: number) {
      const { l, r, w } = bounds;
      const band = Math.max(40, bob.offsetWidth * 1.1); // accent "wet paint" behind the edge
      const x = dir > 0 ? l + (r - l) * p : r - (r - l) * p;

      if (dir > 0) {
        cur.style.clipPath = inset(w - x, 0);
        old.style.clipPath = inset(0, x);
        flash.style.clipPath = inset(w - x, x - band);
      } else {
        cur.style.clipPath = inset(0, x);
        old.style.clipPath = inset(w - x, 0);
        flash.style.clipPath = inset(w - x - band, x);
      }
      old.style.filter = `blur(${(p * 8).toFixed(2)}px)`;
      old.style.transform = `skewX(${(-dir * p * 10).toFixed(2)}deg) translateX(${(dir * p * 2).toFixed(2)}%)`;
      old.style.opacity = (1 - p * 0.75).toFixed(3);
    }

    function frame(now: number) {
      const dt = clamp((now - last) / 1000, 0, 0.05); // rAF time can precede `last` on the first frame
      last = now;

      phase += OMEGA * dt;
      extraTarget *= Math.exp(-dt / 2.4);
      extra += (extraTarget - extra) * (1 - Math.exp(-dt * 5));
      tilt += (tiltTarget - tilt) * (1 - Math.exp(-dt * 3));

      const angle = Math.min(MAX_AMP, baseAmp + extra) * Math.sin(phase) + tilt;
      pend.style.transform = `rotate(${(-angle).toFixed(3)}deg)`;

      // Swing k runs from one extreme (phase = kπ − π/2) to the next.
      const k = Math.floor((phase + Math.PI / 2) / Math.PI);
      if (k !== swing) {
        swing = k;
        nextWord(Math.abs(k % 2) === 0 ? 1 : -1);
      }
      const theta = phase + Math.PI / 2 - k * Math.PI; // 0 … π within this swing
      paint((1 - Math.cos(theta)) / 2);

      raf = requestAnimationFrame(frame);
    }

    function stop() {
      cancelAnimationFrame(raf);
      raf = 0;
      clearInterval(fadeTimer);
      fadeTimer = undefined;
    }

    function startMotion() {
      stop();
      delete host.dataset.motion;
      if (idx < 0) text(cur, ""); // the first swing paints the first word onto a blank stage
      text(old, "");
      resetStyle(cur);
      resetStyle(old);
      phase = -Math.PI / 2;
      swing = null;
      if (visible) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    }

    function startReduced() {
      stop();
      host.dataset.motion = "reduced";
      pend.style.transform = "rotate(0deg)";
      if (idx < 0) idx = 0;
      text(cur, WORDS[idx]);
      paintColor(cur, idx);
      text(old, "");
      text(flash, "");
      resetStyle(cur);
      resetStyle(old);
      cur.style.opacity = "1";
      old.style.opacity = "0";
      fadeTimer = setInterval(() => {
        idx = (idx + 1) % WORDS.length;
        text(old, WORDS[idx]);
        paintColor(old, idx);
        old.style.opacity = "1";
        cur.style.opacity = "0";
        [cur, old] = [old, cur];
      }, 2000);
    }

    const start = () => (reduced ? startReduced() : startMotion());

    // ---------- interaction ----------
    function push() {
      if (reduced) return;
      extraTarget = Math.min(MAX_EXTRA, extraTarget + 18);
      delete bob.dataset.pushed;
      void bob.offsetWidth; // restart the squash animation
      bob.dataset.pushed = "";
    }
    const onPointerDown = (e: PointerEvent) => {
      e.preventDefault();
      push();
    };
    const onClick = (e: MouseEvent) => {
      if (e.detail === 0) push(); // keyboard
    };
    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      tiltTarget = clamp((e.clientX / innerWidth - 0.5) * 2, -1, 1) * MAX_TILT;
    };
    const onPointerLeave = () => {
      tiltTarget = 0;
    };
    let resizeRaf = 0;
    const onResize = () => {
      cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(() => {
        fitSwing();
        measure();
      });
    };
    const onReducedChange = (e: MediaQueryListEvent) => {
      reduced = e.matches;
      start();
    };

    bob.addEventListener("pointerdown", onPointerDown);
    bob.addEventListener("click", onClick);
    window.addEventListener("pointermove", onPointerMove);
    document.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("resize", onResize);
    reducedMQ.addEventListener("change", onReducedChange);
    document.fonts?.ready.then(() => {
      if (!disposed) measure();
    });

    // Pause the loop while the hero is scrolled out of view.
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (reduced) return;
      if (visible && !raf) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      } else if (!visible && raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    });
    io.observe(host);

    fitSwing();
    start();

    return () => {
      disposed = true;
      stop();
      cancelAnimationFrame(resizeRaf);
      io.disconnect();
      bob.removeEventListener("pointerdown", onPointerDown);
      bob.removeEventListener("click", onClick);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("resize", onResize);
      reducedMQ.removeEventListener("change", onReducedChange);
    };
    // Refs are stable; words and colours are compared by value so callers needn't memoise them.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [wordsKey, colorsKey, reach, swingTime]);
}
