import Image from "next/image";
import { tagumpai } from "@/data/tagumpai";
import { Reveal } from "@/components/ui/Reveal";
import { BrowserFrame } from "@/components/ui/BrowserFrame";
import { ListBlock, ProjectIntro, StackList } from "@/components/projects/ProjectParts";

export function TagumpaiSection() {
  return (
    <section id="tagumpai" className="relative border-b border-ink-700 px-6 py-20 sm:px-10 sm:py-24 lg:px-14">
      <div className="mx-auto max-w-7xl">
        {/* Mirrors Getsmo (media left here) so two web products in a row do not read as a template. */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:order-2 lg:col-span-5">
            {/* Sticky on desktop: the name and link stay beside the screenshots while they scroll past. */}
            <div className="lg:sticky lg:top-10">
            <ProjectIntro
              index="03"
              kind="Class project"
              name={tagumpai.name}
              line={`\u201C${tagumpai.headline}\u201D`}
              role={tagumpai.role}
              period={tagumpai.course}
              links={[{ label: `Visit ${tagumpai.domain}`, href: tagumpai.url, primary: true }]}
            />
            <p className="mt-10 max-w-xl leading-relaxed text-paper-200">{tagumpai.description}</p>
            <ListBlock title="Exams covered" items={tagumpai.exams} className="mt-10" />
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:order-1 lg:col-span-7">
            <a
              href={tagumpai.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${tagumpai.domain} in a new tab`}
              className="group block rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-400"
            >
              <BrowserFrame
                url={tagumpai.domain}
                className="transition-[border-color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1 group-hover:border-ink-600"
              >
                <Image
                  src={tagumpai.screenshot.src}
                  alt={tagumpai.screenshot.alt}
                  width={tagumpai.screenshot.width}
                  height={tagumpai.screenshot.height}
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="h-auto w-full"
                />
              </BrowserFrame>
            </a>
            <figure className="mt-10">
              <div className="overflow-hidden rounded-lg border border-ink-700">
                <Image
                  src={tagumpai.photo.src}
                  alt={tagumpai.photo.alt}
                  width={tagumpai.photo.width}
                  height={tagumpai.photo.height}
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="h-auto w-full"
                />
              </div>
              <figcaption className="mt-3 text-sm text-paper-600">{tagumpai.photo.caption}</figcaption>
            </figure>
            <StackList stack={tagumpai.stack} className="mt-10" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
