"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/cn";
import { useIntroCovering } from "@/components/intro/phase";
import type { Topic } from "@/data/dialogue";

const MS_PER_CHARACTER = 22;
const noSubscribe = () => () => {};

// The link sits in the text to save a row; the after: layer keeps it 44px to tap.
const linkClass = cn(
  "relative whitespace-nowrap font-medium text-accent-300 underline underline-offset-4",
  "after:absolute after:-inset-x-2 after:-inset-y-[14px]",
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-400",
);

const shellClass =
  "w-fit max-w-[17rem] rounded-2xl border border-ink-700 bg-ink-900 px-3.5 py-2 text-[13px] leading-normal text-paper-200 sm:max-w-[19rem]";

function BubbleLink({ link, hidden }: { link: Topic["link"]; hidden: boolean }) {
  const className = cn(linkClass, "transition-opacity duration-200", hidden ? "invisible opacity-0" : "opacity-100");
  if (link.href.startsWith("/")) {
    return (
      <Link href={link.href} className={className}>
        {link.label}
      </Link>
    );
  }
  const external = link.href.startsWith("http");
  return (
    <a href={link.href} className={className} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      {link.label}
    </a>
  );
}

/** One line being typed. Remounted per line (via key) so it always starts empty. */
function Line({ text, link }: { text: string; link?: Topic["link"] }) {
  const prefersReduced = useReducedMotion();
  // The server can't know the preference, so the first render must match it.
  const hydrated = useSyncExternalStore(noSubscribe, () => true, () => false);
  const reduce = hydrated && Boolean(prefersReduced);
  const [count, setCount] = useState(0);
  const shown = reduce ? text.length : count;
  const typing = shown < text.length;

  // Under the intro cover nobody can see it type, so it waits.
  const covered = useIntroCovering();

  useEffect(() => {
    if (reduce || covered) return;
    const timer = window.setInterval(() => {
      setCount((c) => {
        if (c >= text.length) {
          window.clearInterval(timer);
          return c;
        }
        return c + 1;
      });
    }, MS_PER_CHARACTER);
    return () => window.clearInterval(timer);
  }, [text, reduce, covered]);

  return (
    <div className={cn(shellClass, "relative")}>
      <p>
        {/* The untyped rest stays in the layout, invisible, so words never jump lines. */}
        <span aria-hidden>
          {text.slice(0, shown)}
          <span className="invisible">{text.slice(shown)}</span>
        </span>
        {link && (
          <>
            {" "}
            <BubbleLink link={link} hidden={typing} />
          </>
        )}
      </p>
      {typing && (
        <button
          type="button"
          onClick={() => setCount(text.length)}
          aria-label="Show the whole message"
          className="absolute inset-0 rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-400"
        />
      )}
      {/* Tail points down at the face, which sits right of centre in the photo. */}
      <span
        aria-hidden
        className="absolute -bottom-[7px] right-[28%] h-3 w-3 rotate-45 border-b border-r border-ink-700 bg-ink-900"
      />
    </div>
  );
}

/**
 * The speech bubble above the portrait, only as big as what it is saying. The
 * space around it reserves the height of the longest line, so choosing a reply
 * never shifts the photo underneath.
 */
export function SpeechBubble({
  text,
  link,
  longest,
}: {
  text: string;
  link?: Topic["link"];
  longest: Pick<Topic, "answer" | "link">[];
}) {
  return (
    <div className="grid">
      {longest.map((t) => (
        <div key={t.answer} aria-hidden className={cn(shellClass, "invisible mx-auto [grid-area:1/1]")}>
          <p>
            {t.answer} <span className={linkClass}>{t.link.label}</span>
          </p>
        </div>
      ))}
      <div className="flex items-end justify-center [grid-area:1/1]">
        <Line key={text} text={text} link={link} />
      </div>
      {/* Screen readers get each line once, whole, not letter by letter. */}
      <p aria-live="polite" className="sr-only">
        {text}
      </p>
    </div>
  );
}
