# Profile Site

Personal profile website built with **Astro + Tailwind CSS v4 + TypeScript**, with React islands only where interactivity is needed (currently just the dark-mode toggle).

## Getting started

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # type-check + static build to dist/
npm run preview
```

## Where to edit content (all placeholders are marked `PLACEHOLDER`)

| What | File |
| --- | --- |
| Name, role, about, email, socials | `src/data/profile.ts` |
| Work experience | `src/data/profile.ts` (`experience`) |
| Projects (Markdown, one file each) | `src/content/projects/*.md` |
| Project front-matter schema | `src/content.config.ts` |
| Site URL (for SEO) | `astro.config.mjs` → `site` |
| Favicon | `public/favicon.svg` |

Set `featured: true` in a project's front-matter to show it on the home page.

## Structure

```
src/
  components/   Header, Footer, Section, ProjectCard (.astro) + ThemeToggle (.tsx React island)
  content/      projects/*.md (content collection)
  data/         profile.ts
  layouts/      BaseLayout.astro (theme script runs before paint, no flash)
  pages/        index, projects/index, projects/[id], 404
  styles/       global.css (Tailwind v4, class-based dark mode)
```

## Deploy

Output is fully static (`dist/`).

- **Vercel**: import the repo, framework preset "Astro". No config needed.
- **Cloudflare Pages**: build command `npm run build`, output directory `dist`.
