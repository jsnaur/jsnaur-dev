"use client";

import { useState } from "react";
import { gesturix, lynk } from "@/data/portfolio";
import { MockupCarousel } from "@/components/ui/MockupCarousel";
import { Reveal } from "@/components/ui/Reveal";
import { Lightbox } from "@/components/ui/Lightbox";
import { FactList, ProjectIntro, StackList } from "@/components/projects/ProjectParts";

type Shot = { src: string; alt: string };

type MobileProject = {
  id: string;
  index: string;
  name: string;
  tagline: string;
  role: string;
  period: string;
  github: string;
  highlights: readonly string[];
  stack: readonly string[];
  screens: readonly string[];
};

function MobileColumn({
  p,
  width,
  tone,
  onOpen,
}: {
  p: MobileProject;
  width: number;
  tone: "brass" | "navy";
  onOpen: (s: Shot) => void;
}) {
  return (
    <article id={p.id}>
      <ProjectIntro
        index={p.index}
        kind="Mobile app"
        name={p.name}
        line={p.tagline}
        role={p.role}
        period={p.period}
        size="md"
        links={[{ label: "Repository", href: p.github }]}
      />
      <div className="mt-10">
        <MockupCarousel
          width={width}
          tone={tone}
          autoMs={2400}
          ariaLabel={`${p.name} screens`}
          onSlideClick={onOpen}
          slides={p.screens.map((src, i) => ({ src, alt: `${p.name} screen ${i + 1}` }))}
        />
      </div>
      <FactList items={p.highlights} className="mt-10" />
      <StackList stack={p.stack} className="mt-8" />
    </article>
  );
}

/** Two mobile apps side by side: same role, different problems, read as a pair. */
export function ExhibitDiptych() {
  const [open, setOpen] = useState<Shot | null>(null);

  return (
    <section className="relative border-b border-ink-700 px-6 py-20 sm:px-10 sm:py-24 lg:px-14">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-20 lg:grid-cols-2 lg:gap-0 lg:divide-x lg:divide-ink-700">
        <Reveal className="lg:pr-12">
          <MobileColumn
            p={{ id: "gesturix", index: "04", ...gesturix, screens: gesturix.screens.slice(0, 5) }}
            width={170}
            tone="brass"
            onOpen={setOpen}
          />
        </Reveal>
        <Reveal delay={0.08} className="lg:pl-12">
          <MobileColumn p={{ id: "lynk", index: "05", ...lynk }} width={180} tone="navy" onOpen={setOpen} />
        </Reveal>
      </div>

      <Lightbox open={!!open} onClose={() => setOpen(null)} src={open?.src ?? ""} alt={open?.alt ?? ""} />
    </section>
  );
}
