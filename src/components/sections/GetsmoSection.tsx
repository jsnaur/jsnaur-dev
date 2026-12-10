import Image from "next/image";
import { getsmo } from "@/data/getsmo";
import { Reveal } from "@/components/ui/Reveal";
import { BrowserFrame } from "@/components/ui/BrowserFrame";
import { ListBlock, ProjectIntro, StackList } from "@/components/projects/ProjectParts";

export function GetsmoSection() {
  return (
    <section id="getsmo" className="relative border-b border-ink-700 px-6 py-20 sm:px-10 sm:py-24 lg:px-14">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-5">
            {/* Sticky on desktop: the name and link stay beside the screenshots while they scroll past. */}
            <div className="lg:sticky lg:top-10">
            <ProjectIntro
              index="02"
              kind="Startup"
              name={getsmo.name}
              line={`\u201C${getsmo.headline}\u201D`}
              role={getsmo.role}
              links={[
                { label: `Visit ${getsmo.domain}`, href: getsmo.url, primary: true },
                { label: "Facebook page", href: getsmo.facebook },
              ]}
            />
            <p className="mt-10 max-w-xl leading-relaxed text-paper-200">{getsmo.description}</p>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-7">
            <a
              href={getsmo.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${getsmo.domain} in a new tab`}
              className="group block rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-400"
            >
              <BrowserFrame
                url={getsmo.domain}
                className="transition-[border-color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1 group-hover:border-ink-600"
              >
                <Image
                  src={getsmo.screenshot.src}
                  alt={getsmo.screenshot.alt}
                  width={getsmo.screenshot.width}
                  height={getsmo.screenshot.height}
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="h-auto w-full"
                />
              </BrowserFrame>
            </a>
            <div className="mt-10 grid grid-cols-1 gap-10 sm:grid-cols-2">
              <ListBlock title="Subjects at launch" items={getsmo.subjects} />
              <StackList stack={getsmo.stack} />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
