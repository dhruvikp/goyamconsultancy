# goyamconsultancy.in

Website for Goyam Consultancy Service. Built with [Astro](https://astro.build), hosted free on GitHub Pages,
with light and dark mode (follows the visitor's device, with a toggle in the header).

## Run it on your laptop

```bash
npm install
npm run dev        # open http://localhost:4321
```

## Go live (one-time setup, about 30 minutes plus DNS wait)

### 1. Put the code on GitHub
1. Create a GitHub account (or an organization such as `goyam-consultancy`).
2. Create a **public** repository, for example `website`. (Free GitHub Pages needs a public repo.)
3. In this folder:
   ```bash
   git init && git add . && git commit -m "Goyam website"
   git branch -M main
   git remote add origin https://github.com/<your-account>/website.git
   git push -u origin main
   ```

### 2. Turn on GitHub Pages
Repository → **Settings → Pages** → under *Build and deployment*, set **Source: GitHub Actions**.
The workflow in `.github/workflows/deploy.yml` runs on every push. Check the **Actions** tab: the first run
should go green in about a minute.

### 3. Verify your domain (recommended, protects against takeover)
Your GitHub profile (or organization) → **Settings → Pages → Add a domain** → enter `goyamconsultancy.in`.
GitHub shows a TXT record. Add it at your domain registrar, then click **Verify**.

### 4. Point the domain to GitHub (at your domain registrar's DNS settings)
Delete any existing A / AAAA records for `@` (parking pages), then add:

| Type  | Host / Name | Value                     |
|-------|-------------|---------------------------|
| A     | @           | 185.199.108.153           |
| A     | @           | 185.199.109.153           |
| A     | @           | 185.199.110.153           |
| A     | @           | 185.199.111.153           |
| AAAA  | @           | 2606:50c0:8000::153       |
| AAAA  | @           | 2606:50c0:8001::153       |
| AAAA  | @           | 2606:50c0:8002::153       |
| AAAA  | @           | 2606:50c0:8003::153       |
| CNAME | www         | `<your-account>.github.io` |

### 5. Connect the domain in the repository
Repository → **Settings → Pages → Custom domain** → `goyamconsultancy.in` → Save.
(`public/CNAME` already contains it, so it stays set after every deploy.)
When the DNS check passes, tick **Enforce HTTPS**. DNS changes can take from minutes up to 24 hours.

## Update the site

- **With Claude Code** (in this folder): `claude`, then
  `/add-innovation Name: what it does, who it's for, status, stack`
  Claude writes the page, builds, commits and pushes. It is live a minute later.
- **By hand**: add a Markdown file in `src/content/lab/`, edit contact details in `src/site.config.ts`,
  or edit homepage text in `src/pages/index.astro`. Commit and push.
- **From your phone**: edit a file directly on github.com (pencil icon) and commit. It deploys automatically.

## Contact form
The form opens the visitor's email app with the message filled in, so it needs no server.
To receive submissions without email apps, create a free form endpoint (for example Formspree) and change
the form in `src/pages/index.astro` to post to it.
