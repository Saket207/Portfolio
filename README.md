# Saket Kumar · Issue #207

A comic-book portfolio for Saket Kumar (aka Fitratt): full-stack, AI/ML and blockchain engineer.

**Stack:** Next.js 15 (App Router) · React 19 · Three.js via React Three Fiber + drei · plain CSS · Vercel Analytics.

## What's inside

| Section | What it does |
| --- | --- |
| Intro | "SAKET" punches in, blurs away, and "FITRATT" flickers on in neon, then the panel wipes open (first visit per session, tap to skip). |
| Hero | Name, neon a.k.a. FITRATT sign, resume download, links. Behind the photo, an interactive 3D scene: shapes dodge the pointer/finger, a tap fires a shockwave, a comic word and a new speech bubble. |
| About (comic book) | A CSS-3D comic book whose pages turn as you scroll (swipe on phones): Who am I, Origin, Arsenal (skills), Missions log, Squad (clubs), Hall of Fame, Patent, back cover. All text is real HTML. |
| Projects (3D city) | A night city in WebGL. Scroll drives the camera past 12 billboards (swipe/arrows on phones). The dossier card shows details; click a billboard to play its story. |
| Story mode | Each project is a chapter told in 3-4 animated 3D panels (problem → why it hurts → the build → the result). It plays by itself: subtitles appear line by line, labels point at the 3D objects, then it rolls into the next chapter. Pause, skip, arrows, swipe also work. Narration lives in `data/narration.ts`. |
| Every chapter, in detail | Full case-file cards for all 12 projects with metrics, highlights, stack, README screenshots and GitHub links. Filterable. |
| Demo reel | A 3D retro TV playing trimmed clips from the project READMEs. |
| Contact | Copy-email button, links, and a message form. |
| `/achievements` | Comic "issues" for BIOFORGE, the patent, AWS Cloud Club, Zelosify, clubs and LeetCode, with a radar navigator. |
| `/recruiter` | Everything as fast plain text. |

Easter egg: type `fitratt` anywhere, or tap the SK logo 5 times.

## Performance notes

- Smooth wheel scrolling via Lenis (touch keeps native momentum).
- Every 3D canvas mounts early and pauses (`frameloop="never"`) when off-screen; the demo video pauses too.
- The city draws its buildings, outlines, road marks, lamps and cars as instanced meshes.
- The hero 3D loads after first paint, with lighter settings on phones and low-core devices.

## Run locally

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start
```

## Deploy on Vercel

1. vercel.com → Add New → Project → import this repo. Framework preset: Next.js (auto-detected). No settings needed.
2. Optional environment variables:
   - `NEXT_PUBLIC_SITE_URL` = your final URL (used for link previews), e.g. `https://saket-kumar.vercel.app`
   - `NEXT_PUBLIC_FORMSPREE_ID` = a Formspree form id to receive contact messages in your inbox. Without it, the form opens the visitor's email app with the message filled in.
3. Optional: Project → Analytics → Enable, to see visits.

## Editing content

- Profile, skills, experience, achievements: `data/profile.ts`
- Projects, stories and demo clips: `data/projects.ts`
- Images: `public/img/projects/` (README screenshots and illustrations), `public/img/covers/` (billboards). To replace an illustration with a real screenshot, drop the image in and point `image.src` to it, then set `real: true`.
- `scripts/make-art.mjs` regenerates the illustrated cards, chapter covers and icons (needs Playwright).

Illustrated cards are labelled "Illustration" so they are never mistaken for real screenshots.
