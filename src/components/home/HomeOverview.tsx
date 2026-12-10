import Image from "next/image";
import Link from "next/link";
import { pages, profile, taracse } from "@/data/portfolio";
import { getsmo } from "@/data/getsmo";
import { tagumpai } from "@/data/tagumpai";
import { awards } from "@/data/awards";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { HandNote } from "./HandNote";

const work = [
  {
    name: taracse.name,
    line: taracse.tagline,
    role: "Solo build · Live at taracse.tech",
    href: "/projects#taracse",
    img: taracse.desktop.landing,
    alt: "TaraCSE landing page",
    note: "building this one now",
  },
  {
    name: getsmo.name,
    line: "Review platform and learning community for Filipino engineering students.",
    role: getsmo.role,
    href: "/projects#getsmo",
    img: getsmo.screenshot.src,
    alt: getsmo.screenshot.alt,
  },
  {
    name: tagumpai.name,
    line: "Review platform for LET and NAPOLCOM examinees.",
    role: `${tagumpai.role} · ${tagumpai.course}`,
    href: "/projects#tagumpai",
    img: tagumpai.screenshot.src,
    alt: tagumpai.screenshot.alt,
  },
];

function SeeAll({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="group inline-flex min-h-11 items-center gap-2 text-[12px] font-medium uppercase tracking-[0.12em] text-paper-200 transition-colors hover:text-paper-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-400"
    >
      <span className="border-b border-ink-600 pb-0.5 transition-colors group-hover:border-paper-50">
        {children}
      </span>
      {/* Arrow nudges forward on hover: this link leaves the page, the motion says where. */}
      <span aria-hidden className="transition-transform duration-200 ease-out group-hover:translate-x-1">
        →
      </span>
    </Link>
  );
}

function Block({
  eyebrow,
  title,
  caption,
  href,
  linkLabel,
  children,
}: {
  eyebrow: string;
  title: string;
  caption?: string;
  href: string;
  linkLabel: string;
  children: React.ReactNode;
}) {
  return (
    <section className="border-b border-ink-700 px-6 py-16 sm:px-10 lg:px-14 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div className="flex flex-col gap-6 border-b border-ink-700 pb-8 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading eyebrow={eyebrow} title={title} caption={caption} />
            <div className="shrink-0">
              <SeeAll href={href}>{linkLabel}</SeeAll>
            </div>
          </div>
        </Reveal>
        {children}
      </div>
    </section>
  );
}

export function HomeOverview() {
  const more = pages.filter((p) => ["about", "leadership", "events"].includes(p.id));

  return (
    <>
      <Block
        eyebrow="Selected work"
        title="Things I built and shipped."
        caption="A live product I run solo, a startup I co-founded, and a team I led."
        href="/projects"
        linkLabel="All projects"
      >
        <ul>
          {work.map((w, i) => (
            <li key={w.name} className="border-b border-ink-700 last:border-b-0">
              <Reveal delay={i * 0.06}>
                <Link
                  href={w.href}
                  className="group grid grid-cols-1 gap-5 py-8 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-400 sm:grid-cols-12 sm:items-center sm:gap-8"
                >
                  <div className="relative sm:col-span-5">
                    <div className="relative aspect-[16/10] overflow-hidden rounded-md border border-ink-700 bg-ink-900">
                      <Image
                        src={w.img}
                        alt={w.alt}
                        fill
                        sizes="(max-width: 640px) 100vw, 40vw"
                        className="object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                      />
                    </div>
                    {w.note && (
                      <HandNote className="absolute -bottom-7 right-2 sm:-right-4">{w.note}</HandNote>
                    )}
                  </div>
                  <div className={w.note ? "pt-5 sm:col-span-7 sm:pt-0" : "sm:col-span-7"}>
                    <h3 className="font-display text-2xl text-paper-50 sm:text-3xl">
                      {w.name}
                      <span
                        aria-hidden
                        className="ml-3 inline-block text-paper-600 transition-[transform,color] duration-200 ease-out group-hover:translate-x-1 group-hover:text-paper-50"
                      >
                        →
                      </span>
                    </h3>
                    <p className="mt-3 max-w-lg text-base leading-relaxed text-paper-200">{w.line}</p>
                    <p className="mt-3 text-[12px] font-medium uppercase tracking-[0.12em] text-paper-600">
                      {w.role}
                    </p>
                  </div>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </Block>

      <Block
        eyebrow="Recognition"
        title="Where the work got noticed."
        href="/awards"
        linkLabel="All awards"
      >
        <ul>
          {awards.map((a, i) => (
            <li key={a.id} className="border-b border-ink-700 last:border-b-0">
              <Reveal delay={i * 0.06}>
                <Link
                  href={`/awards#${a.id}`}
                  className="group flex flex-col gap-2 py-7 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-400 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8"
                >
                  <div>
                    <p className="font-display text-xl text-paper-50 sm:text-2xl">
                      <span className="text-accent-300">{a.title}</span> {a.context}
                    </p>
                    <p className="mt-2 text-sm text-paper-400">{a.issuer}</p>
                  </div>
                  <span className="shrink-0 font-mono text-[12px] text-paper-600 tabular-nums">{a.date}</span>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </Block>

      <section className="border-b border-ink-700 px-6 py-16 sm:px-10 lg:px-14 lg:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-px overflow-hidden rounded-lg border border-ink-700 bg-ink-700 md:grid-cols-3">
          {more.map((p) => (
            <Link
              key={p.id}
              href={p.href}
              className="group flex min-h-40 flex-col justify-between bg-ink-950 p-6 transition-colors hover:bg-ink-900 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent-400"
            >
              <span className="font-mono text-[11px] text-paper-600">
                {p.num} / {p.label}
              </span>
              <div>
                <p className="font-display text-xl text-paper-50">
                  {p.label}
                  <span aria-hidden className="ml-2 inline-block text-paper-600 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-paper-50">
                    →
                  </span>
                </p>
                <p className="mt-2 text-sm leading-relaxed text-paper-400">{p.summary}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="px-6 py-20 sm:px-10 lg:px-14 lg:py-28">
        <Reveal className="mx-auto max-w-7xl">
          <span className="text-[12px] font-medium uppercase tracking-[0.14em] text-paper-600">Contact</span>
          <h2 className="mt-4 max-w-2xl font-display text-4xl leading-[1.05] text-paper-50 sm:text-5xl">
            Have a project or a role in mind? Let&apos;s talk.
          </h2>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button href={`mailto:${profile.email}`}>Email me</Button>
            <Button href="/contact" variant="outline">
              Other ways to reach me
            </Button>
          </div>
        </Reveal>
      </section>
    </>
  );
}
