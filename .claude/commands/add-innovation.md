---
description: Add a new AI project to the Goyam Lab section and publish it
argument-hint: <project name and a few lines about it>
---

Add a new Lab project to the website from this description: $ARGUMENTS

1. Read `CLAUDE.md` and `src/content.config.ts`, and look at `src/content/lab/gyan-daily.md` as the example.
2. Create `src/content/lab/<kebab-case-slug>.md` with complete frontmatter. Pick the status from the
   allowed values; if unclear, use "In development". Set `order` after the existing projects unless I say otherwise.
3. Write the body with the sections: The problem / What we built / Status / Why it matters for your company.
   Use only facts from my description. Do not invent numbers, clients or results; ask me if something essential is missing.
4. Run `npm run build` and fix any error.
5. Show me the new file, then commit with a clear message and push to `main` so it goes live.
