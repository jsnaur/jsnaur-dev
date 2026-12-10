"use client";

import { motion } from "framer-motion";
import { methodology } from "@/data/portfolio";
import { Reveal } from "@/components/ui/Reveal";

/** How I work: three principles, each backed by work shown elsewhere on the site. */
export function MethodologySection() {
  return (
    <section id="methodology" className="relative border-b border-ink-700 px-6 py-16 sm:px-10 sm:py-20 lg:px-14">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-paper-600">How I work</p>
          <h2 className="mt-4 max-w-2xl font-display text-3xl leading-[1.1] text-paper-50 sm:text-4xl">
            Three habits, and where you can see them.
          </h2>
        </Reveal>

        <ol className="mt-14 grid grid-cols-1 gap-14 lg:grid-cols-3 lg:gap-10">
          {methodology.map((m, i) => (
            <li key={m.title}>
              {/* The rule draws itself left to right as each column arrives. */}
              <motion.span
                aria-hidden
                className="block h-px origin-left bg-ink-600"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, margin: "-10% 0px" }}
                transition={{ duration: 0.9, delay: 0.12 * i, ease: [0.65, 0, 0.35, 1] }}
              />
              <Reveal delay={0.12 * i + 0.1}>
                <p className="mt-6 font-mono text-[12px] tabular-nums text-paper-600">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-3 font-display text-2xl text-paper-50">{m.title}</h3>
                <p className="mt-3 leading-relaxed text-paper-200">{m.manifesto}</p>
                <ul className="mt-6 space-y-3">
                  {m.evidence.map((e) => (
                    <li key={e} className="flex gap-3 text-[15px] leading-snug text-paper-400">
                      <span aria-hidden className="mt-[9px] h-px w-3 shrink-0 bg-ink-600" />
                      <span>{e}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
