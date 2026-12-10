"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { events, eventCategories, type EventCategory, type EventEntry } from "@/data/events";
import { Lightbox } from "@/components/ui/Lightbox";
import { cn } from "@/lib/cn";

type Openable = { src: string; alt: string };

const EASE = [0.22, 1, 0.36, 1] as const;

function EventRow({ event, onOpen }: { event: EventEntry; onOpen: (img: Openable) => void }) {
  return (
    <motion.li
      layout="position"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, transition: { duration: 0.15 } }}
      transition={{ duration: 0.45, ease: EASE }}
      id={event.id}
      className="grid grid-cols-1 gap-3 border-t border-ink-700 py-10 first:border-t-0 first:pt-0 sm:py-12 lg:grid-cols-12 lg:gap-12"
    >
      {/* One line above the title on phones; its own column from desktop up. */}
      <div className="flex items-baseline gap-3 lg:col-span-3 lg:block">
        <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-paper-600">
          <time>{event.timeframe}</time>
        </p>
        <p className="text-sm text-paper-400 lg:mt-2">{event.category}</p>
      </div>

      <div className="lg:col-span-9">
        <h2 className="font-display text-2xl text-paper-50 sm:text-3xl">{event.title}</h2>
        <p className="mt-2 text-paper-400">
          <span className="text-paper-200">{event.role}</span>
          {event.highlights.length > 0 && <> · {event.highlights.join(", ")}</>}
        </p>
        <p className="mt-4 max-w-2xl leading-relaxed text-paper-200">{event.blurb}</p>

        {/* Fixed three-up thumbnails so every event's photos line up on the same grid. */}
        <ul className="mt-6 grid grid-cols-3 gap-2 sm:gap-3">
          {event.images.map((src, i) => {
            const alt = `${event.title}, photo ${i + 1} of ${event.images.length}`;
            return (
              <li key={src}>
                <button
                  type="button"
                  onClick={() => onOpen({ src, alt })}
                  aria-label={`Enlarge ${alt}`}
                  className="group relative block aspect-[4/3] w-full overflow-hidden rounded-md border border-ink-700 bg-ink-800 transition-colors hover:border-ink-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-400"
                >
                  <Image
                    src={src}
                    alt={alt}
                    fill
                    sizes="(max-width: 1024px) 33vw, 22vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </motion.li>
  );
}

export function EventsSection() {
  const [filter, setFilter] = useState<EventCategory | "All">("All");
  const [open, setOpen] = useState<Openable | null>(null);

  const sorted = useMemo(() => {
    const arr = filter === "All" ? events : events.filter((e) => e.category === filter);
    return [...arr].sort((a, b) => b.sortKey - a.sortKey);
  }, [filter]);

  const filters: Array<EventCategory | "All"> = ["All", ...eventCategories];

  return (
    <section id="events" className="relative border-b border-ink-700 px-6 py-12 sm:px-10 sm:py-16 lg:px-14">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-4 border-b border-ink-700 pb-8">
          <div role="group" aria-label="Filter events by type" className="flex flex-wrap gap-2">
            {filters.map((f) => {
              const active = f === filter;
              return (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFilter(f)}
                  aria-pressed={active}
                  className={cn(
                    "relative min-h-10 rounded-full border px-4 text-sm transition-colors duration-200 active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-400",
                    active ? "border-transparent text-ink-950" : "border-ink-700 text-paper-400 hover:border-ink-600 hover:text-paper-50",
                  )}
                >
                  {/* The white pill slides between filters instead of blinking on and off. */}
                  {active && (
                    <motion.span
                      layoutId="events-filter-pill"
                      className="absolute inset-0 rounded-full bg-paper-50"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  )}
                  <span className="relative">{f}</span>
                </button>
              );
            })}
          </div>
          <p aria-live="polite" className="ml-auto text-sm text-paper-600">
            {sorted.length} {sorted.length === 1 ? "event" : "events"}
          </p>
        </div>

        <ol className="mt-10 sm:mt-12">
          <AnimatePresence mode="popLayout" initial={false}>
            {sorted.map((event) => (
              <EventRow key={event.id} event={event} onOpen={setOpen} />
            ))}
          </AnimatePresence>
        </ol>
      </div>

      <Lightbox open={!!open} onClose={() => setOpen(null)} src={open?.src ?? ""} alt={open?.alt ?? ""} />
    </section>
  );
}
