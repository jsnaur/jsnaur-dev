"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { useJetCursorSupported } from "@/components/layout/PaperJetCursor";

// Clockwise from 3 o'clock, the same order atan2 walks in screen space.
const DIRECTIONS = ["right", "down-right", "down", "down-left", "left", "up-left", "up", "up-right"] as const;
type Gaze = (typeof DIRECTIONS)[number] | "center";

const GLANCES = ["down-left", "down", "down-right"] as const;
const GLANCE_MS = 900;
/** A quick look at something below the photo. `count` makes a repeat count as new. */
export type Glance = { direction: (typeof GLANCES)[number]; count: number };

// Where the eyes sit in the photo, so "up" means above the face, not above the box.
const EYES = { x: 0.74, y: 0.3 };
// Pointer closer than this (fraction of photo width) counts as looking at the camera.
const DEAD_ZONE = 0.24;
// Extra degrees a direction holds on to, so the head doesn't flicker on a boundary.
const STICKINESS = 6;

function pickGaze(dx: number, dy: number, radius: number, current: Gaze): Gaze {
  if (Math.hypot(dx, dy) < radius * (current === "center" ? 1.15 : 1)) return "center";
  const degrees = (Math.atan2(dy, dx) * 180) / Math.PI;
  if (current !== "center") {
    const drift = Math.abs(((degrees - DIRECTIONS.indexOf(current) * 45 + 540) % 360) - 180);
    if (drift < 22.5 + STICKINESS) return current;
  }
  return DIRECTIONS[(Math.round(degrees / 45) + 8) % 8];
}

/**
 * The hero photo, looking at wherever the pointer is. Touch screens have no
 * pointer to follow, so there it only glances at `glance` when one is passed,
 * and fetches those frames the first time. Reduced motion keeps the still.
 */
export function GazePortrait({ alt, glance }: { alt: string; glance?: Glance | null }) {
  const tracking = useJetCursorSupported();
  const reduce = useReducedMotion();
  const glancing = !tracking && !reduce && Boolean(glance);
  const boxRef = useRef<HTMLDivElement>(null);
  const [gaze, setGaze] = useState<Gaze>("center");
  const [peek, setPeek] = useState<Gaze>("center");

  useEffect(() => {
    const box = boxRef.current;
    if (!glancing || !glance || !box) return;
    let cancelled = false;
    let timer = 0;
    Promise.all(Array.from(box.querySelectorAll("img"), (img) => img.decode())).then(
      () => {
        if (cancelled) return;
        setPeek(glance.direction);
        timer = window.setTimeout(() => setPeek("center"), GLANCE_MS);
      },
      () => {},
    );
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [glance, glancing]);

  useEffect(() => {
    const box = boxRef.current;
    if (!tracking || !box) return;

    let cancelled = false;
    let ready = false;
    let onScreen = true;
    let pointer: { x: number; y: number } | null = null;
    let raf = 0;

    const aim = () => {
      raf = 0;
      if (!pointer) {
        setGaze("center");
        return;
      }
      const rect = box.getBoundingClientRect();
      const dx = pointer.x - (rect.left + rect.width * EYES.x);
      const dy = pointer.y - (rect.top + rect.height * EYES.y);
      setGaze((current) => pickGaze(dx, dy, rect.width * DEAD_ZONE, current));
    };
    const schedule = () => {
      if (!raf && ready && onScreen) raf = requestAnimationFrame(aim);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      pointer = { x: e.clientX, y: e.clientY };
      schedule();
    };
    const onLeave = (e: MouseEvent) => {
      if (e.relatedTarget) return;
      pointer = null;
      schedule();
    };

    const observer = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      schedule();
    });
    observer.observe(box);

    // Swapping to a frame that hasn't decoded would flash empty, so wait for all
    // nine. If one fails to load, the photo simply stays still.
    Promise.all(Array.from(box.querySelectorAll("img"), (img) => img.decode())).then(
      () => {
        if (cancelled) return;
        ready = true;
        schedule();
      },
      () => {},
    );

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", schedule, { passive: true });
    document.addEventListener("mouseout", onLeave, { passive: true });

    return () => {
      cancelled = true;
      if (raf) cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", schedule);
      document.removeEventListener("mouseout", onLeave);
    };
  }, [tracking]);

  const frames: Gaze[] = ["center", ...(tracking ? DIRECTIONS : glancing ? GLANCES : [])];
  const shown = tracking ? gaze : glancing ? peek : "center";

  return (
    <div ref={boxRef} className="relative aspect-[729/911]">
      {frames.map((frame) => (
        <Image
          key={frame}
          src={`/portrait/gaze/${frame}.webp`}
          alt={frame === "center" ? alt : ""}
          fill
          unoptimized
          loading="eager"
          fetchPriority={frame === "center" ? "high" : "low"}
          // The new frame fades in over the old one, which stays solid until then.
          // Fading both at once would let the page show through mid-swap.
          className={`object-cover transition-opacity ease-out ${
            frame === shown ? "z-10 opacity-100 duration-[120ms]" : "opacity-0 delay-[120ms] duration-0"
          }`}
        />
      ))}
    </div>
  );
}
