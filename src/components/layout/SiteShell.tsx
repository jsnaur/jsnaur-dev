"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { pages, profile } from "@/data/portfolio";
import { cn } from "@/lib/cn";
import { CloseIcon, MenuIcon, NavIcon, PanelIcon } from "./NavIcons";
import { AirflowBackground } from "./AirflowBackground";
import { PaperJetCursor } from "./PaperJetCursor";
import { JetToggle, ThemeCycleButton, ThemeSwitch } from "./ThemeSwitch";
import { ThrowIntro } from "@/components/intro/ThrowIntro";
import { useIntroCovering } from "@/components/intro/phase";

const RAIL_COLLAPSED = 60;
const RAIL_EXPANDED = 248;
const STORAGE_KEY = "sidebar-collapsed";
const EASE = [0.32, 0.72, 0, 1] as const;

// Collapsed preference lives in localStorage; a tiny external store keeps the
// server render (expanded) and the client value in sync without an effect.
const collapsedListeners = new Set<() => void>();
const collapsedStore = {
  subscribe(cb: () => void) {
    collapsedListeners.add(cb);
    return () => collapsedListeners.delete(cb);
  },
  get: () => window.localStorage.getItem(STORAGE_KEY) === "1",
  set(value: boolean) {
    window.localStorage.setItem(STORAGE_KEY, value ? "1" : "0");
    collapsedListeners.forEach((cb) => cb());
  },
};

const clockFmt = new Intl.DateTimeFormat("en-US", {
  timeZone: "Asia/Manila",
  hour: "2-digit",
  minute: "2-digit",
  hour12: true,
});

function subscribeMinute(cb: () => void) {
  const t = window.setInterval(cb, 15_000);
  return () => window.clearInterval(t);
}

/** Manila time, so a visitor abroad knows whether a reply is likely today. */
function useManilaTime() {
  return useSyncExternalStore(
    subscribeMinute,
    () => clockFmt.format(new Date()),
    () => "",
  );
}

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

