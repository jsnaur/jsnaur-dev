# Portfolio design direction and UI workflow

Read this whole file before any UI, UX, copy, polish, motion, or "make it look
better" task on this portfolio. It applies to every agent. If a request touches
how a section looks, reads, or moves, this file governs.

## What the site is for

This is Jesnar Tindogan's personal portfolio. Its job is to turn a visit into a
client, a collaborator, or a hire. Every section should earn that: show real proof
(shipped products, wins, teams led), make the next step obvious (contact, resume,
socials), and leave the visitor with a specific, human impression of who Jesnar is.

The visitor is a recruiter, a potential client, a founder, or an event organizer.
They skim. The first screen and the first proof section decide whether they stay.

## Owner's taste (non-negotiable)

- The owner **hates output that looks like AI slop**: generic card grids, cross-hue
  gradients, sparkle or robot icons, fake stats, emoji bullets or emoji badges, a
  glyph repeated per row, a floating card on a plain gradient, symmetrical
  "hero + 3 features", "AI-powered" buzzword copy, template footers.
- The owner **loves motion and small details**: transitions between states, shared
  element moves, springs, staggered reveals, hover and press feedback, number
  tickers, drawn-in lines, micro-interactions that reward an action. A static
  section is an unfinished section.
- Premium means specific and crafted: a considered signature detail per section,
  real hierarchy, tabular figures, a tight spacing rhythm, motion with a purpose.
- Never answer "make it better" by regenerating a section from scratch. Find what is
  generic in the current one and fix that.

## The site's own language (keep it consistent)

Direction changed on 2026-12-11 (owner's choice): a calm dark portfolio with a left
sidebar, modelled on the layout, type and palette of martquirante.dev. Take the
patterns, never that site's content, source, images, or lines (including its
"hello, I'm" line). The old case-dossier style (brass, `§` eyebrows, serif headings,
"Exhibit", fake filenames) is retired; remove it from sections as they are cleaned.

- **Shell**: `SiteShell` wraps every route. Desktop: fixed left rail, 248px expanded,
  60px collapsed (preference saved), active tab has a 2px blue bar that slides between
  tabs. Mobile: top bar (menu button, centered name, theme button) plus a slide-in
  drawer with 52px rows (Escape, backdrop, swipe left, and link clicks close).
