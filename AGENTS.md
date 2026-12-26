# Portfolio

Single-page React site, live at https://davidposlusny.cz. Every push to `main` is a production release: GitHub Actions opens a "chore: release" pull request, merges it and deploys to Vercel.

## Commands

```bash
pnpm install
pnpm dev           # http://localhost:5173
pnpm format        # after every change
pnpm lint          # zero warnings
pnpm build         # type check, then the production build into dist/
```

There are no tests. A change is ready when `pnpm format:check`, `pnpm lint` and `pnpm build` pass, which is what CI runs. None of them see the page, so look at a visual change in the browser, in light and dark mode and at phone width.

## Where things live

- Page content (section text, links, projects, skills, awards) is data in `utils/*.ts`, typed by `utils/types.ts`. Edit wording there; components in `src/` render it. The exception is the name and tagline, which are written directly in `src/components/hero/Hero.tsx`.
- App settings (project name, Vercel team, framework, domain) are in `manifest.yml`. Terraform in `infra/` reads it, and `.github/workflows/deploy.yml` applies it on every release.
- The released version is `version` in `manifest.yml`, shown in the footer and served at `/version.json`. Never edit it by hand: `.github/workflows/release.yml` sets it, and changing it on `main` starts a deploy.
- Image paths such as `/projects/nev.png` resolve to `public/projects/nev.png`.
- Tailwind 4 has no config file: the theme, breakpoints and dark mode are set in `src/index.css`. Put custom CSS there inside `@layer base` or `@layer components`, because CSS outside a layer overrides every utility class.

## Dependencies

- Use pnpm, never npm or yarn. The version is pinned by `packageManager` in `package.json`, and pnpm 12 switches to it by itself.
- pnpm refuses versions published less than 10 days ago (`pnpm-workspace.yaml`).
- TypeScript stays on 6 until `typescript-eslint` supports 7.

## Git

Never commit to `main`. Work on a branch and open a pull request with a Conventional Commits title, such as `fix: correct the resume link`.