function NavList({
  pathname,
  collapsed,
  layoutGroup,
  onNavigate,
  roomy = false,
}: {
  pathname: string;
  collapsed: boolean;
  layoutGroup: string;
  onNavigate?: () => void;
  /** Taller, larger rows that deal in one after another, for the phone drawer. */
  roomy?: boolean;
}) {
  return (
    <ul className="flex flex-col gap-0.5">
      {pages.map((p, i) => {
        const active = isActive(pathname, p.href);
        return (
          <motion.li
            key={p.id}
            className="relative"
            initial={roomy ? { opacity: 0, x: -12 } : false}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.28, delay: 0.08 + i * 0.03, ease: EASE }}
          >
            {active && (
              <motion.span
                layoutId={`${layoutGroup}-active`}
                aria-hidden
                className="absolute inset-0 bg-ink-800"
                transition={{ type: "spring", stiffness: 420, damping: 38 }}
              >
                <span className="absolute inset-y-0 left-0 w-[2px] bg-accent-400" />
              </motion.span>
            )}
            <Link
              href={p.href}
              onClick={onNavigate}
              aria-current={active ? "page" : undefined}
              title={collapsed ? p.label : undefined}
              className={cn(
                "relative flex items-center px-[21px] transition-colors duration-150",
                roomy ? "h-[52px] gap-4 text-[15px]" : "h-11 gap-3 text-[13px]",
                "focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent-400",
                active ? "font-medium text-paper-50" : "text-paper-400 hover:text-paper-50",
              )}
            >
              <NavIcon id={p.id} className="shrink-0" />
              <span
                className={cn(
                  "whitespace-nowrap transition-opacity duration-200",
                  collapsed ? "pointer-events-none opacity-0" : "opacity-100",
                )}
              >
                {p.label}
              </span>
            </Link>
          </motion.li>
        );
      })}
    </ul>
  );
}

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const collapsed = useSyncExternalStore(
    collapsedStore.subscribe,
    collapsedStore.get,
    () => false,
  );
  const [drawerOpen, setDrawerOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const time = useManilaTime();
  const covered = useIntroCovering();
  const railWidth = collapsed ? RAIL_COLLAPSED : RAIL_EXPANDED;

  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    // Turning a tablet to landscape swaps in the rail; don't leave the page inert.
    const wide = window.matchMedia("(min-width: 1024px)");
    const onWide = () => wide.matches && setDrawerOpen(false);
    wide.addEventListener("change", onWide);
    const menuButton = menuButtonRef.current;
    return () => {
      document.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
      document.body.style.overflow = prev;
      // Focus goes back where it came from, once the header is usable again.
      requestAnimationFrame(() => menuButton?.focus({ preventScroll: true }));
    };
  }, [drawerOpen]);

  return (
    <MotionConfig reducedMotion="user">
      <AirflowBackground />
      {/* First in the order, so Tab reaches its Skip button before the held page. */}
      <ThrowIntro active={pathname === "/"} />
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[100] focus:bg-paper-50 focus:px-3 focus:py-2 focus:text-sm focus:text-ink-950"
      >
        Skip to content
      </a>

      {/* Desktop rail */}
      <aside
        aria-label="Site navigation"
        inert={covered}
        style={{ width: railWidth }}
        className="fixed inset-y-0 left-0 z-40 hidden flex-col border-r border-ink-700 bg-ink-950 transition-[width] duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] lg:flex"
      >
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-ink-700 pl-5 pr-3">
          <Link
            href="/"
            className={cn(
              "whitespace-nowrap text-[13px] font-semibold uppercase tracking-[0.08em] text-paper-50 transition-opacity duration-200",
              collapsed ? "pointer-events-none opacity-0" : "opacity-100",
            )}
            tabIndex={collapsed ? -1 : 0}
          >
            Jesnar Tindogan
          </Link>
          <button
            type="button"
            onClick={() => collapsedStore.set(!collapsed)}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            aria-expanded={!collapsed}
            className={cn(
              "flex h-9 w-9 shrink-0 items-center justify-center text-paper-400 transition-colors hover:text-paper-50",
              "focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-400",
              collapsed && "absolute left-[11px]",
            )}
          >
            <PanelIcon />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto overflow-x-hidden py-4">
          <NavList pathname={pathname} collapsed={collapsed} layoutGroup="rail" />
        </nav>

        <div className="shrink-0 border-t border-ink-700">
          {collapsed ? (
            <div className="flex flex-col items-center gap-1 py-3">
              <ThemeCycleButton />
              <JetToggle />
            </div>
          ) : (
            <div className="flex flex-col gap-3 px-4 py-4">
              <div className="flex items-center justify-between">
                <ThemeSwitch layoutGroup="rail" />
                <JetToggle />
              </div>
              <span className="whitespace-nowrap px-1 font-mono text-[11px] text-paper-600">
                {time ? `${time} in ${profile.location}` : profile.location}
              </span>
            </div>
          )}
        </div>
      </aside>

      {/* Mobile top bar */}
      {/* Menu button sits on the same side the drawer opens from. */}
      <header
        inert={drawerOpen || covered}
        className="fixed inset-x-0 top-0 z-40 grid h-14 grid-cols-[44px_1fr_44px] items-center border-b border-ink-700 bg-ink-950/90 px-2 backdrop-blur lg:hidden"
      >
        <button
          ref={menuButtonRef}
          type="button"
          onClick={() => setDrawerOpen(true)}
          aria-label="Open menu"
          aria-expanded={drawerOpen}
          aria-controls="mobile-drawer"
          className="flex h-11 w-11 items-center justify-center text-paper-200 transition-transform active:scale-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-400"
        >
          <MenuIcon />
        </button>
        <Link
          href="/"
          className="flex h-11 items-center justify-center justify-self-center px-2 text-[13px] font-semibold uppercase tracking-[0.08em] text-paper-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-400"
        >
          Jesnar Tindogan
        </Link>
        <ThemeCycleButton size="lg" />
      </header>

      <AnimatePresence>
        {drawerOpen && (
          <>
            <motion.div
              key="backdrop"
              className="fixed inset-0 z-50 bg-black/60 lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setDrawerOpen(false)}
            />
            <motion.aside
              key="drawer"
              id="mobile-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Site navigation"
              className="fixed inset-y-0 left-0 z-50 flex w-[min(80vw,288px)] flex-col border-r border-ink-700 bg-ink-950 lg:hidden"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.32, ease: EASE }}
              // Swipe it back the way it came. It follows the finger leftward only.
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={{ left: 1, right: 0 }}
              onDragEnd={(_, info) => {
                if (info.offset.x < -80 || info.velocity.x < -400) setDrawerOpen(false);
              }}
            >
              <div className="flex h-16 shrink-0 items-center justify-between border-b border-ink-700 pl-5 pr-2">
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-paper-600">Directory</p>
                  <p className="mt-0.5 text-[15px] font-medium text-paper-50">Jesnar Tindogan</p>
                </div>
                <button
                  type="button"
                  autoFocus
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close menu"
                  className="flex h-11 w-11 items-center justify-center text-paper-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-400"
                >
                  <CloseIcon />
                </button>
              </div>
              {/* touch-pan-y: without it the scroll area claims sideways swipes too. */}
              <nav className="flex-1 touch-pan-y overflow-y-auto overflow-x-hidden overscroll-contain py-4">
                <NavList
                  pathname={pathname}
                  collapsed={false}
                  layoutGroup="drawer"
                  roomy
                  onNavigate={() => setDrawerOpen(false)}
                />
              </nav>
              <div className="flex flex-col gap-3 border-t border-ink-700 px-4 py-4">
                <div className="flex items-center justify-between">
                  <ThemeSwitch layoutGroup="drawer" size="lg" />
                  <JetToggle />
                </div>
                <span className="px-1 font-mono text-[11px] text-paper-600">
                  {time ? `${time} in ${profile.location}` : profile.location}
                </span>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <div
        id="content"
        inert={drawerOpen || covered}
        style={{ "--rail": `${railWidth}px` } as React.CSSProperties}
        className="relative pt-14 transition-[padding] duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] lg:pl-[var(--rail)] lg:pt-0"
      >
        {children}
      </div>

      <PaperJetCursor />
    </MotionConfig>
  );
}
