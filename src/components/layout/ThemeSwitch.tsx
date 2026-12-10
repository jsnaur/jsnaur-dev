"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/cn";
import { setThemePref, useThemePref, type ThemePref } from "@/lib/theme";
import { setJetCursorEnabled, useJetCursorEnabled, useJetCursorSupported } from "./PaperJetCursor";
import { JetIcon, MonitorIcon, MoonIcon, SunIcon } from "./NavIcons";

const OPTIONS: { value: ThemePref; label: string; Icon: typeof SunIcon }[] = [
  { value: "light", label: "Light", Icon: SunIcon },
  { value: "dark", label: "Dark", Icon: MoonIcon },
  { value: "system", label: "System", Icon: MonitorIcon },
];

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent-400";

function centerOf(el: HTMLElement) {
  const r = el.getBoundingClientRect();
  return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
}

/**
 * Light / Dark / System as one segmented control. The pill slides between
 * options; the page itself changes with a circle that grows from the pressed
 * segment (see setThemePref).
 */
export function ThemeSwitch({ layoutGroup, size = "sm" }: { layoutGroup: string; size?: "sm" | "lg" }) {
  const pref = useThemePref();
  const cell = size === "lg" ? "h-11 w-11" : "h-8 w-8";

  return (
    <div role="radiogroup" aria-label="Colour theme" className="inline-flex rounded-full border border-ink-700 p-0.5">
      {OPTIONS.map(({ value, label, Icon }) => {
        const active = pref === value;
        return (
          <button
            key={value}
            type="button"
            role="radio"
            aria-checked={active}
            aria-label={label}
            title={label}
            onClick={(e) => setThemePref(value, centerOf(e.currentTarget))}
            className={cn(
              "relative flex items-center justify-center rounded-full transition-colors duration-150",
              cell,
              focusRing,
              active ? "text-paper-50" : "text-paper-600 hover:text-paper-200",
            )}
          >
            {active && (
              <motion.span
                layoutId={`${layoutGroup}-theme-pill`}
                aria-hidden
                className="absolute inset-0 rounded-full bg-ink-800"
                transition={{ type: "spring", stiffness: 500, damping: 38 }}
              />
            )}
            <Icon className="relative" />
          </button>
        );
      })}
    </div>
  );
}

/** For the collapsed rail and the phone top bar: one button that steps Light, Dark, System. */
export function ThemeCycleButton({ size = "sm" }: { size?: "sm" | "lg" }) {
  const pref = useThemePref();
  const i = OPTIONS.findIndex((o) => o.value === pref);
  const current = OPTIONS[i];
  const next = OPTIONS[(i + 1) % OPTIONS.length];
  const Icon = current.Icon;
  return (
    <button
      type="button"
      onClick={(e) => setThemePref(next.value, centerOf(e.currentTarget))}
      aria-label={`Theme: ${current.label}. Switch to ${next.label}`}
      title={`Theme: ${current.label}`}
      className={cn(
        "flex items-center justify-center rounded-full text-paper-400 transition-colors hover:bg-ink-800 hover:text-paper-50",
        size === "lg" ? "h-11 w-11" : "h-9 w-9",
        focusRing,
      )}
    >
      <motion.span key={current.value} initial={{ rotate: -60, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} transition={{ duration: 0.3, ease: [0.32, 0.72, 0, 1] }}>
        <Icon />
      </motion.span>
    </button>
  );
}

/** Turns the paper jet cursor on or off. Hidden on touch and reduced-motion devices. */
export function JetToggle() {
  const supported = useJetCursorSupported();
  const on = useJetCursorEnabled();
  if (!supported) return null;
  return (
    <button
      type="button"
      onClick={() => setJetCursorEnabled(!on)}
      aria-pressed={on}
      aria-label="Paper jet cursor"
      title={on ? "Paper jet cursor: on" : "Paper jet cursor: off"}
      className={cn(
        "relative flex h-9 w-9 items-center justify-center rounded-full transition-colors duration-150 hover:bg-ink-800",
        focusRing,
        on ? "text-accent-300" : "text-paper-600 hover:text-paper-200",
      )}
    >
      <motion.span animate={{ rotate: on ? 0 : -35, y: on ? 0 : 2 }} transition={{ type: "spring", stiffness: 420, damping: 22 }}>
        <JetIcon />
      </motion.span>
      {/* A strike line draws across when off, so state is not colour alone. */}
      <motion.span
        aria-hidden
        className="absolute h-px w-5 origin-left rotate-45 bg-current"
        style={{ left: 10, top: 10 }}
        initial={false}
        animate={{ scaleX: on ? 0 : 1 }}
        transition={{ duration: 0.22, ease: [0.32, 0.72, 0, 1] }}
      />
    </button>
  );
}
