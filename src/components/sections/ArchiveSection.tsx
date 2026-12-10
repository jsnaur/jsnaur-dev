"use client";

import { useState } from "react";
import { campusee } from "@/data/portfolio";
import { ProjectIntro, StackList } from "@/components/projects/ProjectParts";
import { Reveal } from "@/components/ui/Reveal";
import { Lightbox } from "@/components/ui/Lightbox";
import { TransparentMockup } from "@/components/ui/TransparentMockup";

/** Earlier work on the Projects page: CampuSee. */
export function ArchiveSection() {
  const [open, setOpen] = useState<{ src: string; alt: string } | null>(null);

  return (
    <section
      id="archive"
      className="relative border-b border-ink-700 px-6 py-20 sm:px-10 sm:py-24 lg:px-14"
    >
      <div className="mx-auto max-w-7xl">
        <Reveal>
            <article id="campusee" className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-5">
                <ProjectIntro
                  index="06"
                  kind="Earlier work"
                  name={campusee.name}
                  line={campusee.tagline}
                  role={campusee.role}
                  size="md"
                  links={[{ label: "Repository", href: campusee.github }]}
                />
                <StackList stack={campusee.stack} className="mt-10" />
              </div>
              <div className="lg:col-span-7">
                <div className="flex flex-wrap justify-center gap-6 sm:gap-4 lg:justify-end">
                  {campusee.screens.map((s, i) => {
                    const rhythms: ("a" | "b" | "c")[] = ["a", "b", "c", "a"];
                    const rotations = [-4, -1, 2, 5];
                    return (
                      <TransparentMockup
                        key={s}
                        src={s}
                        alt={`CampuSee screen ${i + 1}`}
                        width={140}
                        rotate={rotations[i]}
                        rhythm={rhythms[i]}
                        enterFrom={i < 2 ? "left" : "right"}
                        delayIndex={i}
                        tone="neutral"
                        onClick={() => setOpen({ src: s, alt: `CampuSee screen ${i + 1}` })}
                        ariaLabel={`Enlarge CampuSee screen ${i + 1}`}
                      />
                    );
                  })}
                </div>
              </div>
            </article>
          </Reveal>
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
