import Image from "next/image";
import { about, profile } from "@/data/portfolio";
import { Reveal } from "@/components/ui/Reveal";

/** The why: a short personal story, read as prose rather than a list. */
export function AboutStory() {
  const [lead, ...rest] = about.paragraphs;
  return (
    <section id="story" className="relative border-b border-ink-700 px-6 py-16 sm:px-10 sm:py-20 lg:px-14">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
        <Reveal className="lg:col-span-4">
          <div className="lg:sticky lg:top-10">
            <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-paper-600">Why law</p>
            <h2 className="mt-4 font-display text-3xl leading-[1.1] text-paper-50 sm:text-4xl">{about.heading}</h2>
            <figure className="mt-10 hidden w-40 lg:block">
              <div className="relative aspect-[4/5] overflow-hidden rounded-lg border border-ink-700 bg-ink-900">
                <Image src="/jsnaur-portrait.png" alt={`Portrait of ${profile.name}`} fill sizes="160px" className="object-cover" />
              </div>
              <figcaption className="mt-3 text-sm text-paper-600">{profile.location}</figcaption>
            </figure>
          </div>
        </Reveal>

        <Reveal delay={0.08} className="lg:col-span-8">
          <p className="max-w-2xl text-xl leading-relaxed text-paper-50 sm:text-2xl sm:leading-relaxed">{lead}</p>
          {rest.map((p) => (
            <p key={p} className="mt-6 max-w-2xl text-lg leading-relaxed text-paper-200">
              {p}
            </p>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
