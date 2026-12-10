import { profile } from "@/data/portfolio";
import { FacebookIcon, GitHubIcon, LinkedInIcon, TikTokIcon } from "@/components/ui/SocialIcons";

const tiles = [
  { label: "GitHub", tip: "GitHub", href: profile.github, Icon: GitHubIcon },
  { label: "TikTok: product updates", tip: "Product updates on TikTok", href: profile.tiktok, Icon: TikTokIcon },
  { label: "Facebook: product updates", tip: "Product updates on Facebook", href: profile.facebook, Icon: FacebookIcon },
] as const;

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-400";

/**
 * LinkedIn as the one named link, the rest folded into a small deck beside it.
 * With a mouse, the deck fans out into separate tiles when the group is hovered
 * or focused (CSS in globals.css under .social-stack). Touch screens get the
 * flat row from the start, since there is no hover to reveal it.
 */
export function SocialStack() {
  return (
    <div role="group" aria-label="Social profiles" className="social-stack flex items-center gap-3">
      <a
        href={profile.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        className={`group relative inline-flex h-11 items-center gap-2 overflow-hidden rounded-full bg-accent-500 pl-3.5 pr-4.5 text-white shadow-[0_8px_20px_-10px_rgba(37,99,235,0.9)] transition-[transform,background-color] duration-150 ease-out hover:bg-accent-400 active:scale-[0.97] ${focusRing}`}
      >
        {/* One pass of light across the pill on hover, so the primary social reads as live. */}
        <span
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 w-1/2 -translate-x-full -skew-x-12 bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[260%] motion-reduce:hidden"
        />
        <LinkedInIcon className="relative" />
        <span className="relative text-[12px] font-medium uppercase tracking-[0.12em]">LinkedIn</span>
      </a>

      <div className="social-deck flex items-center gap-1.5">
        {tiles.map(({ label, tip, href, Icon }, i) => (
          <a
            key={href}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            style={{ "--i": i } as React.CSSProperties}
            className={`deck-tile group/tile relative flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-ink-700 bg-ink-900 text-paper-200 hover:border-ink-600 hover:text-paper-50 ${focusRing}`}
          >
            <Icon />
            <span
              aria-hidden
              // No hover, no tooltip: on narrow phones the hidden label pushed the page sideways.
              className="pointer-events-none absolute [@media(hover:none)]:hidden bottom-full left-1/2 mb-2 -translate-x-1/2 translate-y-1 whitespace-nowrap rounded border border-ink-700 bg-ink-900 px-2 py-1 text-[11px] text-paper-200 opacity-0 transition-[opacity,transform] duration-150 ease-out group-hover/tile:translate-y-0 group-hover/tile:opacity-100 group-focus-visible/tile:translate-y-0 group-focus-visible/tile:opacity-100"
            >
              {tip}
            </span>
          </a>
        ))}
      </div>
    </div>
  );
}
