## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)

## Project overview

Personal portfolio of Wu Zhoupeng, a static Astro site deployed on Cloudflare (a Worker serving the static build, configured in `wrangler.jsonc` and built by Workers Builds). Site language: English only.

### Layout

- `src/layouts/Base.astro`: shared `<head>`, header and footer. Every page wraps its content in it.
- `src/pages/`: one file per route; `projects/[slug].astro` renders the content collection.
- `src/content/projects/*.md`: one Markdown file per project, validated by `src/content.config.ts`. See the README for the frontmatter fields.
- `src/content/education/*.md`: repositories used to learn a language or tool (work in progress by nature), rendered at `/education`.
- `src/data/skills.ts`: skill groups for `/skills`; each skill is linked automatically to the projects and education entries whose `technologies` contain its name.
- `src/components/`: `Header` (sticky pill with menu), `Logo`, `ThemeToggle`, `Footer`, `ProjectRow` (the alternating rows on `/projects`), `ProjectCard` (cards on Home), `EducationCard` (rows on `/education`) and `EntryDetail` (shared detail layout).
- `src/consts.ts`: site title, nav links, copyright years, and the personal details (location, socials) read from `.env`. A new page needs a file in `src/pages/` plus an entry in `NAV_LINKS` if it belongs in the menu.
- `src/styles/global.css`: Tailwind v4 entry point with the design tokens.
- `src/assets/`: images and the self-hosted Sour Gummy font files (via `fontProviders.local()` in `astro.config.mjs`).
- `CLAUDE.md` is the source file for these instructions; `AGENTS.md` is a symlink to it.

### Conventions

- For any UI work, follow the design system in `.claude/skills/design/SKILL.md`.
- Style with Tailwind utility classes; no scoped `<style>` blocks unless a utility cannot express it.
- Use the semantic color tokens (`bg-bg`, `bg-surface`, `text-ink`, `text-muted`, `text-h1`...). They switch between light and dark automatically, so avoid `dark:` variants and raw hex values. The theme is the `data-theme` attribute on `<html>`, set before first paint by an inline script in `Base.astro` and flipped by `ThemeToggle`; see the design skill before touching it.
- The brand palette tokens (`verdetto`, `fucsia`, `giallogno`, `violaccio`, `rosso`, `blu`...) are fixed and come from the original site.
- Reusable styles shared by several pages (`.btn`, `.container-site`) live in the `components` layer of `global.css`.
- Keep pages accessible: one `h1` per page, alt text on images, keyboard-reachable navigation.
- Project images go in `src/assets/projects/` and are referenced from frontmatter with a relative path so Astro optimizes them.
- Personal details (location, social links) come from environment variables, not from the code: declare them in `env.schema` in `astro.config.mjs`, import them from `astro:env/client`, and document them in `.env.example` and the README. They must stay optional so the build works without `.env`. Never commit `.env`.
- Images on screen at first paint load eagerly and the rest lazily (Astro's guidance). `ProjectCard` and `ProjectRow` take an `eager` prop: Home passes it for its three featured cards (one row on desktop) and Projects for the first `EAGER_PROJECT_ROWS` rows (`src/consts.ts`). Astro's dev toolbar audit (`perf-use-loading-eager` and `perf-use-loading-lazy`) compares every image with the window height, so no static value suits every window. The current values are clean for desktop windows 730-950px tall on every page; phones, portrait tablets and very short laptop windows still get one or two flags of the opposite kind, because the same HTML serves every layout. Re-run the audit after layout changes.
- Favicons live in `public/`: `favicon.svg` is the source (indigo rounded square with a cream "ZP"; `Logo.astro` draws the same monogram), `favicon.ico` (16/32/48) and `apple-touch-icon.png` (180) are generated from it.
- SEO: every page passes a unique `title` and a 50-160 character `description` to `Base`, and has exactly one `h1`. Canonical links, `og:url`, the social image and the sitemap use the site URL, which is `https://zhoupengwux.it` unless `SITE_URL` overrides it (`DEFAULT_SITE` in `astro.config.mjs`). URLs have no `.html` and no trailing slash: use `normalizePath` from `src/utils.ts` whenever you compare or publish the current path. Project and education pages get JSON-LD from their frontmatter automatically.
- Do not fetch fonts or other assets from third-party CDNs at build time; the build must work offline.

### Checks

- `npm run build` must pass before committing. Run `npx astro check` when touching TypeScript.
- Commit messages and PR descriptions must not contain Claude session links.
