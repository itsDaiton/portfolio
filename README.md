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

1. A push to `main` runs [`release.yml`](.github/workflows/release.yml). It opens or updates one pull request that sets `version` in [`manifest.yml`](manifest.yml) to `portfolio-<commit hash>` and lists the changes since the last release.
2. Merging that pull request runs [`deploy.yml`](.github/workflows/deploy.yml). It applies the Terraform in `infra/`, then builds the site and deploys it to [Vercel](https://vercel.com).

App settings (project name, Vercel team, framework, domain) are in [`manifest.yml`](manifest.yml) too, and changes to them go live with the next release. The released version is in the page footer and at https://davidposlusny.cz/version.json.

### First-time setup

1. **Terraform state.** In [HCP Terraform](https://app.terraform.io), create an organization and set its default execution mode to **Local**, because the plan runs in GitHub Actions. Create an API token.
2. **GitHub.** Under Settings → Secrets and variables → Actions, add the token as the secret `TF_API_TOKEN` and the organization name as the variable `TF_CLOUD_ORGANIZATION`. Under Settings → Actions → General, turn on "Allow GitHub Actions to create and approve pull requests".
3. **Vercel token.** In your [Vercel account settings](https://vercel.com/account/tokens), create a token limited to the team and add it to GitHub as the secret `VERCEL_API_TOKEN`. Terraform uses it to manage the project and domain.
4. **Vercel OIDC policy.** Under the team's Settings → Build and Deployment → OIDC Policies, add a Vercel CLI policy for all projects with the issuer `https://token.actions.githubusercontent.com`, `aud` set to `https://github.com/itsDaiton` and `sub` set to `repo:itsDaiton/portfolio:ref:refs/heads/main`. Allow `deploy`, and the production `build`, `pull` and `env pull`. The Vercel CLI uses it to deploy.
5. **Deploy.** Run the Deploy workflow and check the site on its `vercel.app` address.
6. **DNS.** Point an `ALIAS` record with an empty name at the `vercel-dns` address Vercel shows for the domain. DNS is hosted at WEDOS and is not managed by Terraform. If HTTPS does not start working, issue the certificate from Vercel.

## Author

David Poslušný
