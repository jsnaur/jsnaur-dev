"use client";

import Image from "next/image";
import { useState } from "react";
import { motion } from "framer-motion";
import { awards, type Award, type AwardProject } from "@/data/awards";
import { Reveal } from "@/components/ui/Reveal";
import { Lightbox } from "@/components/ui/Lightbox";
import { BrowserFrame } from "@/components/ui/BrowserFrame";
import { StackList } from "@/components/projects/ProjectParts";
import { PhotoTile } from "@/components/ui/PhotoTile";
import { cn } from "@/lib/cn";

type Openable = { src: string; alt: string };
type OpenFn = (img: Openable) => void;

const EYEBROW = "text-[12px] font-medium uppercase tracking-[0.14em] text-paper-600";

function ProjectPanel({ project, tagline, onOpen }: { project: AwardProject; tagline?: string; onOpen: OpenFn }) {
  return (
    <div className="mt-10 grid grid-cols-1 gap-8 rounded-xl border border-ink-700 bg-ink-900 p-5 sm:p-8 lg:grid-cols-12 lg:gap-10">
      <div className="lg:col-span-5">
        <div className="flex items-center gap-3">
          {project.logo && (
            <span className="relative block h-11 w-11 shrink-0 overflow-hidden rounded-lg border border-ink-700 bg-white">
              <Image src={project.logo} alt="" fill sizes="44px" className="object-contain p-1" />
            </span>
          )}
          <div>
            <p className={EYEBROW}>What we built</p>
            <h3 className="mt-1 font-display text-2xl text-paper-50">{project.name}</h3>
          </div>
        </div>
        {tagline && <p className="mt-4 text-paper-400">&ldquo;{tagline}&rdquo;</p>}
        <p className="mt-4 text-base leading-relaxed text-paper-200">{project.description}</p>

        <StackList stack={project.stack} className="mt-8" />
      </div>

      <div className="lg:col-span-7">
        <BrowserFrame
          url={project.design.url}
          rightSlot={
            <button
              type="button"
              onClick={() => onOpen({ src: project.design.src, alt: project.design.alt })}
              aria-label="View the full landing page design"
              className="whitespace-nowrap -my-2.5 min-h-11 rounded px-2 py-3 text-[11px] font-medium uppercase tracking-[0.12em] text-paper-400 transition-colors hover:text-paper-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-400"
            >
              <span className="sm:hidden">Open</span>
              <span className="hidden sm:inline">Full page</span>
            </button>
          }
        >
          {/* Tall full-page export, scrolled in place. Shown at its native width and
              unoptimized: upscaling or recompressing it is what made it blurry. */}
          <div
            className="h-[360px] overflow-y-auto overscroll-contain sm:h-[440px]"
            style={{ backgroundColor: project.design.background }}
          >
            <Image
              src={project.design.src}
              alt={project.design.alt}
              width={project.design.width}
              height={project.design.height}
              unoptimized
              className="mx-auto h-auto w-full"
              style={{ maxWidth: project.design.width }}
            />
          </div>
        </BrowserFrame>
        <p className="mt-3 text-sm text-paper-600">Landing page design. Scroll inside the frame to see all of it.</p>
      </div>
    </div>
  );
}

