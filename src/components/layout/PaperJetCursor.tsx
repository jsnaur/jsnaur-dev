"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { useResolvedTheme } from "@/lib/theme";

const PREF_KEY = "jet-cursor";
const SIZE = 28;
const POOL = 120;

// --- preference + capability -------------------------------------------------
// The jet only makes sense with a real mouse or pen and with motion allowed;
// touch screens and reduced-motion visitors keep the system pointer.

const prefListeners = new Set<() => void>();

function readEnabled() {
  try {
    return window.localStorage.getItem(PREF_KEY) !== "off";
  } catch {
    return true;
  }
}

export function setJetCursorEnabled(on: boolean) {
  try {
    window.localStorage.setItem(PREF_KEY, on ? "on" : "off");
  } catch {
    // Applied for this visit only.
  }
  prefListeners.forEach((cb) => cb());
}

function subscribePref(cb: () => void) {
  prefListeners.add(cb);
  return () => prefListeners.delete(cb);
}

export function useJetCursorEnabled() {
  return useSyncExternalStore(subscribePref, readEnabled, () => false);
}

const CAPABLE = "(hover: hover) and (pointer: fine)";
const REDUCED = "(prefers-reduced-motion: reduce)";

function subscribeMedia(cb: () => void) {
  const a = window.matchMedia(CAPABLE);
  const b = window.matchMedia(REDUCED);
  a.addEventListener("change", cb);
  b.addEventListener("change", cb);
  return () => {
    a.removeEventListener("change", cb);
    b.removeEventListener("change", cb);
  };
}

/** True when this device can show the jet at all (fine pointer, motion allowed). */
export function useJetCursorSupported() {
  return useSyncExternalStore(
    subscribeMedia,
    () => window.matchMedia(CAPABLE).matches && !window.matchMedia(REDUCED).matches,
    () => false,
  );
}

// --- the jet -----------------------------------------------------------------

type Particle = { on: boolean; x: number; y: number; vx: number; vy: number; r: number; age: number; life: number; a0: number };

const INTERACTIVE =
  'a[href], button:not(:disabled), [role="button"], [role="radio"], summary, label, select, input[type="checkbox"], input[type="radio"], input[type="submit"], input[type="button"]';
const TYPING = 'input, textarea, [contenteditable="true"], [contenteditable=""]';
const NON_TEXT_INPUTS = new Set(["checkbox", "radio", "submit", "button", "range", "color", "file", "reset", "image"]);

function classify(el: EventTarget | null): "text" | "interactive" | "default" {
  if (!(el instanceof Element)) return "default";
  const typing = el.closest(TYPING);
  if (typing && !(typing instanceof HTMLInputElement && NON_TEXT_INPUTS.has(typing.type))) return "text";
  return el.closest(INTERACTIVE) ? "interactive" : "default";
}

// Frame-rate independent approach: fraction of the gap closed this frame.
const ease = (k: number, dt: number) => 1 - Math.exp(-k * dt);

function shortestAngle(from: number, to: number) {
  const d = (to - from) % (Math.PI * 2);
  return d > Math.PI ? d - Math.PI * 2 : d < -Math.PI ? d + Math.PI * 2 : d;
}

/**
 * A folded paper dart that follows the pointer. It flies with a slight lag,
 * turns toward where it is heading, banks into turns, sheds a fine paper-dust
 * trail at speed, grows over things you can click, and puffs on click.
 * Mounted only when supported and enabled, so it costs nothing otherwise.
 */
