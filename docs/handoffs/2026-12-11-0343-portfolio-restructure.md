# Handoff: Restructure, clean up and improve the whole portfolio
Date: 2026-12-11 03:43 · Branch: `main` · Last commit: `4abbad3 feat: animation` · All work below is **uncommitted**.

## Goal
The user (Jesnar Tindogan, CIT-U Computer Engineering student, co-founder of Getsmo) wants the portfolio to "convert visits to a client or connection". The content phase is done. The user said earlier: "we will clean up and organize later. Let's do add important stuff first." Next session is that cleanup: **restructure, clean, and improve the whole portfolio.**

## Current state
Done this session (all uncommitted, tsc + eslint passing after each change):
- **Recognition section (§02)**: IBPAP "Can You HackIT? 2026" 2nd place (Tingog, Team L1GHTBYTE, he pitched) and Alliance Software Summer Bridge 2026 (Outstanding Project Manager, CraveIt project panel with scrollable landing design). Includes photos, certificates, lightbox.
- **Getsmo section (§03)**: full hero-card screenshot of getsmo.tech (2x), links to https://getsmo.tech, description, subjects, stack.
- **Tagumpai section (§04)**: class project (Software Development 3, CPEPE463, 2026), he was Project Manager. Screenshot of https://tagumpai.vercel.app, team photo, exams, stack.
- **Socials**: "Follow the build" block in Closing with TikTok (@jesnarrr) and Facebook page (@jesnartindogan). Facebook removed from the contact grid to avoid duplication.
- **Fonts**: switched to Source Serif 4 + Source Sans 3 + IBM Plex Mono ("Option A", user's choice).
- **Tooling**: DESIGN.md written; anti-slop + Emil Kowalski skills installed in `.claude/skills/` (gitignored); scroll-craft notes copied.

Not started: the restructure/cleanup itself.

## Files touched (all uncommitted)
- `src/data/awards.ts` (new): award data, types incl. `AwardProject.design`.
- `src/components/sections/RecognitionSection.tsx` (new): AwardBlock, ProjectPanel, PhotoTile; photo row = landscapes + portraits, certificates in their own row.
- `src/data/getsmo.ts`, `src/components/sections/GetsmoSection.tsx` (new).
- `src/data/tagumpai.ts`, `src/components/sections/TagumpaiSection.tsx` (new).
- `src/components/sections/ClosingSection.tsx`: ContentChannels ("Follow the build"), contact grid now 4 items; heading num 10.
- `src/components/ui/SocialIcons.tsx`: added `TikTokIcon`.
- `src/data/portfolio.ts`: `profile.tiktok/tiktokHandle`, new Facebook URL, `sections` list (01 statement … 10 closing, incl. recognition, getsmo, tagumpai).
- `src/app/page.tsx`: order = Hero, Recognition, Getsmo, Tagumpai, TaraCSE, Diptych, Archive, Methodology, Events, Closing.
- `src/components/layout/TopNav.tsx`: 7 links (Awards, Getsmo, TaraCSE, Projects, Teams, Process, Events). Tagumpai deliberately NOT in nav (crowding).
- Section heading nums renumbered in TaraCSE 05, Diptych 06, Archive 07, Methodology 08, Events 09, Closing 10.
- `src/app/layout.tsx`, `src/app/globals.css`: font swap and `@theme` font tokens.
- `src/components/sections/StatementHero.tsx`: removed italic from one span.
- Assets: `public/awards/ibpap-hackit-2026/*`, `public/awards/alliance-bridge-2026/*` (incl. `craveit/landing.webp` 1600x5425), `public/projects/getsmo/hero.webp`, `public/projects/tagumpai/{hero,team-2}.webp`.
- `DESIGN.md`, `skills-lock.json` (new, repo root, not ignored). `CLAUDE.md` edited (gitignored).

## Decisions made
- Never invent facts about the owner (CLAUDE.md + DESIGN.md). Ask if a detail was not given.
- Podium photo at Alliance = him **sharing his internship experience at the awarding** as CIT-U's intern representative, NOT presenting CraveIt.
- User removed the Getsmo "myPart" sentence (three-person team / only engineer). Don't reintroduce it.
- Screenshots of live sites: full hero card incl. nav, 2x scale, dark scheme, promo bar + cookie banner hidden (Playwright script in session scratchpad; Playwright loaded from `C:/getsmo-portal` node_modules via `createRequire`).
- Copy rules: no em dashes, no fake metrics, no emoji in UI copy.

## Verified vs assumed
- Verified: tsc --noEmit and eslint pass (last run after IBPAP team photo). Desktop 1440 screenshots of Recognition (IBPAP block), Getsmo, Tagumpai, Closing on localhost:3000; scrollWidth 1430 (no horizontal overflow). TikTok/Facebook hrefs read from DOM.
- Unchecked: mobile 375 for Getsmo, Tagumpai, Closing socials, and the reworked award photo row; Alliance block after the photo-row change.
- Unconfirmed facts (shown or omitted, pending user): CraveIt database (docs say Supabase Postgres, csproj has SQL Server EF; DB omitted from stack); team name Group I (certificate) vs Branch-0 (repo/footer); "Outstanding Project Manager" is user's wording, certificate says "outstanding performance"; Tagumpai team name "HARDwe're" on slide (omitted).

## Open questions
- Should the CraveIt DB, Tagumpai team name, or teammate/instructor names be shown?
- Commit strategy: user has not asked to commit. Whether DESIGN.md and skills-lock.json should be committed or gitignored.

## Next steps
1. Read `DESIGN.md` and `.claude/skills/antislop/SKILL.md` + `antislop-ui` / `antislop-copywriting` / `antislop-layoutmobile`; follow the DESIGN.md loop (screenshot 375 + 1440, Mobbin refs, build, re-screenshot, max 3 rounds, antislop Delivery Gate report).
2. Screenshot the whole page as-is at 375 and 1440 to baseline; fix any mobile breakage in the new sections first.
3. Propose an information architecture to the user before big moves (what leads after the hero, whether Getsmo/Tagumpai/TaraCSE/Diptych/Archive/Teams merge into one "Work" area, nav labels vs side-rail labels, which sections to cut). Get approval.
4. Cleanup items found in an earlier evaluation: ~50 mono uppercase labels, ~28 wide-tracking spots, ~55 texts at 10px or smaller; `§` eyebrows, fake filenames (`file: "hero.tsx"` in `sections`), `$` prefixes; the "5+/4/AI" stats row; the tech ticker; three-column Methodology; contact cards; em dashes in copy (e.g. `managedTeams.description`, closing "let's talk — pick any channel").
5. Stale footer in ClosingSection: "case closed. § 06 of 06" no longer matches 10 sections.
6. TopNav numbering (01–07) does not match section heading numbers (02–10); reconcile during restructure.
7. Before any commit: ask the user; run GitNexus `detect_changes`.

## Gotchas
- **Do not stop/restart the user's dev server** on port 3000; use it at http://localhost:3000. If CSS looks stale after font/token changes, ask the user to restart it.
- GitNexus MCP does not list this repo (index `jsnaur-dev-portfolio` exists after `npx gitnexus analyze`, but MCP shows only other repos). CLAUDE.md requires impact before edits; fall back to grep-based usage checks and tell the user. User may need to restart the GitNexus MCP server.
- `Reveal` uses IntersectionObserver with `opacity-0`; for screenshots, force-reveal via JS (remove `opacity-0`, set transform none) and wait for lazy images.
- Next 16 `next/image`: no `quality` prop unless `images.qualities` is set in next.config.
- Global user preference: caveman "full" replies by default, normal mode for design/review/planning. Restructure planning should be in normal mode.
- `docs/handoffs/` is NOT gitignored in this repo (checked with `git check-ignore`), despite the handoff skill assuming so.
- Don't commit without asking.
