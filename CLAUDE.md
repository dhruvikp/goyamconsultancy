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

## Common tasks
- **Add a Lab project / AI innovation**: create `src/content/lab/<slug>.md` with the frontmatter
  defined in `src/content.config.ts` (title, tagline, summary, status, stack, order, date; optional
  featured, cta). Body sections: The problem / What we built / Status / Why it matters for your company.
  The homepage card and the page `/lab/<slug>/` are generated automatically.
- **Change contact details or the client list**: `src/site.config.ts`.
- **Change homepage text**: `src/pages/index.astro` (services, use cases and steps are arrays at the top).

## Before committing
Run `npm run build` and make sure it succeeds.
