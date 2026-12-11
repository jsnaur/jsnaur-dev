"use client";

import { useEffect, useRef } from "react";
import { useResolvedTheme } from "@/lib/theme";
import { useJetCursorEnabled, useJetCursorSupported } from "./PaperJetCursor";

/*
 * Airflow: hairline streamlines drifting across the page like smoke lines in a
 * wind tunnel. The pointer is an obstacle the lines part around; the paper jet
 * leaves a short wake; scrolling briefly speeds the flow. Monochrome and faint
 * on purpose: texture, never a feature competing with the content.
 */

const WAKE_POOL = 28;
const WAKE_LIFE = 0.85; // seconds
const REDUCED = "(prefers-reduced-motion: reduce)";
const COARSE = "(pointer: coarse)";

type Wake = { on: boolean; x: number; y: number; age: number; amp: number };

const ease = (k: number, dt: number) => 1 - Math.exp(-k * dt);

function readRgb(token: string, fallback: string) {
  const hex = getComputedStyle(document.documentElement).getPropertyValue(token).trim();
  const m = /^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(hex);
  return m ? `${parseInt(m[1], 16)}, ${parseInt(m[2], 16)}, ${parseInt(m[3], 16)}` : fallback;
}

export function AirflowBackground() {
  const theme = useResolvedTheme();
  const jetEnabled = useJetCursorEnabled();
  const jetSupported = useJetCursorSupported();
  const jetOn = jetEnabled && jetSupported;
  const canvasRef = useRef<HTMLCanvasElement>(null);
  // Read inside the loop without restarting it.
  const live = useRef({ rgb: "163, 163, 163", base: 0.1, peak: 0.2, jet: false, redraw: () => {} });

  useEffect(() => {
    const light = theme === "light";
    live.current.rgb = readRgb("--color-paper-400", light ? "82, 82, 82" : "163, 163, 163");
    // Dark gets a touch more: grey on black reads weaker than grey on white.
    live.current.base = light ? 0.09 : 0.1;
    live.current.peak = 0.2;
    live.current.redraw();
  }, [theme]);

  useEffect(() => {
    live.current.jet = jetOn;
  }, [jetOn]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const shared = live.current;

    const reduced = window.matchMedia(REDUCED).matches;
    const coarse = window.matchMedia(COARSE).matches;
    const spacing = coarse ? 30 : 22;
    const step = coarse ? 28 : 22; // horizontal sample distance
    const frameGap = coarse ? 1 / 30 : 0; // phones draw at 30fps

    let w = 0;
    let h = 0;
    const fit = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    fit();

    const s = {
      flow: Math.random() * 100, // accumulated drift phase
      tx: -9999, ty: -9999,      // pointer
      x: -9999, y: -9999,        // smoothed obstacle
      vx: 0, vy: 0,
      presence: 0,               // obstacle strength, fades in and out
      present: false,
      scrollV: 0,                // smoothed scroll speed, px/s
      lastScroll: window.scrollY,
      lastScrollT: performance.now(),
      fade: reduced ? 1 : 0,     // whole-layer fade in on first paint
      idle: 0,
    };

    const wakes: Wake[] = Array.from({ length: WAKE_POOL }, () => ({ on: false, x: 0, y: 0, age: 0, amp: 0 }));
    let nextWake = 0;
    let wakeDebt = 0;
    const addWake = (x: number, y: number, amp: number) => {
      const p = wakes[nextWake];
      nextWake = (nextWake + 1) % WAKE_POOL;
      Object.assign(p, { on: true, x, y, age: 0, amp });
    };

    const R = 130; // obstacle reach

    const displace = (x: number, y0: number, i: number) => {
      // Two slow travelling waves; per-line phase keeps neighbours out of step.
      const ph = i * 0.73;
      let y =
        y0 +
        3.2 * Math.sin(x * 0.0065 - s.flow * 0.9 + ph) +
        1.6 * Math.sin(x * 0.017 - s.flow * 1.7 + ph * 2.3);

      // Scroll leans the field slightly, like air dragged by the page.
      y += s.scrollV * 0.006 * ((x / w) - 0.5) * 2;

      if (s.presence > 0.001) {
        const dx = x - s.x;
        const dy = y - s.y;
        if (Math.abs(dx) < R * 2 && Math.abs(dy) < R * 1.4) {
          // Part around the pointer: strongest on the lines that would hit it.
          const along = Math.exp(-(dx * dx) / (2 * 70 * 70));
          const push = (26 * 38 * 38) / (dy * dy + 38 * 38);
          y += (dy >= 0 ? 1 : -1) * push * along * s.presence;
        }
      }

      for (const k of wakes) {
        if (!k.on) continue;
        const dx = x - k.x;
        const dy = y0 - k.y;
        const d2 = dx * dx + dy * dy;
        if (d2 > 90 * 90) continue;
        const d = Math.sqrt(d2);
        const t = k.age / WAKE_LIFE;
        y += k.amp * (1 - t) * (1 - t) * Math.exp(-d2 / (2 * 34 * 34)) * Math.sin(d * 0.14 - k.age * 16);
      }
      return y;
    };

    const draw = () => {
      const { rgb, base, peak } = live.current;
      ctx.clearRect(0, 0, w, h);
      const lines = Math.ceil(h / spacing) + 2;
      const offset = (h - (lines - 1) * spacing) / 2;

      const path = new Path2D();
      const near = new Path2D();
      const nearOn = s.presence > 0.01;
      for (let i = 0; i < lines; i++) {
        const y0 = offset + i * spacing;
        const isNear = nearOn && Math.abs(y0 - s.y) < R * 1.3;
        let px = -step;
        let py = displace(px, y0, i);
        path.moveTo(px, py);
        if (isNear) near.moveTo(px, py);
        // Midpoint quadratics keep the hairline smooth at a coarse sample rate.
        for (let x = 0; x <= w + step; x += step) {
          const y = displace(x, y0, i);
          const mx = (px + x) / 2;
          const my = (py + y) / 2;
          path.quadraticCurveTo(px, py, mx, my);
          if (isNear) near.quadraticCurveTo(px, py, mx, my);
          px = x;
          py = y;
        }
      }

      ctx.lineWidth = 1;
      ctx.strokeStyle = `rgba(${rgb}, ${(base * s.fade).toFixed(3)})`;
      ctx.stroke(path);

      // A soft lit patch that follows the pointer: the only brighter moment.
      if (nearOn) {
        const g = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, R);
        g.addColorStop(0, `rgba(${rgb}, ${((peak - base) * s.presence * s.fade).toFixed(3)})`);
        g.addColorStop(1, `rgba(${rgb}, 0)`);
        ctx.strokeStyle = g;
        ctx.stroke(near);
      }
    };

    shared.redraw = () => {
      if (reduced) draw();
    };

    if (reduced) {
      // One still frame; no listeners, no loop.
      draw();
      const onResize = () => {
        fit();
        draw();
      };
      window.addEventListener("resize", onResize, { passive: true });
      return () => {
        window.removeEventListener("resize", onResize);
        shared.redraw = () => {};
      };
    }

    let raf = 0;
    let last = performance.now();
    let acc = 0;

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const rawDt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
      last = now;

      // Settle to 30fps once nothing has moved for a few seconds: the drift is
      // slow enough that it reads the same, and the laptop fan stays quiet.
      s.idle += rawDt;
      const gap = frameGap || (s.idle > 3 ? 1 / 30 : 0);
      acc += rawDt;
      if (acc < gap) return;
      const dt = Math.min(0.05, acc);
      acc = 0;

      s.fade += (1 - s.fade) * ease(1.6, dt);

      // Scroll speed decays on its own between scroll events.
      s.scrollV *= Math.pow(0.02, dt);
      s.flow += dt * (0.32 + Math.min(2.4, Math.abs(s.scrollV) / 900));

      const px = s.x;
      const py = s.y;
      s.x += (s.tx - s.x) * ease(14, dt);
      s.y += (s.ty - s.y) * ease(14, dt);
      s.vx += ((s.x - px) / dt - s.vx) * ease(10, dt);
      s.vy += ((s.y - py) / dt - s.vy) * ease(10, dt);
      s.presence += ((s.present ? 1 : 0) - s.presence) * ease(5, dt);

      // The jet's wake: only when it is flying, and only at speed.
      const speed = Math.hypot(s.vx, s.vy);
      if (live.current.jet && s.present && speed > 260) {
        const k = Math.min(1, (speed - 260) / 1600);
        wakeDebt += (10 + 22 * k) * dt;
        while (wakeDebt >= 1) {
          wakeDebt -= 1;
          // Drop the wake slightly behind the nose, where the air was pushed.
          const back = 14 / Math.max(1, speed);
          addWake(s.x - s.vx * back, s.y - s.vy * back, 5 + 7 * k);
        }
      } else {
        wakeDebt = 0;
      }
      for (const k of wakes) {
        if (!k.on) continue;
        k.age += dt;
        if (k.age >= WAKE_LIFE) k.on = false;
      }

      draw();
    };

    const start = () => {
      if (raf || document.hidden) return;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };
    const stop = () => {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      s.tx = e.clientX;
      s.ty = e.clientY;
      if (!s.present && s.presence < 0.01) {
        // Appear where the pointer is, rather than sweeping in from a corner.
        s.x = s.tx;
        s.y = s.ty;
      }
      s.present = true;
      s.idle = 0;
    };
    const onLeave = (e: MouseEvent) => {
      if (!e.relatedTarget) s.present = false;
    };
    const onDown = (e: PointerEvent) => {
      s.idle = 0;
      // On touch screens a tap gives the flow one soft push where it landed.
      if (e.pointerType === "touch") addWake(e.clientX, e.clientY, 8);
    };
    const onScroll = () => {
      const now = performance.now();
      const dtS = Math.max(8, now - s.lastScrollT) / 1000;
      const v = (window.scrollY - s.lastScroll) / dtS;
      s.lastScroll = window.scrollY;
      s.lastScrollT = now;
      s.scrollV += (Math.max(-4000, Math.min(4000, v)) - s.scrollV) * 0.35;
      s.idle = 0;
    };
    const onVisibility = () => (document.hidden ? stop() : start());

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", fit, { passive: true });
    document.addEventListener("mouseout", onLeave, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    start();

    return () => {
      stop();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", fit);
      document.removeEventListener("mouseout", onLeave);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  // Painted first at z-0; SiteShell makes the content wrapper `relative` so
  // every page paints over it while fixed layers (rail, lightbox) keep their z.
  return <canvas ref={canvasRef} aria-hidden className="pointer-events-none fixed inset-0 z-0 h-full w-full" />;
}
