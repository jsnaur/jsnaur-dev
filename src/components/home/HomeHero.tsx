import { profile } from "@/data/portfolio";
import { Button } from "@/components/ui/Button";
import { SocialStack } from "@/components/ui/SocialStack";
import { PortraitChat } from "@/components/home/PortraitChat";

const nameLines = ["Jesnar", "Tindogan"];

export function HomeHero() {
  return (
    <section
      id="intro"
      className="border-b border-ink-700 px-6 pb-16 pt-5 sm:px-10 sm:pt-10 lg:px-14 lg:pb-20 lg:pt-14"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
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
              // Padding makes room for descenders (the g) inside the mask; the
              // matching negative margin keeps the tight line spacing.
              <span key={line} className="-mb-[0.14em] block overflow-hidden pb-[0.2em]">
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
            I&apos;m a 4th-year Computer Engineering student building backend
            foundations and AI-integrated products today, in preparation for law
            school tomorrow. The same rigor that ships software ships arguments.
          </p>

          <p
            className="anim-fade-up mt-6 flex items-start gap-2.5 text-sm text-paper-400"
            style={{ animationDelay: "0.48s" }}
          >
            <span className="relative mt-1.5 flex h-2 w-2 shrink-0">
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
            <SocialStack />
          </div>
        </div>

        {/* On phones the face and its bubble come first; the name follows. */}
        <div
          className="anim-fade-up order-first mx-auto w-full max-w-md lg:order-none lg:col-span-5 lg:mr-0"
          style={{ animationDelay: "0.2s" }}
        >
          <PortraitChat
            alt="Portrait of Jesnar Tindogan"
            caption={
              <figcaption className="mt-3 hidden items-center justify-between font-mono text-[11px] text-paper-600 lg:flex">
                <span>{profile.location}</span>
                <span>Open to work</span>
              </figcaption>
            }
          />
        </div>
      </div>
    </section>
  );
}
