"use client";

import { useEffect, useRef } from "react";
import ThemeToggle from "./theme-toggle";

const WORDS = ["Need branding?", "Need a website?", "Need an app?", "Need to grow?", "Need SEO?"];

const REACH = 0.95; // the bob's centre swings across at least this fraction of the screen width
const MAX_AMP = 84; // degrees — never swing up past (near) horizontal
const SWING_TIME = 2.2; // seconds for one swing (left → right)
const OMEGA = Math.PI / SWING_TIME; // angle = amp * sin(OMEGA * t)
const MAX_TILT = 6; // degrees of mouse parallax
const MAX_EXTRA = 30; // extra degrees from pushes

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const pendRef = useRef<HTMLDivElement>(null);
  const bobRef = useRef<HTMLButtonElement>(null);
  const hlRef = useRef<HTMLDivElement>(null);
  const layerARef = useRef<HTMLDivElement>(null);
  const layerBRef = useRef<HTMLDivElement>(null);
  const flashRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    const hero = heroRef.current!;
    const pend = pendRef.current!;
    const bob = bobRef.current!;
    const hl = hlRef.current!;
    const flash = flashRef.current!;
    let cur = layerARef.current!; // layer showing / revealing the current word
    let old = layerBRef.current!; // layer holding the outgoing word

    const reducedMQ = matchMedia("(prefers-reduced-motion: reduce)");

    let idx = -1;
    let phase = -Math.PI / 2; // start at the left extreme
    let swing: number | null = null; // index of the swing in progress
    let dir = 1; // +1 sweeping right, -1 sweeping left
    let extra = 0,
      extraTarget = 0;
    let tilt = 0,
      tiltTarget = 0;
    let bounds = { l: 0, r: 0, w: 0 };
    let last = 0,
      raf = 0,
      fadeTimer: ReturnType<typeof setInterval> | undefined;
    let visible = true,
      reduced = reducedMQ.matches;
    let disposed = false;
    let baseAmp = 60; // degrees; recomputed by fitSwing()

    // Pick the amplitude so the bob reaches REACH of the width: len · sin(amp) = REACH · width / 2.
    function fitSwing() {
      const len = pend.offsetHeight;
      const half = (hero.clientWidth * REACH) / 2;
      baseAmp = Math.min(MAX_AMP, (Math.asin(Math.min(1, half / len)) * 180) / Math.PI);
      hero.style.setProperty("--amp", `${baseAmp.toFixed(2)}deg`);
    }
    fitSwing();

    // Each word gets its own colour from the active theme's palette (--word-0 … --word-4 in
    // globals.css). Using var() means a theme switch recolours the words on screen instantly.
    const paintColor = (layer: HTMLElement, i: number) => {
      layer.style.color = `var(--word-${i})`;
      hero.style.setProperty("--glow", `var(--word-${i})`);
    };

    const text = (layer: HTMLElement, t: string) => {
      layer.firstElementChild!.textContent = t;
    };
    const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
    const inset = (right: number, left: number) =>
      `inset(-40% ${clamp(right, 0, bounds.w)}px -40% ${clamp(left, 0, bounds.w)}px)`;

    function resetStyle(el: HTMLElement) {
      el.style.clipPath = el.style.filter = el.style.transform = el.style.opacity = "";
    }

    // Horizontal span (px, relative to .hl) covered by the outgoing + incoming words.
    function measure() {
      const box = hl.getBoundingClientRect();
      let l = Infinity,
        r = -Infinity;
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
      const band = Math.max(40, bob.offsetWidth * 1.1); // orange "wet paint" behind the edge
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
      root.classList.remove("rm");
      if (idx < 0) text(cur, ""); // first swing paints "Need branding?" onto a blank stage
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
      root.classList.add("rm");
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
      bob.classList.remove("pushed");
      void bob.offsetWidth; // restart the squash animation
      bob.classList.add("pushed");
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
    io.observe(hero);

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
      root.classList.remove("rm");
    };
  }, []);

  return (
    <section className="hero" id="top" ref={heroRef}>
      <header>
        <a className="logo" href="#top" aria-label="orbitstudio home">
          orbit<b>studio</b>
        </a>
        <div className="header-actions">
          <ThemeToggle />
          <a className="pill" href="#contact">
            <i aria-hidden="true" />
            Let&apos;s talk
          </a>
        </div>
      </header>

      <div className="arc" aria-hidden="true" />
      <div className="pivot" aria-hidden="true" />
      <div className="pendulum" ref={pendRef}>
        <div className="rod" aria-hidden="true" />
        <button className="bob" ref={bobRef} type="button" aria-label="Give the pendulum a push" />
      </div>

      <div className="stage">
        <h1 className="sr-only">Need branding, a website, an app, growth or SEO? We got you.</h1>
        <div className="hl" ref={hlRef} aria-hidden="true">
          <div className="layer" ref={layerARef}>
            <span>Need branding?</span>
          </div>
          <div className="layer" ref={layerBRef}>
            <span />
          </div>
          <div className="layer flash" ref={flashRef}>
            <span />
          </div>
        </div>
        <p className="sub" aria-hidden="true">
          We got you.
        </p>
        <a className="cta" href="#contact">
          Start a project{" "}
          <span className="arr" aria-hidden="true">
            →
          </span>
        </a>
      </div>

      <footer>
        <span>Design · Development · Growth</span>
        <span>orbitstudio.co</span>
      </footer>
    </section>
  );
}
