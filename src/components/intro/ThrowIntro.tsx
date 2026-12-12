"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { animate } from "framer-motion";
import { profile } from "@/data/portfolio";
import { HandNote } from "@/components/home/HandNote";
import { JetGlyph, useJetCursorEnabled, useJetCursorSupported } from "@/components/layout/PaperJetCursor";
import { alongFlight, makeCut, type Cut, type Point } from "./cut";
import { readIntroPhase, setIntroPhase, useIntroPhase } from "./phase";
import { drawStreamlines, type Obstacle } from "./streamlines";

const JET = 56;
const REST_Y = 0.66; // of the viewport height; the note below is placed to match
const ARM = 40; // half the width of the sling
const TUG = 130; // furthest the jet stretches from rest
const WIND_UP_AT = 2.4; // untouched, it starts pulling itself back, which shows the move
const AUTO_AT = 3;
const UP = -Math.PI / 2;
const FLIGHT_S = 0.6;
const PART_DELAY_MS = 360;
const PART_MS = 650;
// Close to constant speed: a sharper ease-out has the jet gone before it is seen.
const GLIDE = [0.3, 0.4, 0.6, 1] as const;
const EASE_IN_OUT = [0.77, 0, 0.175, 1] as const;

const place = (x: number, y: number, angle: number, scale = 1) =>
  `translate3d(${(x - JET / 2).toFixed(1)}px, ${(y - JET / 2).toFixed(1)}px, 0) rotate(${(((angle - UP) * 180) / Math.PI).toFixed(1)}deg) scale(${scale.toFixed(3)})`;

/** The cover over Home on a first visit: throw the jet, and the screen opens along its flight. */
export function ThrowIntro({ active }: { active: boolean }) {
  const phase = useIntroPhase();

  useEffect(() => {
    document.documentElement.dataset.introReady = "1";
  }, []);

  // Leaving Home with the cover up (back button) must not leave the next page held.
  useEffect(() => {
    if (!active && readIntroPhase() !== "done") setIntroPhase("done");
  }, [active, phase]);

  return active && phase !== "done" ? <Cover /> : null;
}

/** What is printed on the cover. Each half carries a copy, so the cut goes through it. */
function Face() {
  return (
    <div className="absolute inset-x-0 top-[16%] px-6 text-center">
      <p className="font-display text-[3rem] leading-[0.98] tracking-[-0.045em] text-paper-50 sm:text-7xl">
        Jesnar <br className="sm:hidden" />
        Tindogan
      </p>
      <p className="mx-auto mt-4 max-w-[18rem] text-[12px] font-medium uppercase leading-relaxed tracking-[0.14em] text-paper-400 sm:max-w-none">
        {profile.role}
      </p>
    </div>
  );
}

