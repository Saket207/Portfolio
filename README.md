# My comic-book portfolio

A portfolio you scroll through like a comic, with a 3D night city where every billboard is one of my projects.

**Live: [madebysaket.xyz](https://madebysaket.xyz)**. In a hurry? [madebysaket.xyz/recruiter](https://madebysaket.xyz/recruiter) has everything as plain text.

## What's inside

- **Comic book:** the pages turn as you scroll, with my story, skills and achievements.
- **Project city:** the camera drives past 13 projects. Click a billboard to play its story.
- **Story mode:** each project is told in short animated 3D scenes with subtitles.
- **Demo reel:** a retro 3D TV that plays clips from the projects, with live links and full demo videos.
- **Internship assignments:** take-home tasks, kept apart from my own projects.
- **Easter egg:** type `fitratt` anywhere, or tap the SK logo five times.

## Built with

Next.js 15, React 19, TypeScript, Three.js with React Three Fiber, Lenis and plain CSS. Hosted on Vercel.

To stay fast, 3D scenes pause when they are off-screen, city objects are drawn as instances, and phones get lighter settings.

## Run it

```bash
git clone https://github.com/Saket207/Portfolio.git
cd Portfolio
npm install
npm run dev
```

Open http://localhost:3000.

## Change the content

| What | Where |
| --- | --- |
| Profile, skills, achievements | `data/profile.ts` |
| Projects, live links and stories | `data/projects.ts` |
| Internship assignments | `data/assignments.ts` |
| Story subtitles | `data/narration.ts` |
| Images | `public/img/` |

Optional settings: `NEXT_PUBLIC_SITE_URL` for link previews, and `NEXT_PUBLIC_FORMSPREE_ID` to get contact messages by email. Without a Formspree ID, the form opens the visitor's email app.
