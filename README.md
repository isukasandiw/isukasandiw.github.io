# Isuka Sandiw · Developer portfolio

A single-page developer portfolio built with Next.js App Router, React, TypeScript and Tailwind CSS v4. The Git remote points to the GitHub Pages user site at [isukasandiw.github.io](https://isukasandiw.github.io/).

## Development

Use Node.js 24, as specified by `.nvmrc`.

```bash
npm ci
npm run dev
```

Open `http://localhost:3000`.

```bash
npm run lint
npm run typecheck
npm run build
```

Type checking generates Next.js route types before running TypeScript. The production build exports the site into `out/`. Use a static HTTP server rooted at `out/` to preview the same files GitHub Pages serves.

## How the portfolio is built

| Stage | Files | Design and implementation |
| --- | --- | --- |
| Project inspection | `package.json`, `next.config.ts`, `.nvmrc`, `.github/workflows/deploy.yml` | The existing App Router application uses Turbopack, Tailwind v4 and a root-domain static export. The workflow builds with Node 24 and uploads `out/`. |
| Foundation | `src/types`, `src/data`, `src/components/ui`, `src/app/globals.css` | TypeScript models describe required and optional fields. Shared buttons, headings, containers and badges keep interactions and spacing consistent. CSS variables define the dark palette, and Tailwind utilities handle layout where they simplify the component. Geist and Geist Mono ship locally under the OFL. |
| Primary interface | `src/components/layout/Navbar.tsx`, `src/hooks/useActiveSection.ts`, `src/components/sections` | A scroll listener uses `requestAnimationFrame` to update the active section. The mobile menu uses a boolean state and returns focus on Escape. Education and experience render at build time, and native `details` handles expanded internship content. |
| Interactive projects | `src/components/projects`, `src/app/projects.css` | The carousel stores the selected index in React state and calculates the signed circular distance of each preview. CSS transforms animate the positions. Buttons, arrow keys and horizontal swipe gestures update the same state. The native dialog provides modal focus containment and Escape handling, and the original trigger receives focus on close. |
| Supporting sections | `src/components/sections`, `src/components/ui/CopyEmail.tsx` | Skills, research, training, leadership and contact details render as static HTML. The copy control uses the browser Clipboard API and announces the result via a live region. |
| Quality and deployment | `src/app/layout.tsx`, `src/app/icon.svg`, `robots.ts`, `sitemap.ts` | Metadata uses the confirmed Pages site as the canonical origin. Responsive grids reflow at tablet and desktop sizes. CSS handles entrance, scroll and hover movement and respects reduced motion. |

`page.tsx` composes sections as Server Components. The navbar, project showcase and clipboard control provide the browser behavior. The implementation uses CSS for animation and the Lucide package already present in the skeleton.

## Updating public content

- Edit work, education, projects and skills in `src/data/`. Academic honors and exam results live in the Education section.
- Add a public, recruiter-ready PDF to `public/documents/` and set `personal.cvFile` in `src/data/personal.ts` to its filename, such as `isuka-sandiw-cv.pdf`. The download buttons appear when that configured PDF exists.
- Add confirmed project repositories, credential links or a publication URL in `src/data/links.ts`. Confirm the type of CreatorBoost before adding it in `src/data/projects.ts`. Isuka’s profile identifies the supply-chain project as a university module project. [LinkedIn profile](https://lk.linkedin.com/in/isuka-sandiw-1716a72b9)
- Phone display is opt-in. Set `PORTFOLIO_PUBLIC_PHONE` in `.env.local` for local builds or as a repository Actions variable for GitHub Pages when you want that number published in the exported HTML.

## GitHub Pages

1. In the repository’s **Settings → Pages**, select **GitHub Actions** as the publishing source. [GitHub Pages publishing source](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
2. Push the reviewed changes to `master` to trigger **Deploy Portfolio to GitHub Pages**. You can also run that workflow manually from the **Actions** tab.
3. After the deployment job succeeds, open the URL reported by the `github-pages` environment. The expected root URL is [isukasandiw.github.io](https://isukasandiw.github.io/). The repository name matches the user-site convention, so asset paths start at the domain root. [GitHub Pages quickstart](https://docs.github.com/en/pages/quickstart)
