# Ruzzidan — Portfolio

Personal portfolio of Muhammad Ruzzidan, Full Stack Developer based in Malaysia.

**Stack:** Next.js (App Router) · TypeScript · Tailwind CSS · GSAP (ScrollTrigger) · shadcn/ui on Base UI · Vercel Analytics

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run typecheck
npm run lint
```

`/ui-playground` shows the shadcn/ui components while running `npm run dev` (it is hidden in production).

## How the animations work

Sections fade up into place with GSAP. An element opts in with data attributes, read by `useReveal()` in `src/lib/reveal.ts`:

| Attribute | Meaning |
|---|---|
| `data-reveal` | Fade up once when scrolled into view (`data-reveal="load"` plays on page load) |
| `data-y` | Start offset in px (default 25) |
| `data-duration` / `data-delay` | Seconds (default 0.7 / 0) |
| `data-amount` | How much of the element must be visible first, 0–1 |
| `data-bob` | Gentle endless up-and-down (the hero's scroll arrow) |

With "reduce motion" switched on, elements only fade. Hover effects are plain CSS (Tailwind `motion-safe:` classes).

## Structure

- `src/app/` — layout (metadata, fonts, analytics), home page, dev-only UI playground
- `src/components/` — page sections: Navbar, Hero, SelectedWork, About, Experience, Technologies, Contact
- `public/images/` — project showcase images
