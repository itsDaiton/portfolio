# Portfolio

[![CI](https://github.com/itsDaiton/portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/itsDaiton/portfolio/actions/workflows/ci.yml)

My personal developer portfolio. UI made pre-AI agents. 💪

🌐 **https://davidposlusny.cz**

## Built with

- [React 19](https://react.dev) and TypeScript
- [Vite](https://vite.dev)
- [Tailwind CSS 4](https://tailwindcss.com)
- [Motion](https://motion.dev) (formerly Framer Motion)
- [Swiper](https://swiperjs.com)
- [Font Awesome](https://fontawesome.com)

## Getting started

You need [Node.js 26](https://nodejs.org) (see `.nvmrc`) and [pnpm 12](https://pnpm.io/installation).

```bash
pnpm install
pnpm dev
```

The site runs at http://localhost:5173.

| Command        | What it does                                  |
| -------------- | --------------------------------------------- |
| `pnpm dev`     | Start the dev server                          |
| `pnpm build`   | Type check and build for production (`dist/`) |
| `pnpm preview` | Serve the production build locally            |
| `pnpm lint`    | Run ESLint                                    |
| `pnpm format`  | Format everything with Prettier               |

## Project structure

```
public/   Images and resume
src/      Components and styles
utils/    Page content as data: projects, skills, education, links
```

To change what the page says, edit the files in `utils/`.

## Deployment

[Render](https://render.com) builds and deploys every push to `main` as a static site. Its build command is:

```bash
npm install -g pnpm@12 && pnpm install --frozen-lockfile && pnpm build
```

## Author

David Poslušný
