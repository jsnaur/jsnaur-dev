"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/cn";

/**
 * A handwritten margin note with an arrow that draws itself in when scrolled
 * into view. The site's one handwritten voice: used once, on the project not yet launched.
 * The arrow rises from the note to point up into the screenshot above it.
 */
export function HandNote({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div
      className={cn("pointer-events-none flex items-end gap-1 text-accent-300", className)}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, margin: "-15% 0px" }}
    >
      <svg width="46" height="34" viewBox="0 0 46 34" fill="none" aria-hidden className="mb-3 rotate-180">
        <motion.path
          d="M3 4c10 1 22 6 30 16 2.5 3 4 6 5 9"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          variants={{ hidden: { pathLength: 0 }, shown: { pathLength: 1 } }}
          transition={{ duration: 0.7, ease: [0.65, 0, 0.35, 1], delay: 0.25 }}
        />
        <motion.path
          d="M32 25l6 4.5 2-7"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          variants={{ hidden: { pathLength: 0 }, shown: { pathLength: 1 } }}
          transition={{ duration: 0.25, ease: "easeOut", delay: 0.9 }}
        />
      </svg>
      <motion.span
        className="font-hand text-[22px] leading-none"
        variants={{ hidden: { opacity: 0, y: 4 }, shown: { opacity: 1, y: 0 } }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.span>
    </motion.div>
  );
}
