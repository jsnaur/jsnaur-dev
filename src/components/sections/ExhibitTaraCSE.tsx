"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { taracse } from "@/data/portfolio";
import { BrowserFrame } from "@/components/ui/BrowserFrame";
import { MockupCarousel } from "@/components/ui/MockupCarousel";
import { Reveal } from "@/components/ui/Reveal";
import { Lightbox } from "@/components/ui/Lightbox";
import { FactList, ProjectIntro, StackList } from "@/components/projects/ProjectParts";

/* Auto-scrolling browser preview with manual takeover */
function ScrollableLanding({ src, alt }: { src: string; alt: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [paused, setPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const inView = useInView(containerRef, { margin: "-20% 0px" });

  useEffect(() => {
    const el = containerRef.current;
    if (!el || !inView || paused) return;

    let raf = 0;
    let last = performance.now();
    const speed = 22; // px / second

    const tick = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      const max = el.scrollHeight - el.clientHeight;
      if (max <= 0) {
        raf = requestAnimationFrame(tick);
        return;
      }
      let next = el.scrollTop + speed * dt;
      if (next >= max) next = 0; // loop back to top
      el.scrollTop = next;
      setProgress(next / max);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, paused]);

  // Manual scroll updates progress
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const onScroll = () => {
      const max = el.scrollHeight - el.clientHeight;
      if (max > 0) setProgress(el.scrollTop / max);
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <BrowserFrame
        url={taracse.domain}
        href={taracse.deployed}
        className="relative"
        rightSlot={
          <div className="flex items-center gap-2">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-verdict opacity-60" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-verdict" />
            </span>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="-my-2.5 inline-flex min-h-11 items-center rounded px-2 text-[11px] font-medium uppercase tracking-[0.12em] text-paper-400 transition-colors hover:bg-ink-700 hover:text-paper-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-400"
              aria-label="View the full TaraCSE landing page"
            >
              Full page
            </button>
          </div>
        }
      >
        <div
          ref={containerRef}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onTouchStart={() => setPaused(true)}
          className="h-[420px] sm:h-[520px] lg:h-[580px] overflow-y-auto overscroll-contain bg-ink-950"
        >
          <Image
            src={src}
            alt={alt}
            width={1600}
            height={6000}
            className="h-auto w-full"
            sizes="(max-width: 1024px) 100vw, 60vw"
            priority={false}
          />
        </div>
        {/* Progress hairline: shows how far the auto-preview has travelled down the page. */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-ink-700">
          <div
            className="h-full bg-accent-400 transition-[width] duration-150"
            style={{ width: `${progress * 100}%` }}
          />
        </div>
        {/* Status overlay */}
        <div className="pointer-events-none absolute bottom-3 right-3 rounded border border-ink-700 bg-ink-950/85 px-2 py-1">
          <span className="text-[11px] text-paper-400">
            {paused ? "Scrolling by hand" : "Auto-scrolling"}
          </span>
        </div>
      </BrowserFrame>

      <Lightbox open={open} onClose={() => setOpen(false)} src={src} alt={alt} />
    </>
  );
}

/* RAG architecture diagram */
function RAGDiagram() {
  // Observed on the wrapper: the SVG is display:none on phones and would never report in view.
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });
  // Each node is one or two lines so longer labels never overflow the 140px box.
  const nodes: [string, string?][] = [
    ["User Query"],
    ["Embed", "(Gemini)"],
    ["Vector Search", "(pgvector)"],
    ["Context Inject"],
    ["LLM Response"],
    ["Rate Limit", "(10/min)"],
  ];

  return (
    <div ref={ref} className="relative">
      <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-paper-600">
        How the AI answers
      </p>
      <h3 className="mt-3 font-display text-2xl text-paper-50 sm:text-3xl">
        How a question becomes a grounded answer.
      </h3>

      <div className="mt-8 hidden overflow-x-auto pb-2 sm:block">
        <svg
          viewBox="0 40 980 62"
          className="min-w-[860px] w-full"
          role="img"
          aria-label="RAG flow: user query, Gemini embedding, pgvector search, context injection, LLM response, rate limit of 10 requests per minute"
        >
          {nodes.map(([line1, line2], i) => {
            const x = 30 + i * 156;
            // Vertical centering: single-line at y=75; two-line at y=68 / 82.
            const singleY = 75;
            return (
              <g key={line1}>
                <motion.rect
                  x={x}
                  y={50}
                  width={140}
                  height={42}
                  rx={6}
                  fill="var(--color-ink-900)"
                  stroke="var(--color-ink-600)"
                  strokeWidth={1}
                  initial={{ opacity: 0 }}
                  animate={inView ? { opacity: 1 } : {}}
                  transition={{ duration: 0.4, delay: 0.15 * i }}
                />
                <motion.text
                  x={x + 70}
                  y={line2 ? 68 : singleY}
                  fontSize={11}
                  fill="var(--color-paper-200)"
                  textAnchor="middle"
                  className="font-mono"
                  initial={{ opacity: 0 }}
                  animate={inView ? { opacity: 1 } : {}}
                  transition={{ duration: 0.4, delay: 0.15 * i + 0.1 }}
                >
                  <tspan x={x + 70}>{line1}</tspan>
                  {line2 && (
                    <tspan x={x + 70} dy={13} fill="var(--color-paper-600)">
                      {line2}
                    </tspan>
                  )}
                </motion.text>
                {i < nodes.length - 1 && (
                  <motion.line
                    x1={x + 140}
                    y1={71}
                    x2={x + 156}
                    y2={71}
                    stroke="var(--color-accent-300)"
                    strokeWidth={1}
                    initial={{ pathLength: 0 }}
                    animate={inView ? { pathLength: 1 } : {}}
                    transition={{ duration: 0.3, delay: 0.15 * i + 0.2 }}
                  />
                )}
              </g>
            );
          })}
        </svg>
      </div>

      {/* Phones: the same flow stacked top to bottom, so every step is visible without sideways scrolling. */}
      <ol className="mt-8 sm:hidden">
        {nodes.map(([line1, line2], i) => (
          <motion.li
            key={line1}
            className="relative pl-7"
            initial={{ opacity: 0, y: 6 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.35, delay: 0.1 * i, ease: [0.22, 1, 0.36, 1] }}
          >
            {i < nodes.length - 1 && (
              <span aria-hidden className="absolute bottom-[-4px] left-[7px] top-[22px] w-px bg-accent-300/50" />
            )}
            <span aria-hidden className="absolute left-0 top-[9px] h-[15px] w-[15px] rounded-full border border-ink-600 bg-ink-900" />
            <div className="pb-4 pt-1.5">
              <span className="font-mono text-[13px] text-paper-200">{line1}</span>
              {line2 && <span className="ml-2 font-mono text-[12px] text-paper-600">{line2}</span>}
            </div>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}

export function ExhibitTaraCSE() {
  const [openImg, setOpenImg] = useState<{ src: string; alt: string } | null>(null);

  return (
    <section
      id="taracse"
      className="relative border-b border-ink-700 px-6 py-20 sm:px-10 sm:py-24 lg:px-14"
    >
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <ProjectIntro
            index="01"
            kind="Live product"
            name={taracse.name}
            line={taracse.tagline}
            role={taracse.role}
            period={taracse.period}
            links={[
              { label: `Visit ${taracse.domain}`, href: taracse.deployed, primary: true },
              { label: "Repository", href: taracse.github },
              { label: "Facebook page", href: taracse.facebook },
            ]}
          />
        </Reveal>

        <Reveal delay={0.08} className="mt-14">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-8">
              <ScrollableLanding src={taracse.desktop.landing} alt="TaraCSE landing page" />
              <p className="mt-3 text-sm text-paper-600">
                The live landing page. Hover to scroll it yourself.
              </p>
            </div>
            <div className="lg:col-span-4">
              <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-paper-600">What I did</p>
              <FactList items={taracse.highlights} className="mt-3" />
              <StackList stack={taracse.stack} className="mt-8" />
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.05} className="mt-20">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-paper-600">On a phone</p>
              <h3 className="mt-3 font-display text-3xl text-paper-50 sm:text-4xl">
                The same app, sized for a thumb.
              </h3>
              <p className="mt-4 max-w-md leading-relaxed text-paper-200">
                Landing, dashboard, practice, mock exam, and analytics all adapt to mobile.
                Shared components and breakpoints, not a second codebase.
              </p>
            </div>
            <div className="lg:col-span-6">
              <MockupCarousel
                width={210}
                tone="brass"
                ariaLabel="TaraCSE mobile screens"
                onSlideClick={setOpenImg}
                slides={[
                  { src: taracse.mobile.landing, alt: "TaraCSE on mobile: landing" },
                  { src: taracse.mobile.dashboard, alt: "TaraCSE on mobile: dashboard" },
                  { src: taracse.mobile.practice, alt: "TaraCSE on mobile: practice" },
                  { src: taracse.mobile.mock, alt: "TaraCSE on mobile: mock exam" },
                  { src: taracse.mobile.analytics, alt: "TaraCSE on mobile: analytics" },
                ]}
              />
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.05} className="mt-20">
          <div className="rounded-lg border border-ink-700 bg-ink-900 p-6 sm:p-10">
            <RAGDiagram />
          </div>
        </Reveal>
      </div>

      <Lightbox
        open={!!openImg}
        onClose={() => setOpenImg(null)}
        src={openImg?.src ?? ""}
        alt={openImg?.alt ?? ""}
      />
    </section>
  );
}
