# Saket Kumar · Issue #207

A comic-book portfolio for Saket Kumar (aka Fitratt): full-stack, AI/ML and blockchain engineer.

**Stack:** Next.js 15 (App Router) · React 19 · Three.js via React Three Fiber + drei · plain CSS · Vercel Analytics.

## What's inside

| Section | What it does |
| --- | --- |
| Loader | Spinning 3D "SK" cube with engineer one-liners (first visit only). |
| Hero | Name, a.k.a. FITRATT sticker, resume download, GitHub / LinkedIn / LeetCode / email. |
| About (comic book) | A CSS-3D comic book whose pages turn as you scroll (swipe on phones): Who am I, Origin, Arsenal (skills), Missions log, Squad (clubs), Hall of Fame, Patent, back cover. All text is real HTML. |
| Projects (3D city) | A night city in WebGL. Scroll drives the camera past 12 billboards (swipe/arrows on phones). The dossier card shows details; click a billboard to play its story. |
| Story mode | Each project is a chapter told in 3-4 animated 3D panels (problem → why it hurts → the build → the result) with captions, speech bubbles and sound effects. Arrow keys, scroll, swipe, or "Skip to result". |
| Every chapter, in detail | Full case-file cards for all 12 projects with metrics, highlights, stack, README screenshots and GitHub links. Filterable. |
| Demo reel | A 3D retro TV playing trimmed clips from the project READMEs. |
| Contact | Copy-email button, links, and a message form. |
| `/achievements` | Comic "issues" for BIOFORGE, the patent, AWS Cloud Club, Zelosify, clubs and LeetCode, with a radar navigator. |
| `/recruiter` | Everything as fast plain text. |

Easter egg: type `fitratt` anywhere, or tap the SK logo 5 times.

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