function AwardBlock({ award, index, onOpen }: { award: Award; index: string; onOpen: OpenFn }) {
  const landscapePhotos = award.photos.filter((p) => p.shape === "landscape");
  const portraitPhotos = award.photos.filter((p) => p.shape === "portrait");
  // One portrait sits beside a wide landscape; two portraits share the row evenly.
  const twoPortraits = portraitPhotos.length > 1;

  return (
    <article id={award.id}>
      <Reveal>
        <p className={cn(EYEBROW, "flex items-center gap-3")}>
          <span className="font-mono tabular-nums tracking-normal">{index}</span>
          <span aria-hidden className="h-px w-6 bg-ink-600" />
          <time>{award.date}</time>
        </p>
        {/* Two-tone headline: the recognition in white, where it was given in grey. */}
        <h2 className="mt-4 max-w-4xl font-display text-3xl leading-[1.1] text-paper-50 sm:text-4xl lg:text-[2.75rem]">
          {award.title} <span className="text-paper-600">{award.context}</span>
        </h2>
        <p className="mt-3 text-sm text-paper-400">{award.issuer}</p>
      </Reveal>

      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
        <Reveal delay={0.06} className="lg:col-span-7">
          <div className="relative">
            <PhotoTile
              {...award.hero}
              onOpen={onOpen}
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="aspect-[3/2]"
            />
            {/* Sibling of the tile, not a child: the tile is already a button. */}
            {award.video && (
              <a
                href={award.video.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group/video mt-3 flex min-h-11 w-fit items-center gap-2.5 rounded-full border border-ink-700 bg-black/75 sm:absolute sm:right-3 sm:top-3 sm:mt-0 pl-4 pr-3.5 text-[13px] font-medium text-white transition-[background-color,transform] duration-200 ease-out hover:bg-black active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-400 motion-reduce:transition-none"
              >
                <svg aria-hidden viewBox="0 0 10 12" className="h-3 w-2.5 fill-current">
                  <path d="M0 0l10 6-10 6z" />
                </svg>
                {award.video.label}
                <span
                  aria-hidden
                  className="transition-transform duration-200 ease-out group-hover/video:-translate-y-0.5 group-hover/video:translate-x-0.5 motion-reduce:transition-none"
                >
                  &#8599;
                </span>
              </a>
            )}
          </div>
        </Reveal>

        <Reveal delay={0.12} className="lg:col-span-5">
          {/* When the build has its own panel below, the name and slogan live there, not twice. */}
          {award.project ? (
            <p className={EYEBROW}>The story</p>
          ) : (
            <>
              <p className={EYEBROW}>The project</p>
              <h3 className="mt-2 font-display text-3xl text-paper-50">{award.storyTitle}</h3>
              {award.tagline && <p className="mt-1 text-paper-400">&ldquo;{award.tagline}&rdquo;</p>}
            </>
          )}
          <p className="mt-5 leading-relaxed text-paper-200">{award.summary}</p>

          <dl className="mt-8 divide-y divide-ink-700 border-y border-ink-700">
            {award.facts.map((f) => (
              <div key={f.label} className="flex items-baseline justify-between gap-6 py-3">
                <dt className="text-sm text-paper-600">{f.label}</dt>
                <dd className="text-right text-[15px] font-medium text-paper-50">{f.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-4 sm:mt-6 sm:gap-6 lg:grid-cols-12">
        {landscapePhotos.map((photo) => (
          <Reveal
            key={photo.src}
            delay={0.05}
            className={cn("col-span-2", twoPortraits ? "lg:col-span-6" : "lg:col-span-8")}
          >
            <PhotoTile
              {...photo}
              onOpen={onOpen}
              sizes="(max-width: 1024px) 100vw, 60vw"
              className="aspect-[3/2] h-full"
            />
          </Reveal>
        ))}
        {portraitPhotos.map((photo, i) => (
          <Reveal
            key={photo.src}
            delay={0.1 + i * 0.05}
            className={twoPortraits ? "lg:col-span-3" : "col-span-2 lg:col-span-4"}
          >
            <PhotoTile
              {...photo}
              onOpen={onOpen}
              sizes="(max-width: 1024px) 50vw, 30vw"
              className={cn("h-full lg:aspect-auto", twoPortraits ? "aspect-[3/4]" : "aspect-[4/5] sm:aspect-[3/4]")}
            />
          </Reveal>
        ))}
      </div>

      <div className="mt-10">
        <Reveal delay={0.15}>
          <p className={EYEBROW}>Certificates</p>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {award.certificates.map((c) => (
              <motion.button
                key={c.src}
                type="button"
                whileHover={{ y: -3 }}
                transition={{ type: "spring", stiffness: 380, damping: 28 }}
                onClick={() => onOpen({ src: c.src, alt: c.alt })}
                aria-label={`Open ${c.label}`}
                className="group flex items-center gap-4 rounded-lg border border-ink-700 bg-ink-900/80 p-3 text-left transition-colors hover:border-ink-600"
              >
                <span className="relative block aspect-[10/7] w-28 shrink-0 overflow-hidden rounded border border-ink-700 bg-white">
                  <Image src={c.src} alt={c.alt} fill sizes="112px" className="object-cover" />
                </span>
                <span className="flex flex-col">
                  <span className="text-sm font-medium text-paper-50 transition-colors group-hover:text-paper-200">
                    {c.label}
                  </span>
                  <span className="mt-1 text-xs text-paper-600">{award.date}</span>
                </span>
              </motion.button>
            ))}
          </div>
        </Reveal>
      </div>

      {award.project && (
        <Reveal delay={0.05}>
          <ProjectPanel project={award.project} tagline={award.tagline} onOpen={onOpen} />
        </Reveal>
      )}
    </article>
  );
}

export function RecognitionSection() {
  const [open, setOpen] = useState<Openable | null>(null);

  return (
    <section
      id="recognition"
      className="relative border-b border-ink-700 px-6 py-16 sm:px-10 sm:py-20 lg:px-14"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-20 sm:gap-24">
          {awards.map((award, i) => (
            <div key={award.id} className={cn(i > 0 && "border-t border-ink-700 pt-20 sm:pt-24")}>
              <AwardBlock award={award} index={String(i + 1).padStart(2, "0")} onOpen={setOpen} />
            </div>
          ))}
        </div>
      </div>

      <Lightbox
        open={!!open}
        onClose={() => setOpen(null)}
        src={open?.src ?? ""}
        alt={open?.alt ?? ""}
      />
    </section>
  );
}
