import Image from "next/image";
import { profile } from "@/data/portfolio";
import { Button } from "@/components/ui/Button";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/SocialIcons";

const nameLines = ["Jesnar", "Tindogan"];

const iconLink =
  "flex h-11 w-11 items-center justify-center rounded-md border border-ink-700 text-paper-200 transition-[background-color,color,transform] duration-150 hover:bg-ink-800 hover:text-paper-50 active:scale-[0.95] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-400";

export function HomeHero() {
  return (
    <section
      id="intro"
      className="border-b border-ink-700 px-6 pb-16 pt-12 sm:px-10 sm:pt-16 lg:px-14 lg:pb-24 lg:pt-24"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-7">
          <p
            className="anim-fade-in text-[12px] font-medium uppercase tracking-[0.14em] text-paper-600"
            style={{ animationDelay: "0.05s" }}
          >
            Computer Engineering, CIT-U
          </p>

          {/* Each line rises out of its own mask: the name arrives like a printed title, not a fade. */}
          <h1 className="mt-5 font-display text-[3.5rem] leading-[0.95] tracking-[-0.045em] text-paper-50 sm:text-7xl xl:text-[5.75rem]">
            {nameLines.map((line, i) => (
              <span key={line} className="block overflow-hidden pb-[0.06em]">
                <span
                  className="anim-line-rise block"
                  style={{ animationDelay: `${0.12 + i * 0.09}s` }}
                >
                  {line}
                </span>
              </span>
            ))}
          </h1>

          <p
            className="anim-fade-up mt-6 text-[12px] font-medium uppercase tracking-[0.14em] text-paper-400"
            style={{ animationDelay: "0.35s" }}
          >
            {profile.role}
          </p>

          <p
            className="anim-fade-up mt-6 max-w-xl text-base leading-relaxed text-paper-200 sm:text-[17px]"
            style={{ animationDelay: "0.42s" }}
          >
            I&apos;m a 3rd-year Computer Engineering student building backend
            foundations and AI-integrated products today, in preparation for law
            school tomorrow. The same rigor that ships software ships arguments.
          </p>

          <p
            className="anim-fade-up mt-6 flex items-center gap-2.5 text-sm text-paper-400"
            style={{ animationDelay: "0.48s" }}
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inset-0 animate-ping rounded-full bg-verdict/60 motion-reduce:hidden" />
              <span className="relative h-2 w-2 rounded-full bg-verdict" />
            </span>
            {profile.status}
          </p>

          <div
            className="anim-fade-up mt-9 flex flex-wrap items-center gap-3"
            style={{ animationDelay: "0.55s" }}
          >
            <Button href={profile.resumeHref}>Download résumé</Button>
            <Button href={`mailto:${profile.email}`} variant="outline">
              Email me
            </Button>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className={iconLink}
            >
              <LinkedInIcon />
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className={iconLink}
            >
              <GitHubIcon />
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <figure
            className="anim-fade-up mx-auto max-w-sm lg:ml-auto lg:max-w-none"
            style={{ animationDelay: "0.2s" }}
          >
            <div className="overflow-hidden rounded-lg border border-ink-700 bg-ink-900">
              <Image
                src="/jsnaur-portrait.png"
                alt="Portrait of Jesnar Tindogan"
                width={520}
                height={680}
                priority
                sizes="(max-width: 1024px) 384px, 420px"
                className="h-auto w-full object-cover"
              />
            </div>
            <figcaption className="mt-3 flex items-center justify-between font-mono text-[11px] text-paper-600">
              <span>{profile.location}</span>
              <span>Open to work</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
