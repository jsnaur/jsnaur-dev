"use client";

import Link from "next/link";
import { useState } from "react";
import { managedTeams } from "@/data/portfolio";
import { Reveal } from "@/components/ui/Reveal";
import { Lightbox } from "@/components/ui/Lightbox";
import { PhotoTile } from "@/components/ui/PhotoTile";
import { cn } from "@/lib/cn";

const EYEBROW = "text-[12px] font-medium uppercase tracking-[0.14em] text-paper-600";

/** One row per team: who, when, and the team photos. Newest first. */
export function TeamsSection() {
  const [open, setOpen] = useState<{ src: string; alt: string } | null>(null);

  return (
    <section className="relative border-b border-ink-700 px-6 py-16 sm:px-10 sm:py-20 lg:px-14">
      <ol className="mx-auto flex max-w-7xl flex-col">
        {managedTeams.map((team, i) => {
          const [lead, ...rest] = team.photos;
          return (
            <li
              key={team.id}
              id={team.id}
              className={cn(
                "grid grid-cols-1 gap-8 xl:grid-cols-12 xl:gap-12",
                i > 0 && "mt-16 border-t border-ink-700 pt-16 sm:mt-20 sm:pt-20",
              )}
            >
              <Reveal className="xl:col-span-5">
                <p className={cn(EYEBROW, "flex items-center gap-3")}>
                  <span className="font-mono tabular-nums tracking-normal">{String(i + 1).padStart(2, "0")}</span>
                  <span aria-hidden className="h-px w-6 bg-ink-600" />
                  <span>{team.period}</span>
                </p>
                <h2 className="mt-4 font-display text-4xl text-paper-50 sm:text-5xl">{team.name}</h2>
                {/* Kept to one line from 640px up; below that it may wrap rather than overflow. */}
                {"context" in team && (
                  <p className="mt-3 text-sm text-paper-200 sm:whitespace-nowrap sm:text-base">{team.context}</p>
                )}
                <p className={cn("text-paper-400", "context" in team ? "mt-1" : "mt-3")}>{team.role}</p>
                {team.projectHref && team.linkLabel && (
                  <Link
                    href={team.projectHref}
                    className="group mt-8 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-paper-50 underline decoration-ink-600 underline-offset-[6px] transition-colors hover:decoration-paper-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-400"
                  >
                    {team.linkLabel}
                    <span aria-hidden className="transition-transform duration-200 group-hover:translate-x-0.5">
                      →
                    </span>
                  </Link>
                )}
              </Reveal>

              <Reveal delay={0.08} className="xl:col-span-7">
                {/* One extra photo sits beside the lead as a narrow column; two or more go in a row underneath. */}
                <div
                  className={cn(
                    "grid gap-4",
                    rest.length === 1 && "grid-cols-3",
                    rest.length > 1 && "grid-cols-2",
                  )}
                >
                  <PhotoTile
                    {...lead}
                    onOpen={setOpen}
                    sizes="(max-width: 1280px) 100vw, 55vw"
                    className={cn(
                      "aspect-[3/2]",
                      rest.length === 1 && "col-span-3 sm:col-span-2",
                      rest.length > 1 && "col-span-2 sm:aspect-[16/9]",
                    )}
                  />
                  {rest.map((photo) => (
                    <PhotoTile
                      key={photo.src}
                      {...photo}
                      onOpen={setOpen}
                      sizes={rest.length > 1 ? "(max-width: 1024px) 50vw, 30vw" : "(max-width: 640px) 100vw, 25vw"}
                      className={
                        rest.length > 1
                          ? "aspect-[4/5] sm:aspect-[4/3]"
                          : "col-span-3 aspect-[3/2] sm:col-span-1 sm:aspect-auto"
                      }
                    />
                  ))}
                </div>
              </Reveal>
            </li>
          );
        })}
      </ol>

      <Lightbox open={!!open} onClose={() => setOpen(null)} src={open?.src ?? ""} alt={open?.alt ?? ""} />
    </section>
  );
}
