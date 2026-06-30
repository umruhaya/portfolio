# Umer Naeem — Portfolio

Personal portfolio site: [umernaeem.com](https://umernaeem.com)

Single-page site with a scroll-driven timeline of work, about section, offcuts marquee, and contact footer.

## Tech stack

| Layer | Tools |
| --- | --- |
| Framework | [Astro 7](https://astro.build) |
| UI | [React 19](https://react.dev) (islands via `@astrojs/react`) |
| Styling | [Tailwind CSS 4](https://tailwindcss.com), custom CSS variables in `global.css` |
| Motion | [Framer Motion](https://www.framer.com/motion/) |
| Fonts | Bricolage Grotesque, Inter, JetBrains Mono (`@fontsource-variable/*`) |
| Runtime | Node ≥ 22.12 · Bun lockfile present |

## Structure

```
src/
├── pages/index.astro      # Single route — assembles all sections
├── layouts/Layout.astro   # HTML shell, meta, font imports
├── components/
│   ├── Hero.tsx           # Intro
│   ├── Timeline.tsx       # Work / projects / education timeline
│   ├── About.tsx          # Bio
│   ├── Offcuts.astro      # Side projects marquee
│   └── ContactFooter.tsx  # Links & contact
├── data/timeline.ts       # Profile, timeline entries, offcuts (source of truth)
└── styles/global.css      # Design tokens & base styles

docs/                      # Resume (LaTeX) and project notes — not served by the site
public/                    # Static assets (favicon, etc.)
```

Content lives in `src/data/timeline.ts`. Components read from there; no CMS.

## Development

```bash
bun install   # or npm install
bun dev       # astro dev → http://localhost:4321
```

```bash
bun run build    # static output to dist/
bun run preview  # serve production build locally
```

## Deploy

Static site — build with `astro build` and deploy `dist/` to any static host (Vercel, Netlify, Cloudflare Pages, etc.). Site URL is set in `astro.config.mjs`.