function Cover() {
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const jetRef = useRef<HTMLDivElement>(null);
  const slingRef = useRef<SVGPathElement>(null);
  const aimRef = useRef<SVGLineElement>(null);
  const halfRefs = useRef<(HTMLDivElement | null)[]>([]);
  const mouse = useRef<Point | null>(null);
  const thrown = useRef(false);
  const [cut, setCut] = useState<Cut | null>(null);

  const jetSupported = useJetCursorSupported();
  const jetEnabled = useJetCursorEnabled();
  const hasCursorJet = useRef(false);
  useEffect(() => {
    hasCursorJet.current = jetSupported && jetEnabled;
  }, [jetSupported, jetEnabled]);

  /** Out without the show. Keyboard skips are instant; pointer skips fade. */
  const skip = useCallback((instant: boolean) => {
    if (thrown.current) return;
    thrown.current = true;
    const root = rootRef.current;
    if (instant || !root) return setIntroPhase("done");
    setIntroPhase("flight");
    root.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 200, easing: "ease-out", fill: "forwards" }).onfinish =
      () => setIntroPhase("done");
  }, []);

  // At rest and while being pulled: one loop moves the jet, the sling and the air.
  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    const jet = jetRef.current;
    if (!root || !canvas || !ctx || !jet) return;

    const coarse = window.matchMedia("(pointer: coarse)").matches;
    const hex = getComputedStyle(document.documentElement).getPropertyValue("--color-paper-400").trim();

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

    const pull = { x: 0, y: 0 };
    let grab: { id: number; x: number; y: number; trail: { x: number; y: number; t: number }[] } | null = null;
    let time = 0;
    let flow = 0;
    let idle = 0;
    let last = performance.now();
    let raf = 0;
    const at = { x: 0, y: 0 };

    const launch = (angle: number) => {
      if (thrown.current) return;
      thrown.current = true;
      cancelAnimationFrame(raf);
      const bend = Math.min(80, Math.max(30, w * 0.07)) * (0.7 + Math.random() * 0.6) * (Math.random() < 0.5 ? -1 : 1);
      setCut(makeCut({ ...at }, { x: Math.cos(angle), y: Math.sin(angle) }, w, h, bend));
    };
    const tossUp = () => launch(UP + (Math.random() - 0.5) * 0.6);

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      time += dt;

      if (!grab) {
        idle += dt;
        const windUp = Math.max(0, (idle - WIND_UP_AT) / (AUTO_AT - WIND_UP_AT));
        const settle = 1 - Math.exp(-14 * dt);
        pull.x += (0 - pull.x) * settle;
        pull.y += (TUG * 0.7 * windUp * windUp - pull.y) * settle;
        if (idle >= AUTO_AT) return tossUp();
      }

      const length = Math.hypot(pull.x, pull.y);
      // Rubber band: the further you pull, the less the jet gives.
      const give = length ? (TUG * (1 - Math.exp(-length / TUG))) / length : 0;
      const restX = w / 2;
      const restY = h * REST_Y;
      at.x = restX + pull.x * give;
      at.y = restY + pull.y * give + (grab ? 0 : Math.sin(time * 2.2) * 4);
      const taut = Math.min(1, length / TUG);
      const angle = length > 12 ? Math.atan2(-pull.y, -pull.x) : UP;
      flow += dt * (1.1 + 3.5 * taut);

      jet.style.transform = place(at.x, at.y, angle);
      const dx = Math.cos(angle);
      const dy = Math.sin(angle);
      const anchorY = restY + JET * 0.3;
      slingRef.current?.setAttribute(
        "d",
        `M${restX - ARM} ${anchorY} L${at.x - dx * JET * 0.3} ${at.y - dy * JET * 0.3} L${restX + ARM} ${anchorY}`,
      );
      const aim = aimRef.current;
      if (aim) {
        // Nothing to aim until it is pulled (a zero-length round cap still draws a dot).
        aim.style.opacity = `${Math.min(1, taut * 6)}`;
        aim.setAttribute("x1", `${at.x + dx * JET * 0.7}`);
        aim.setAttribute("y1", `${at.y + dy * JET * 0.7}`);
        aim.setAttribute("x2", `${at.x + dx * (JET * 0.7 + 170 * taut)}`);
        aim.setAttribute("y2", `${at.y + dy * (JET * 0.7 + 170 * taut)}`);
      }

      const obstacles: Obstacle[] = [{ x: at.x, y: at.y, strength: 1 + 0.8 * taut }];
      if (mouse.current && !grab) obstacles.push({ ...mouse.current, strength: 0.7 });
      drawStreamlines(ctx, w, h, flow, coarse ? 28 : 22, `${hex}33`, obstacles);
    };

    const onDown = (e: PointerEvent) => {
      if (grab || (e.target as Element).closest("button")) return;
      e.preventDefault();
      root.setPointerCapture(e.pointerId);
      grab = { id: e.pointerId, x: e.clientX, y: e.clientY, trail: [{ x: e.clientX, y: e.clientY, t: e.timeStamp }] };
      pull.x = 0;
      pull.y = 0;
      idle = 0;
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "touch") mouse.current = { x: e.clientX, y: e.clientY };
      if (!grab || e.pointerId !== grab.id) return;
      pull.x = e.clientX - grab.x;
      pull.y = e.clientY - grab.y;
      grab.trail.push({ x: e.clientX, y: e.clientY, t: e.timeStamp });
      if (grab.trail.length > 8) grab.trail.shift();
    };
    const onUp = (e: PointerEvent) => {
      if (!grab || e.pointerId !== grab.id) return;
      // Speed over the last moments of the gesture: a quick flick upward is a throw
      // the way the finger went; anything slower flies opposite the pull.
      const from = grab.trail.find((p) => e.timeStamp - p.t < 90);
      const span = from ? Math.max(16, e.timeStamp - from.t) : 0;
      const vx = from ? (e.clientX - from.x) / span : 0;
      const vy = from ? (e.clientY - from.y) / span : 0;
      grab = null;
      if (vy < -0.5) launch(Math.atan2(vy, vx));
      else if (Math.hypot(pull.x, pull.y) > 12) launch(Math.atan2(-pull.y, -pull.x));
      else tossUp();
    };
    const onCancel = () => {
      grab = null;
    };

    root.addEventListener("pointerdown", onDown);
    root.addEventListener("pointerup", onUp);
    root.addEventListener("pointercancel", onCancel);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("resize", fit, { passive: true });
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      root.removeEventListener("pointerdown", onDown);
      root.removeEventListener("pointerup", onUp);
      root.removeEventListener("pointercancel", onCancel);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("resize", fit);
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape" && e.key !== "Enter" && e.key !== " ") return;
      e.preventDefault();
      skip(true);
    };
    const onWheel = () => skip(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("wheel", onWheel, { passive: true });
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("wheel", onWheel);
    };
  }, [skip]);

  // Thrown: the jet flies the cut, the halves part behind it, then it comes back as the cursor.
  useLayoutEffect(() => {
    const jet = jetRef.current;
    const source = canvasRef.current;
    if (!cut || !jet || !source) return;
    const halves = halfRefs.current.filter((el): el is HTMLDivElement => el !== null);
    for (const half of halves) {
      const copy = half.querySelector("canvas");
      if (!copy) continue;
      copy.width = source.width;
      copy.height = source.height;
      copy.getContext("2d")?.drawImage(source, 0, 0);
    }
    const edges = halves.flatMap((half) => Array.from(half.querySelectorAll("polyline")));

    const running: { stop: () => void }[] = [];
    const parting: Animation[] = [];

    running.push(
      animate(0, 1, {
        duration: FLIGHT_S,
        ease: GLIDE,
        onUpdate: (t) => {
          const p = alongFlight(cut, t);
          jet.style.transform = place(p.x, p.y, p.angle, 1 + 0.15 * t);
          for (const edge of edges) edge.style.strokeDashoffset = `${1 - t}`;
        },
      }),
    );

    const comeBack = () => {
      const to = mouse.current;
      if (!to || !hasCursorJet.current) return setIntroPhase("done");
      const from = alongFlight(cut, 1);
      // A wide turn rather than a straight line home.
      const via = {
        x: (from.x + to.x) / 2 + (to.y - from.y) * 0.35,
        y: (from.y + to.y) / 2 - (to.x - from.x) * 0.35,
      };
      running.push(
        animate(0, 1, {
          duration: 0.55,
          ease: EASE_IN_OUT,
          onUpdate: (t) => {
            const u = 1 - t;
            const x = u * u * from.x + 2 * u * t * via.x + t * t * to.x;
            const y = u * u * from.y + 2 * u * t * via.y + t * t * to.y;
            const heading = Math.atan2(u * (via.y - from.y) + t * (to.y - via.y), u * (via.x - from.x) + t * (to.x - via.x));
            jet.style.transform = place(x, y, heading, 1.15 - 0.65 * t);
          },
          onComplete: () => setIntroPhase("done"),
        }),
      );
    };

    const timer = window.setTimeout(() => {
      setIntroPhase("flight");
      halves.forEach((half, i) => {
        const { x, y } = cut.shifts[i];
        parting.push(
          half.animate([{ transform: "translate3d(0, 0, 0)" }, { transform: `translate3d(${x}px, ${y}px, 0)` }], {
            duration: PART_MS,
            easing: `cubic-bezier(${EASE_IN_OUT.join(",")})`,
            fill: "forwards",
          }),
        );
      });
      parting[0].onfinish = comeBack;
    }, PART_DELAY_MS);

    return () => {
      window.clearTimeout(timer);
      running.forEach((a) => a.stop());
      parting.forEach((a) => a.cancel());
    };
  }, [cut]);

  return (
    <div
      ref={rootRef}
      role="dialog"
      aria-label="Intro: throw the paper jet to open the portfolio, or skip"
      className={`intro-cover fixed inset-0 z-[200] touch-none select-none overflow-hidden ${
        cut ? "pointer-events-none" : "cursor-grab active:cursor-grabbing"
      }`}
    >
      <div className={`absolute inset-0 bg-ink-950 ${cut ? "invisible" : ""}`}>
        <canvas ref={canvasRef} aria-hidden className="absolute inset-0 h-full w-full" />
        <Face />
        <svg aria-hidden className="absolute inset-0 h-full w-full overflow-visible">
          <path ref={slingRef} fill="none" className="stroke-paper-600" strokeWidth={1} />
          <circle cx={`calc(50% - ${ARM}px)`} cy={`calc(${REST_Y * 100}% + ${JET * 0.3}px)`} r={3} className="fill-paper-400" />
          <circle cx={`calc(50% + ${ARM}px)`} cy={`calc(${REST_Y * 100}% + ${JET * 0.3}px)`} r={3} className="fill-paper-400" />
          <line ref={aimRef} strokeWidth={2} strokeLinecap="round" strokeDasharray="1 9" className="stroke-accent-300 opacity-0" />
        </svg>
        <HandNote className="absolute left-[calc(50%+1.5rem)] top-[calc(66%+2.5rem)]">throw me</HandNote>
        <button
          type="button"
          onClick={() => skip(false)}
          className="absolute right-3 top-3 min-h-11 min-w-16 cursor-pointer rounded-full border border-ink-600 px-4 text-[12px] font-medium uppercase tracking-[0.14em] text-paper-200 transition-[border-color,color,transform] duration-150 ease-out hover:border-paper-400 hover:text-paper-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-400 active:scale-[0.97] sm:right-6 sm:top-6"
        >
          Skip
        </button>
      </div>

      {cut?.clips.map((clip, side) => (
        <div
          key={side}
          aria-hidden
          ref={(el) => {
            halfRefs.current[side] = el;
          }}
          style={{ clipPath: clip }}
          className="absolute inset-0 bg-ink-950 will-change-transform"
        >
          <canvas className="absolute inset-0 h-full w-full" />
          <Face />
          {/* The raw edge of the cut, drawn outward from where the jet took off. */}
          <svg className="absolute inset-0 h-full w-full overflow-visible">
            {[cut.line.slice(0, cut.launch + 1).reverse(), cut.line.slice(cut.launch)].map((points, i) => (
              <polyline
                key={i}
                points={points.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ")}
                fill="none"
                pathLength={1}
                strokeDasharray={1}
                strokeDashoffset={1}
                strokeWidth={2}
                className="stroke-paper-400"
              />
            ))}
          </svg>
        </div>
      ))}

      {/* Placed at rest in the server markup, so it is there before any script runs. */}
      <div
        ref={jetRef}
        aria-hidden
        className="pointer-events-none absolute left-0 top-0 will-change-transform"
        style={{
          width: JET,
          height: JET,
          transform: `translate3d(calc(50vw - ${JET / 2}px), calc(${REST_Y * 100}vh - ${JET / 2}px), 0)`,
        }}
      >
        <JetGlyph size={JET} />
      </div>
    </div>
  );
}
