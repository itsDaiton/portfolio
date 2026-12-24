# Portfolio

Single-page React site, live at https://davidposlusny.cz. Render deploys every push to `main`, so a push to `main` is a production release.

## Checking a change

There are no tests. A change is ready when both of these pass (`vite build` skips type checking, so the build alone is not enough):

```bash
npx tsc --noEmit
npm run build
```

ESLint is installed but has no working config: version 9 ignores `.eslintrc.ts`.

Format the files you touched with `npx prettier --write <files>`. `npm run format` covers `src/` only and misses `utils/`.

## Where things live

- Page content (section text, links, projects, skills, awards) is data in `utils/*.ts`, typed by `utils/types.ts`. Edit wording there; components in `src/` render it. The exception is the name and tagline, which are written directly in `src/components/hero/Hero.tsx`.
- Tailwind scans `src/` only, so a class name written in `utils/` gets no CSS.
- Image paths such as `/projects/nev.png` resolve to `public/projects/nev.png`.

## Cloud sessions

`.claude/hooks/cloud-install.sh` runs `npm ci` when a Claude Code cloud session starts, and does nothing on a local machine. Cloud machines default to Node 22, which every dependency supports.