function Jet() {
  const theme = useResolvedTheme();
  const rootRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const dustColor = useRef("163, 163, 163");

  // Dust is drawn on canvas, so it reads its colour from the live token.
  useEffect(() => {
    const hex = getComputedStyle(document.documentElement).getPropertyValue("--color-paper-400").trim();
    const m = /^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(hex);
    if (m) dustColor.current = `${parseInt(m[1], 16)}, ${parseInt(m[2], 16)}, ${parseInt(m[3], 16)}`;
  }, [theme]);

  useEffect(() => {
    const root = rootRef.current;
    const body = bodyRef.current;
    const ring = ringRef.current;
    const canvas = canvasRef.current;
    if (!root || !body || !ring || !canvas) return;
    const ctx = canvas.getContext("2d");
    const html = document.documentElement;

    let w = 0;
    let h = 0;
    const fit = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    fit();

    const pool: Particle[] = Array.from({ length: POOL }, () => ({ on: false, x: 0, y: 0, vx: 0, vy: 0, r: 1, age: 0, life: 0.4, a0: 0.3 }));
    let next = 0;
    let spawnDebt = 0;
    const spawn = (x: number, y: number, vx: number, vy: number, r: number, life: number, a0: number) => {
      const p = pool[next];
      next = (next + 1) % POOL;
      Object.assign(p, { on: true, x, y, vx, vy, r, age: 0, life, a0 });
    };

    const s = {
      seen: false,
      visible: false,
      typing: false,
      hover: false,
      pressed: false,
      tx: -100, ty: -100, // pointer
      x: -100, y: -100,   // jet
      vx: 0, vy: 0,
      heading: -Math.PI / 2 - 0.5, // resting pose: nose up and slightly left, like an arrow pointer
      bank: 0,
      hoverT: 0,
      press: 1,
      alpha: 0,
    };

    let raf = 0;
    let last = 0;

    const frame = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
      last = now;

      const px = s.x;
      const py = s.y;
      s.x += (s.tx - s.x) * ease(30, dt);
      s.y += (s.ty - s.y) * ease(30, dt);
      s.vx += ((s.x - px) / dt - s.vx) * ease(18, dt);
      s.vy += ((s.y - py) / dt - s.vy) * ease(18, dt);
      const speed = Math.hypot(s.vx, s.vy);

      // Only re-aim when actually travelling, so a resting jet keeps its pose.
      let turn = 0;
      if (speed > 24) {
        turn = shortestAngle(s.heading, Math.atan2(s.vy, s.vx)) * ease(16, dt);
        s.heading += turn;
      }
      const turnRate = turn / dt; // rad/s
      const bankTarget = Math.max(-28, Math.min(28, turnRate * 5.2 * Math.min(1, speed / 500)));
      s.bank += (bankTarget - s.bank) * ease(12, dt);

      const hoverGoal = s.hover && !s.typing ? 1 : 0;
      s.hoverT += (hoverGoal - s.hoverT) * ease(16, dt);
      const pressGoal = s.pressed ? 0.86 : 1;
      s.press += (pressGoal - s.press) * ease(26, dt);
      const alphaGoal = s.visible && !s.typing ? 1 : 0;
      s.alpha += (alphaGoal - s.alpha) * ease(20, dt);

      const deg = (s.heading * 180) / Math.PI + 90;
      root.style.opacity = s.alpha.toFixed(3);
      root.style.transform = `translate3d(${(s.x - SIZE / 2).toFixed(2)}px, ${(s.y - SIZE / 2).toFixed(2)}px, 0) rotate(${deg.toFixed(2)}deg)`;
      const scale = (1 + 0.14 * s.hoverT) * s.press;
      // Stretch a touch along the flight line at speed, never more than 5%.
      const stretch = 1 + Math.min(0.05, speed / 2400);
      body.style.transform = `rotateY(${s.bank.toFixed(2)}deg) scale(${scale.toFixed(3)}, ${(scale * stretch).toFixed(3)})`;
      ring.style.opacity = (0.85 * s.hoverT).toFixed(3);
      ring.style.transform = `translate(-50%, -50%) scale(${(0.6 + 0.4 * s.hoverT).toFixed(3)})`;

      // Dust trail from the tail, denser and longer the faster it flies.
      if (s.visible && !s.typing && speed > 40) {
        const k = Math.min(1, (speed - 40) / 1400);
        spawnDebt += (12 + 80 * k) * dt;
        const n = Math.min(5, Math.floor(spawnDebt));
        spawnDebt -= n;
        const cx = Math.cos(s.heading);
        const cy = Math.sin(s.heading);
        const tailX = s.x - cx * 10;
        const tailY = s.y - cy * 10;
        for (let i = 0; i < n; i++) {
          const side = (Math.random() - 0.5) * (2 + 3 * k);
          const back = 18 + 44 * k + 12 * Math.random();
          spawn(
            tailX - cy * side,
            tailY + cx * side,
            -cx * back + (Math.random() - 0.5) * 16 * -cy,
            -cy * back + (Math.random() - 0.5) * 16 * cx,
            1 + 1.1 * k + 0.4 * Math.random(),
            0.24 + 0.24 * k + 0.08 * Math.random(),
            0.18 + 0.24 * k,
          );
        }
      } else {
        spawnDebt = 0;
      }

      let alive = false;
      if (ctx) {
        ctx.clearRect(0, 0, w, h);
        const drag = Math.pow(0.07, dt);
        const rgb = dustColor.current;
        for (const p of pool) {
          if (!p.on) continue;
          p.age += dt;
          if (p.age >= p.life) {
            p.on = false;
            continue;
          }
          alive = true;
          p.vx *= drag;
          p.vy *= drag;
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          const t = p.age / p.life;
          const a = p.a0 * (1 - t) * (1 - t);
          if (a < 0.01) continue;
          ctx.beginPath();
          ctx.fillStyle = `rgba(${rgb}, ${a.toFixed(3)})`;
          ctx.arc(p.x, p.y, Math.max(0.4, p.r * (1 - 0.35 * t)), 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Sleep once everything has settled; the next pointer event wakes it.
      const settled =
        Math.abs(s.tx - s.x) < 0.1 &&
        Math.abs(s.ty - s.y) < 0.1 &&
        speed < 2 &&
        Math.abs(s.bank) < 0.15 &&
        Math.abs(hoverGoal - s.hoverT) < 0.01 &&
        Math.abs(pressGoal - s.press) < 0.01 &&
        Math.abs(alphaGoal - s.alpha) < 0.01;
      raf = settled && !alive ? 0 : requestAnimationFrame(frame);
    };

    const wake = () => {
      if (raf || document.hidden) return;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };

    const show = (on: boolean) => {
      s.visible = on;
      html.classList.toggle("jet-cursor", on);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") {
        show(false);
        wake();
        return;
      }
      s.tx = e.clientX;
      s.ty = e.clientY;
      if (!s.seen) {
        s.seen = true;
        s.x = s.tx;
        s.y = s.ty;
      }
      if (!s.visible) show(true);
      const kind = classify(e.target);
      s.typing = kind === "text";
      s.hover = kind === "interactive";
      wake();
    };

    const onDown = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      s.pressed = true;
      if (!s.typing && e.button === 0) {
        // A small puff thrown out behind and to the sides of the jet.
        for (let i = 0; i < 10; i++) {
          const ang = s.heading + Math.PI + (i / 9 - 0.5) * Math.PI * 1.6 + (Math.random() - 0.5) * 0.3;
          const v = 30 + 50 * Math.random();
          spawn(s.x, s.y, Math.cos(ang) * v, Math.sin(ang) * v, 1.1 + Math.random(), 0.3 + 0.15 * Math.random(), 0.45);
        }
      }
      wake();
    };

    const release = () => {
      s.pressed = false;
      wake();
    };

    const onLeave = (e: MouseEvent) => {
      if (!e.relatedTarget) {
        s.visible = false;
        s.pressed = false;
        wake();
      }
    };

    const onVisibility = () => {
      if (document.hidden && raf) {
        cancelAnimationFrame(raf);
        raf = 0;
        for (const p of pool) p.on = false;
        ctx?.clearRect(0, 0, w, h);
      }
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", release, { passive: true });
    window.addEventListener("blur", release);
    window.addEventListener("resize", fit, { passive: true });
    document.addEventListener("mouseout", onLeave, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      html.classList.remove("jet-cursor");
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", release);
      window.removeEventListener("blur", release);
      window.removeEventListener("resize", fit);
      document.removeEventListener("mouseout", onLeave);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        data-jet-cursor
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[9998] h-full w-full"
      />
      <div
        ref={rootRef}
        data-jet-cursor
        aria-hidden
        style={{ width: SIZE, height: SIZE, opacity: 0, transform: "translate3d(-100px,-100px,0)" }}
        className="pointer-events-none fixed left-0 top-0 z-[9999] select-none will-change-transform"
      >
        <div
          ref={ringRef}
          style={{ opacity: 0 }}
          className="absolute left-1/2 top-1/2 h-9 w-9 rounded-full border border-paper-400/60"
        />
        <div
          ref={bodyRef}
          style={{ perspective: 200, transformStyle: "preserve-3d" }}
          className="h-full w-full will-change-transform"
        >
          <JetGlyph size={SIZE} />
        </div>
      </div>
    </>
  );
}

/** Top-down folded dart, nose up. Token fills flip with the theme. */
export function JetGlyph({ size }: { size: number }) {
  return (
    <svg viewBox="0 0 28 28" width={size} height={size} className="overflow-visible">
      <path d="M14 3.4 4 24.6 12 21.8 14 26.2 16 21.8 24 24.6Z" fill="rgba(0,0,0,0.18)" transform="translate(0 1.4)" />
      <path d="M14 1.5 3 23.8 11.6 20.6Z" className="fill-paper-50 stroke-ink-950" strokeWidth={0.8} strokeLinejoin="round" />
      <path d="M14 1.5 25 23.8 16.4 20.6Z" className="fill-paper-200 stroke-ink-950" strokeWidth={0.8} strokeLinejoin="round" />
      <path d="M14 1.5 11.6 20.6 13.3 25 14 23Z" className="fill-paper-400 stroke-ink-950" strokeWidth={0.6} strokeLinejoin="round" />
      <path d="M14 1.5 16.4 20.6 14.7 25 14 23Z" className="fill-paper-600 stroke-ink-950" strokeWidth={0.6} strokeLinejoin="round" />
    </svg>
  );
}

export function PaperJetCursor() {
  const supported = useJetCursorSupported();
  const enabled = useJetCursorEnabled();
  return supported && enabled ? <Jet /> : null;
}
