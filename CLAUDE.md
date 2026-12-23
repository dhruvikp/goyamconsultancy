# Goyam Consultancy Service website

Static Astro site for https://goyamconsultancy.in, hosted on GitHub Pages.
Every push to `main` builds and publishes automatically (`.github/workflows/deploy.yml`).

## Positioning
AI consultancy first: AI adoption consulting, AI agent development (strong manufacturing focus),
development consulting, and training. Do not present Goyam as only a training company.

## Brand rules
- Logo: "Human + Agent" interlocking rings with a lime overlap. Component: `src/components/Logo.astro`.
  Brand files in `public/brand/`. Never recolor the lime overlap or add effects.
- Colors: only the tokens in `src/styles/global.css`. Lime `#C8FF3D` is a fill with dark text on it,
  never text on a light background (use `--accent-text` for that).
- Fonts: Inter Tight (headings, class `display`), Inter (body), JetBrains Mono (small labels).
- Both themes must work: check every change in light AND dark mode.
- Tone: plain, confident, specific. No hype, no invented numbers, clients or testimonials.

## Worklume (product pages at `/worklume/`)
- Worklume has its own brand: navy, teal, and amber for key money figures only. Its tokens are the
  `data-brand="worklume"` blocks in `src/styles/global.css`; pages use `src/layouts/Worklume.astro`.
- Audience: owners of Indian CA firms. Lead with money, not monitoring. Label example figures "Example".
- Only the free pilot is on offer: no sign-up, trial, buy or download buttons.
- Prices, pilot places, reply time, PDFs and similar facts live in `src/worklume.config.ts`. A value
  with [square brackets] is a placeholder: visible in `npm run dev`, dropped from the build. Never
  replace one without the owner confirming it.
- Security claims: only those on `/worklume/security/`. Never write "DPDP compliant" (until a lawyer
  review is confirmed) or claim DPDP certification, ISO 27001, SOC 2, bank- or military-grade
  security, penetration testing, uptime figures or per-firm encryption keys.

## Common tasks
- **Add a Lab project / AI innovation**: create `src/content/lab/<slug>.md` with the frontmatter
  defined in `src/content.config.ts` (title, tagline, summary, status, stack, order, date; optional
  featured, cta). Body sections: The problem / What we built / Status / Why it matters for your company.
  The homepage card and the page `/lab/<slug>/` are generated automatically.
- **Change contact details or the client list**: `src/site.config.ts`.
- **Change homepage text**: `src/pages/index.astro` (services, use cases and steps are arrays at the top).

## Before committing
Run `npm run build` and make sure it succeeds.
