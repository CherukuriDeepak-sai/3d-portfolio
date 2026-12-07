# Deepak Sai Cherukuri – portfolio

Personal portfolio built with React, TypeScript, Tailwind CSS and Framer Motion. The layout and motion follow sujitpradhan.com; all content comes from my CV.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-checks and builds to dist/
```

## Edit content

Everything you'd change lives in `src/content.ts`: projects, journey, certificates, toolkit groups and FAQs.

## Hero photos

`src/assets/hero-masked.webp` is shown by default; `src/assets/hero-face.webp` shows through a small liquid blob (about 60 px) that follows the cursor and leaves dripping drops behind (see `LiquidPortrait.tsx`). Nothing plays on its own: on touch screens, tap or drag a finger over the portrait to reveal the face. The two are aligned to the same 1086×1448 frame, so a replacement pair must line up the same way.

## Intro photo

The intro letters show `src/assets/portal-default.webp`, a brightened copy of the hero photo. To use another photo, add `src/assets/portal.jpg` (or .png/.webp); a bright, detailed, landscape photo reads best inside the letters.

## Journey photos

The photo strip under "My journey" is listed in `gallery` in `src/content.ts`. Each entry has a `photo` name; drop an image with that name into `src/assets/journey/` (for example `london.jpg` or `uel.webp`) and it replaces the placeholder card. Cards show only the photo, with no text; `alt` is the description screen readers read out. Portrait photos (4:5) around 600px wide work best. Add, remove or reorder entries in `gallery` to change the strip.

| `photo` name | Description (screen readers only) |
| --- | --- |
| `tirupati` | Starting my BCA at Sri Venkateswara University |
| `first-code` | Writing my first real programs |
| `maang` | Python developer internship |
| `london` | Moving to London for my MSc |
| `uel` | MSc Computer Science |
| `sainsburys` | Running the morning huddle |
| `course-rep` | Course representative |
| `recipe-genie` | Building Recipe Genie with my team |

## Sections

| Section | Component | Interaction |
| --- | --- | --- |
| Intro | `Intro.tsx` | Opening screen: the name in huge letters filled with a photo, which fades so the site shows through the letters, then zooms through the P into the site. Click, any key or "Skip intro" skips it; links to a section (e.g. `#projects`) skip it too |
| Floating nav | `Nav.tsx` | Highlights the section in view |
| Hero | `Hero.tsx`, `LiquidPortrait.tsx` | Rotating headline, liquid reveal from masked portrait to face |
| Things I've built | `Projects.tsx` | Cards open a details dialog (Esc closes) |
| My journey | `Journey.tsx` | Education and Work experience fans, newest first (cards lift on hover, tap or focus), then a sideways-scrolling strip of photo-only cards |
| Always learning | `Learning.tsx` | Certificate cards scatter in and can be dragged |
| Toolkit | `Toolkit.tsx` | Skill deck cycles with "Next group" |
| Start a conversation | `Conversation.tsx` | FAQ bubbles expand into replies |

Motion respects the reduced-motion setting.

Tablets are supported in both orientations. Hover styles only apply on devices that can hover, so taps on an iPad don't leave them stuck on. Every hover interaction also works with a tap, and the journey fan narrows to fit 1024px screens.

## Deploy

`vercel.json` is set up for Vercel: import the repository at vercel.com, or run `vercel --prod`.
