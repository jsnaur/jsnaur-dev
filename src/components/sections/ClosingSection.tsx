"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { profile, taracse } from "@/data/portfolio";
import { getsmo } from "@/data/getsmo";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import {
  LinkedInIcon,
  GitHubIcon,
  InstagramIcon,
  FacebookIcon,
  TikTokIcon,
} from "@/components/ui/SocialIcons";

const EYEBROW = "text-[12px] font-medium uppercase tracking-[0.14em] text-paper-600";

type Channel = {
  label: string;
  handle: string;
  href: string;
  Icon: (props: { className?: string }) => React.JSX.Element;
};

const elsewhere: Channel[] = [
  { label: "LinkedIn", handle: "/in/jesnartindogan", href: profile.linkedin, Icon: LinkedInIcon },
  { label: "GitHub", handle: "@jsnaur", href: profile.github, Icon: GitHubIcon },
  { label: "Instagram", handle: `@${profile.instagramHandle}`, href: profile.instagram, Icon: InstagramIcon },
];

/* Where Jesnar posts content documenting and promoting what he builds. */
const buildChannels: Channel[] = [
  { label: "TikTok", handle: `@${profile.tiktokHandle}`, href: profile.tiktok, Icon: TikTokIcon },
  { label: "Facebook", handle: `@${profile.facebookHandle}`, href: profile.facebook, Icon: FacebookIcon },
  { label: "TaraCSE on Facebook", handle: `@${taracse.facebookHandle}`, href: taracse.facebook, Icon: FacebookIcon },
  { label: "Getsmo on Facebook", handle: `@${getsmo.facebookHandle}`, href: getsmo.facebook, Icon: FacebookIcon },
];

function CopyEmail() {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
    } catch {
      return; // Clipboard blocked: the mailto link beside this still works.
    }
    setCopied(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 1800);
  };

  return (
    <button
      type="button"
      onClick={copy}
      className="relative inline-flex h-11 min-w-[8.5rem] items-center justify-center overflow-hidden rounded-md border border-ink-700 px-5 text-[12px] font-medium uppercase tracking-[0.12em] text-paper-50 transition-[border-color,background-color,transform] duration-150 ease-out hover:border-ink-600 hover:bg-ink-800 active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-400"
    >
      {/* Label swaps by sliding up, so the confirmation reads as a result of the press. */}
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={copied ? "copied" : "copy"}
          initial={{ y: 14, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -14, opacity: 0 }}
          transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className={copied ? "text-verdict" : undefined}
        >
          {copied ? "Copied" : "Copy email"}
        </motion.span>
      </AnimatePresence>
      <span className="sr-only" aria-live="polite">
        {copied ? "Email address copied" : ""}
      </span>
    </button>
  );
}

function ChannelList({ title, note, channels }: { title: string; note?: string; channels: Channel[] }) {
  return (
    <div>
      <p className={EYEBROW}>{title}</p>
      {note && <p className="mt-3 max-w-md leading-relaxed text-paper-400">{note}</p>}
      <ul className="mt-5 divide-y divide-ink-700 border-y border-ink-700">
        {channels.map(({ label, handle, href, Icon }) => (
          <li key={label}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="group -mx-3 flex min-h-14 items-center gap-4 rounded-md px-3 transition-colors hover:bg-ink-900 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent-400"
            >
              <Icon className="h-[18px] w-[18px] shrink-0 text-paper-400 transition-colors group-hover:text-paper-50" />
              <span className="text-[15px] font-medium text-paper-50">{label}</span>
              <span className="ml-auto truncate text-sm text-paper-600 transition-colors group-hover:text-paper-400">
                {handle}
              </span>
              <span
                aria-hidden
                className="text-paper-600 transition-[transform,color] duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-paper-50"
              >
                ↗
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ClosingSection() {
  return (
    <section id="closing" className="relative px-6 py-16 sm:px-10 sm:py-20 lg:px-14">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <p className="flex items-start gap-2.5 text-sm text-paper-400">
            <span className="relative mt-1.5 flex h-2 w-2 shrink-0" aria-hidden>
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-verdict opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-verdict" />
            </span>
            {profile.status}
          </p>
          <p className={`${EYEBROW} mt-10`}>Email</p>
          <a
            href={`mailto:${profile.email}`}
            className="mt-2 inline-block break-words py-1.5 font-display text-[1.45rem] text-paper-50 underline decoration-ink-600 decoration-1 underline-offset-[6px] sm:underline-offset-[10px] transition-colors hover:decoration-paper-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-400 sm:text-5xl lg:text-6xl"
          >
            {profile.email}
          </a>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={`mailto:${profile.email}`}>Write to me</Button>
            <CopyEmail />
            <Button href={profile.resumeHref} variant="outline">
              Résumé (PDF)
            </Button>
          </div>
        </Reveal>

        <div className="mt-20 grid grid-cols-1 gap-14 lg:grid-cols-2 lg:gap-16">
          <Reveal delay={0.06}>
            <ChannelList title="Elsewhere" channels={elsewhere} />
          </Reveal>
          <Reveal delay={0.12}>
            <ChannelList
              title="Follow the build"
              note="I make content documenting and promoting TaraCSE, Getsmo, and whatever I launch next."
              channels={buildChannels}
            />
          </Reveal>
        </div>

        <Reveal delay={0.1} className="mt-24">
          <figure className="border-t border-ink-700 pt-12">
            <blockquote className="max-w-3xl font-display text-2xl leading-snug text-paper-50 sm:text-3xl">
              &ldquo;Currently debugging software. Ultimately preparing to debug the justice system.&rdquo;
            </blockquote>
            <figcaption className="mt-4 text-sm text-paper-600">
              {profile.name}, {profile.location}
            </figcaption>
          </figure>
        </Reveal>

        <div className="mt-20 flex flex-wrap items-center gap-x-2 border-t border-ink-700 pt-6 text-[12px] text-paper-600">
          <span>Built with Next.js 16.</span>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="-my-3 inline-flex min-h-11 items-center underline decoration-ink-600 underline-offset-4 transition-colors hover:text-paper-50"
          >
            View source on GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
