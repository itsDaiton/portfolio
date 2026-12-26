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
infra/    Terraform for the Vercel project and domain
```

To change what the page says, edit the files in `utils/`.

## Deployment

Every push to `main` runs [`deploy.yml`](.github/workflows/deploy.yml). It applies the Terraform in `infra/`, then builds the site and deploys it to [Vercel](https://vercel.com).

App settings (project name, Vercel team, framework, domain) are in [`manifest.yml`](manifest.yml). Each deploy sets its `version` to `portfolio-<commit hash>`, so https://davidposlusny.cz/manifest.yml shows which commit is live.

### First-time setup

1. **Terraform state.** In [HCP Terraform](https://app.terraform.io), create an organization and set its default execution mode to **Local**, because the plan runs in GitHub Actions. Create an API token.
2. **GitHub.** Under Settings → Secrets and variables → Actions, add the token as the secret `TF_API_TOKEN` and the organization name as the variable `TF_CLOUD_ORGANIZATION`.
3. **Vercel.** Under the team's Settings → Build and Deployment → OIDC Policies, add a Vercel CLI policy for this repository and the `main` branch, for all projects. Allow the commands that deploy, pull production environment variables, and add projects and domains. The enabled scopes must include `read:team` and write access to projects, domains and deployments. No Vercel token is stored in GitHub.
4. **Deploy.** Run the Deploy workflow and check the site on its `vercel.app` address.
5. **DNS.** Point the domain's `A` record at the address Vercel shows for it. DNS is hosted at WEDOS and is not managed by Terraform.

## Author

David Poslušný