- **Hero chat** (owner asked for it): a speech bubble above the Home portrait types
  one line and the visitor picks a reply. Keep the bubble small, hugging its text
  (owner's call, mostly for phones), so keep lines short. Our own look and lines, all in
  `src/data/dialogue.ts`; every answer must be a fact the owner has given. On phones
  the portrait and bubble come before the name.
- **Routes** (data in `pages` in `src/data/portfolio.ts`): `/` overview, `/about`,
  `/projects`, `/awards`, `/leadership`, `/events`, `/contact`. Home previews the
  other tabs with a "See all" link each. Inner pages open with `PageHeader`
  (`03 / Projects`, big title, one-line summary).
- **Background** (owner asked for it): `AirflowBackground`, one fixed canvas behind
  every page. Hairline streamlines in `paper-400` at 10% (9% on light) drift slowly,
  part around the pointer, take a short wake from the paper jet, and speed up on
  scroll; a tap pushes them on phones. No accent colour, glow, blur, or particles; a
  still frame under reduced motion. Keep it texture, never a feature.
- **Palette** (tokens in `src/app/globals.css`, never raw hex in components):
  `ink-*` surfaces (#000 base, #0d0d0d cards, #171717 raised, #262626 borders),
  `paper-*` text, `accent-*` blue (#2563eb fills, #60a5fa text on black) as the single
  accent, `verdict` green for live/available. `brass-*` and `navy-*` are legacy aliases
  (brass = accent, navy = neutral grey); replace them as sections are cleaned.
- **Type**: Inter (`font-display` and `font-sans`) for everything; headings at weight
  500 with negative tracking. Caveat (`font-hand`) only for a rare handwritten note
  (currently one: "launching soon" on Tagumpai, Home). System mono (`font-mono`) only
  for small metadata like dates and the clock.
- **Labels**: small uppercase sans, 12px, tracking 0.14em, `paper-600`. No `§`.
- **Structure**: sections use `SectionHeading` (eyebrow + title), wrap entrances in
  `Reveal`, open images through `Lightbox`, link with `Button`.
- **Content lives in `src/data/`**, not hard-coded in components.

Dial (antislop R-37): `ENERGY 2 / RHYTHM 2 / MOTION 2`.

## Copy rules

- First person, plain, specific. "I pitched Tingog to the judges", not "Leveraged
  cross-functional synergies".
- No em dashes in visible copy. No filler taglines. No invented facts, numbers, or
  claims: if a detail is not given by the owner, ask or leave it out.
- Human labels, not system labels. No enum names, file paths as decoration only where
  the dossier style already uses them (mono captions), never as the main message.
- Calls to action name the real action ("Email me", "See the live app"), and every one
  goes somewhere real.

## Layout rules

- Works and looks designed at 375, 768, and 1440, and in between. No horizontal
  overflow, 44px tap targets, layouts that reflow on purpose.
- Buttons are only as wide as their label needs, except a phone-width sticky action.
- Do not add buttons or links that do not serve a real action.

## Tools (in this order)

1. **Mobbin MCP** (`mcp__mobbin__search_screens`, `search_sections`, `search_flows`).
   Before designing a new section, pull 3 to 5 real references for that section type
   (awards, case studies, about, contact, social proof). Write a short borrowing note:
   which pattern from which reference, and what this site does differently.
2. **Skills** in `.claude/skills/` (read the SKILL.md of each that applies):
   - `antislop` (core filter, always) plus `antislop-ui`, `antislop-layoutmobile`,
     `antislop-human`, `antislop-copywriting`, and `antislop-code` when the task
     touches those.
   - `emil-design-eng` for polish, `animate` to build motion, `apple-design` for
     springs and gestures, `review-animations` to critique motion,
     `improve-animations` to audit it site-wide, `animation-vocabulary` to name effects.
   - `pick-ui-library` and `prototype` (2 to 3 variants) when direction is unclear.
   - `.claude/skills/scroll-craft-notes/` (reference notes, read its README first):
     `feel.md` when planning page order or restructuring (write a feeling curve,
     one line per section, and pick **one** peak section that gets the most room),
     `uniqueness.md` for the signature move and avoiding a template skeleton,
     `taste.md` for the typography, spacing, and colour floor.
3. **Motion**: `framer-motion` is installed; use it for JS animation. Do not add GSAP
   or anime.js. Honour `prefers-reduced-motion`. Animate `transform` and `opacity` first.

antislop usage mode is pre-answered: **DURING** (mode 1). Do not ask. Direction is
this file. Still run the Delivery Gate and output its PASS/FAIL report.

## The loop (never edit UI blind)

1. **Look at the current state.** Screenshot the section at 375 and 1440 in the
   built-in browser pane (the owner usually has `npm run dev` on
   `http://localhost:3000`; use it, do not start a second server in this folder).
   State plainly what is generic, weak, or broken.
2. **Reference.** Mobbin pull plus borrowing note.
3. **Plan** in a few lines: hierarchy, the one signature detail, the motion plan
   (what moves, why, which curve and duration), which components are reused.
4. **Build.**
5. **Look again** at the same widths. Trigger hover, press, open, and close states.
   Reveal animations only fire on real scroll, so scroll into view before judging.
6. **Critique against the bar** below. List concrete failures.
7. **Fix and re-look.** At most 3 rounds. If round 3 still fails, stop and report
   which items fail and why.
8. **Deliver** with the antislop Delivery Gate PASS/FAIL report and the references used.

## The bar (all must pass before "done")

- [ ] Passes the antislop Delivery Gate with evidence for every PASS.
- [ ] Uses the site's tokens, type, `SectionHeading`, `Reveal`, and data files.
- [ ] One signature detail a generic tool would not produce.
- [ ] Motion present and purposeful: entrance, state change, and interaction feedback,
      each with a stated purpose, a non-default easing curve, interruptible where users
      can interrupt, and a reduced-motion fallback. No fade-up + float + scale + bounce
      stacked on one element.
- [ ] Looks right at 375, 768, and 1440 (screenshots prove it).
- [ ] Copy has no em dashes, no fake metrics, no filler, no invented facts.
- [ ] Moves the visitor toward contact: proof is visible and the next step is clear.
- [ ] Screenshots stay out of git.

## Code standards for UI work

- Reuse first: search `src/components/ui` and `src/components/sections` before
  building something new. Extract on the second real use, not before.
- Strict TypeScript, no `any`. Small components. Comments explain why, not what.
- Small, focused diffs. No drive-by refactors.

## Reporting

Say what you looked at, what you changed, and what still fails. Never claim a section
"looks premium" without having viewed a screenshot of the final state.
