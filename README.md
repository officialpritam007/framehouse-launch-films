# Framehouse — Cinematic Launch Films for Startups

A landing page for **Framehouse**, a small (fictional) studio that makes cinematic
product-launch films for startups: hero films, teasers, founder pieces and the
cutdowns every launch needs afterwards.

## Who it is for

- Startup founders and marketing leads planning a launch, waitlist opening or
  funding announcement.
- Teams comparing fixed-price film packages who need honest runtimes, delivery
  times and totals before sending a brief.

## Stack

- **Vite** + **TypeScript** (vanilla, no framework)
- Hand-written CSS with design tokens — no UI library, no stock imagery
- Content (work, packages, FAQs, deliverables) typed in `src/data.ts`

## Features

- **Dark cinematic art direction** — near-black background, warm amber accent,
  letterbox bars, film-frame borders, mono timecode details (live 24 fps ticker),
  huge tight uppercase typography.
- **CSS-animated showreel panel** — a gradient scene with drifting sun, parallax
  ridges, a driving car, road markings, light sweep and film grain. The
  play/pause button genuinely pauses every animation; `prefers-reduced-motion`
  stops it (and the marquee) automatically.
- **Deliverables marquee** — seamless loop that pauses on hover/focus.
- **Selected work as film-strip rows** — invented startup clients with runtime,
  delivered formats and what the film achieved.
- **Five-stage process timeline** — script → storyboard → shoot/render → grade →
  cutdowns, with day ranges.
- **Fixed-price packages in USD** with a "cutdown pack" switch (`role="switch"`)
  that updates every total and shows the price breakdown. Package CTAs pre-fill
  the brief form.
- **Booking/brief form** — name, company, launch date (past dates rejected),
  budget select, inline validation with `aria-invalid` + error messages, focus
  moved to the first problem, and a personalised success state. Demo only:
  nothing is sent anywhere.
- **FAQ accordion** — one open at a time, `aria-expanded`/`aria-controls`,
  fully keyboard operable.
- **Accessibility** — skip link, semantic landmarks, labelled controls,
  visible focus on dark, sufficient contrast, reduced-motion support.
- **Responsive** — mobile and desktop layouts; SEO/Open Graph/Twitter meta.

## Run it

```bash
npm install
npm run dev      # local development server
npm run build    # type-check (tsc --noEmit) + production build to dist/
npm run preview  # preview the production build
```

## Originality note

Framehouse, its clients (Northloop, Paperplane Health, Kiln & Co., Fieldnotes AI),
copy, pricing and design are an original concept created for this project. The
idea — a studio selling cinematic launch films — was inspired by the current
wave of motion/cinematic tooling, but no existing brand, code, design or copy
was copied. The footer states this on the page itself.
