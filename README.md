# Adarsh's Portfolio

My personal site and blog, built as a static site and deployed to GitHub Pages.

→ Live site: [adarsh-67r.github.io](https://adarsh-67r.github.io)

## Stack

- [Next.js 16](https://nextjs.org) (static export) + React 19
- [Tailwind CSS v4](https://tailwindcss.com)
- [shadcn/ui](https://ui.shadcn.com) on [Base UI](https://base-ui.com)
- [Motion](https://motion.dev) for animation
- MDX blog via [Fumadocs](https://fumadocs.dev)
- [Geist](https://vercel.com/font) typeface

## Features

- Light/dark themes and a technical-drawing visual style
- Blog with table of contents, minimap and keyboard navigation
- Command menu (<kbd>⌘</kbd> <kbd>K</kbd>)
- Home page sections: GitHub contributions, GitHub stars, experience, education, projects, tech stack
- SEO: JSON-LD, sitemap generated from blog posts, per-post Open Graph images rendered at build time
- AI-ready with [`/llms.txt`](https://adarsh-67r.github.io/llms.txt)

## Development

Requires Node.js 22+ and pnpm.

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

| Command            | What it does            |
| ------------------ | ----------------------- |
| `pnpm build`       | Static export to `out/` |
| `pnpm check-types` | TypeScript check        |
| `pnpm lint`        | ESLint                  |
| `pnpm test`        | Vitest                  |

## Content

- Profile, taglines and job title: `src/features/portfolio/data/user.ts`
- Social links: `src/features/portfolio/data/social-links.ts`
- Blog posts: `src/features/doc/content/blog/*.mdx`

## Deployment

Every push to `main` builds and deploys to GitHub Pages via `.github/workflows/deploy.yml`. Work happens on `dev` and is merged into `main` when ready.

## Credits

Based on [chanhdai.com](https://github.com/ncdai/chanhdai.com) by Nguyễn Chánh Đại. Upstream improvements are ported selectively.

## License

[MIT](./LICENSE)
