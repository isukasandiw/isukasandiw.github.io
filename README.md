# Isuka Sandiw — Portfolio

A responsive portfolio skeleton built with Next.js App Router, React, TypeScript and Tailwind CSS v4. The site exports static files for GitHub Pages.

## Development

Use Node.js 24 (see `.nvmrc`):

```bash
npm ci
npm run dev
```

Open http://localhost:3000.

## Structure

- `src/app`: page composition, metadata and global theme.
- `src/components/layout`: responsive navigation and footer.
- `src/components/sections`: Hero, Education, Experience, Projects, Skills and Contact.
- `src/components/ui`: shared container, section heading and link/button styles.
- `src/data`: editable portfolio content, including clearly marked placeholders.
- `src/types/portfolio.ts`: content interfaces.
- `src/lib/navigation.ts`: section navigation links.

Only the navigation uses a Client Component, for its mobile menu. Other components render at build time. Missing CV, image and contact details use explicit placeholders instead of fake links. Add real content to `src/data`; put local images and CV files in `public` and reference them with root-relative paths.

## Theme

`src/app/globals.css` centralizes the navy palette as semantic CSS variables, mapped to Tailwind utilities with `@theme inline`. The initial HTML explicitly declares `data-theme="dark"`; CSS sets `color-scheme: dark`, without a system color-preference override. A future light theme can override these same variables using an explicit theme selector.

Use semantic utilities such as `bg-surface`, `text-text-secondary` and `border-border`. Reserve the muted token for decorative or disabled content; use secondary text for readable supporting copy. Primary buttons use dark text on the primary accent and light text on its darker hover color for contrast. Shared content width, section spacing and navigation height are also CSS variables. Smooth scrolling respects reduced-motion preferences.

## Validation and deployment

```bash
npm run lint
npx tsc --noEmit
npm run build
```

The build creates `out/`. The existing GitHub Actions workflow deploys it to GitHub Pages on pushes to `master` or manual dispatch. Keep features compatible with static export; no runtime backend is required.
