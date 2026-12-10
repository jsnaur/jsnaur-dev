# Handoff: Hero portrait that looks at the paper jet cursor
Date: 2026-12-11 05:38 / branch: main / last commit: b3ca7e7 "feat: add light/dark theme, paper jet cursor, and social stack"

## Goal
The user wants the Home hero portrait to follow the paper jet cursor with its eyes and head, "just like" martquirante.dev. The user generates the image frames with an image AI (they mentioned both ChatGPT and Claude) from their existing hero photo, then this session builds the component.

Their current hero photo is not facing straight (head tilted and leaning), so the first job is a straight, forward-facing center frame. The 8 direction frames are then made from that new center frame, not from the tilted original.

## Current state
- Committed and clean (b3ca7e7): Light / Dark / System theme switch, the paper jet cursor, the hero social stack, the TaraCSE and Getsmo Facebook links, and copy updates (4th-year; status "Open to partnerships, SWE and AI engineering roles, and other work that fits").
- Not started: the gaze portrait. No frames exist yet. The user is about to generate them.

## How the reference does it (observed in the in-app browser, martquirante.dev)
- 9 WebP frames, all 683x1024, at `/images/portrait/gaze/`: `center`, `up`, `up-right`, `right`, `down-right`, `down`, `down-left`, `left`, `up-left`.
- All 9 `<img>` are stacked absolutely in one `aspect-[683/1024]` box (`object-cover object-bottom`). Only the active one has `opacity-100`; the rest are `opacity-0`. It is an instant swap, no tween.
- The frame is picked from the direction between the portrait and the cursor (8 sectors plus center).
- Build our own code for this. Do not copy their source or images.

## Image generation instructions (give these to the user verbatim if asked)
Source photo: `public/jsnaur-portrait.png`, 729x911 PNG (about 4:5). It is used in `src/components/home/HomeHero.tsx:83` and `src/components/about/AboutStory.tsx:17`.

Rules for every frame:
- Output 729x911 (or one consistent size at the same 4:5 aspect). Every frame must have identical framing, crop and head position, or the swap will jump.
- Same person, face, glasses, hair, dark polo shirt, lighting and night city background. Only the gaze and a small head turn change.
- "Left" and "right" mean the viewer's left and right (screen edges), not the subject's.
- Generate frames 2 to 9 from the new center frame each time, in the same chat, never from a previous direction output. This keeps the face from drifting.

Step 1, center frame (do this first, then approve it before continuing):
```text
Using this exact photo of me, create a corrected portrait where I face the camera straight on.
My head is upright and level (no tilt, no lean), shoulders square to the camera, eyes looking
directly into the lens, neutral relaxed expression. Keep everything else identical: same face,
glasses, hair, dark polo shirt, lighting and night city background. Center my head horizontally,
with the same amount of space above my head and the same chest-up crop as the original.
Photorealistic, no stylization. Output 729x911.
```

Step 2, the 8 direction frames (attach the approved center frame, swap the bracketed parts):
```text
Using this exact photo, create a version where I am looking toward the [UPPER LEFT] of the frame
(viewer's left). Move my eyes clearly in that direction and turn my head slightly, about 10 to 15
degrees, [up and to the viewer's left]. Do not tilt or lean my head. Keep everything else identical:
same face, glasses, hair, shirt, lighting, background, same crop, same position and size of my head
and shoulders. Photorealistic. Output 729x911.
```
Direction values to swap in:
| File | [direction] | [head turn] |
|---|---|---|
| up.webp | TOP | up |
| up-right.webp | UPPER RIGHT | up and to the viewer's right |
| right.webp | RIGHT | to the viewer's right |
| down-right.webp | LOWER RIGHT | down and to the viewer's right |
| down.webp | BOTTOM | down |
| down-left.webp | LOWER LEFT | down and to the viewer's left |
| left.webp | LEFT | to the viewer's left |
| up-left.webp | UPPER LEFT | up and to the viewer's left |

Check before handing over: flip quickly between frames. Glasses, collar, hair and background lights should not move. Redo any frame that shifts.

Delivery: the user saves all 9 as `public/portrait/gaze/<name>.webp` (PNG is fine too; convert to WebP during the build).

## Decisions made
- Build our own gaze component; take the pattern, not the reference's code or images (same rule as the jet cursor).
- Planned behaviour (not built yet): a short crossfade between frames instead of the reference's hard swap (owner loves transitions); center frame for touch devices, keyboard users and `prefers-reduced-motion`; preload all frames; track the jet's position (pointer) only while the hero is on screen.
- Earlier rules still apply: never invent facts; every PM project credits "Project Manager & Full-Stack Developer"; chat replies in caveman "full", docs and commits in normal prose; commit only when asked, as one commit.

## Verified vs assumed
- Verified: 9 frames, names, 683x1024, opacity swap. Read from martquirante.dev DOM via the in-app browser this session.
- Verified: `public/jsnaur-portrait.png` is 729x911 (read from the PNG header). Used at `HomeHero.tsx:83` and `AboutStory.tsx:17`.
- Verified: git tree clean at b3ca7e7 (`git status` empty before writing this file).
- Assumed / unchecked: how the reference maps cursor angle to a frame (dead zone size, sector boundaries). Not read from its source; design our own.
- Assumed / unchecked: whether the About page should also switch to the new straight center frame. Ask the user.
- Assumed / unchecked: `next build` has still never been run on this redesign.

## Open questions
- Should the new straight-facing center frame replace the portrait on About too, or only the Home hero?
- Does the user want the gaze to follow only the jet cursor, or also the normal pointer when the jet is turned off? (Suggest: follow the pointer either way.)

## Next steps
1. Wait for the user to put the 9 frames in `public/portrait/gaze/`. If they ask for prompts, give the ones above.
2. Read DESIGN.md and follow its loop (screenshot, Mobbin refs, build, re-screenshot, at most 3 rounds, Delivery Gate).
3. Check the frames line up (same size, head position). Convert to WebP if needed.
4. Build `src/components/home/GazePortrait.tsx`: stacked frames, angle to 8 sectors plus a center dead zone, short crossfade, reduced-motion and touch fallback to center. Replace the `<Image>` in `HomeHero.tsx`.
5. Verify in Playwright at 375, 768 and 1440, both themes. Ask before committing.

## Gotchas
- Do not stop or restart the user's dev server on port 3000. Turbopack sometimes serves a stale `globals.css` after an edit made at the same moment as a new file; a real content change (not `touch`) makes it rebuild.
- Playwright: run from the scratchpad with `createRequire('C:/getsmo-portal/package.json')`. In Git Bash prefix with `MSYS_NO_PATHCONV=1` when passing routes like `/projects`.
- GitNexus does not index this repo; `detect_changes` fails. Fall back to grep and say so before committing.
- `docs/handoffs/` is not gitignored in this repo. This file is uncommitted.
- The jet cursor hides over text fields and is off on touch and reduced motion (`src/components/layout/PaperJetCursor.tsx`); the gaze should follow `pointermove` directly, not the jet's internal state.
