# ethansaso.github.io

Personal site for Ethan Saso, full-stack developer and naturalist.

## Stack

- Vite 7, React 19, TypeScript.
- TanStack Router with code-based routes in `src/router.tsx` (`/`, `/work`, `/projects`, `/photography`, `/blog`, `/blog/$slug`) and browser history. A Vite plugin in `vite.config.ts` copies the built `index.html` to `dist/404.html`, which GitHub Pages serves for deep links, so the app boots and routes client-side. Pages serve that fallback with HTTP status 404.
- Tailwind CSS 4 + daisyUI 5, using only the custom `meadow` theme in `src/main.css` (built-in themes are off). It has warm, orange-tinted bases and a deep yellow-green primary. Use theme tokens, not hardcoded colours. Use `text-leaf`, a darkened primary, for green text, because the primary falls below 4.5:1 on `base-200` and `base-300`. `forest` (the theme's `--forest`) is a deep green for filled shapes that carry `primary-content` text. The `theme-color` in `index.html` and the colours in `public/manifest.json` repeat `base-100` as hex. daisyUI's component classes (such as `hero` or `card`) are global, so custom class names must not reuse them.
- Fonts: Cabin (body, `public/fonts/`) and Nunito via `@fontsource-variable/nunito` (`font-display`, for headings).
- Blog posts are MDX files in `src/content/blog/`, compiled by `@mdx-js/rollup` with YAML frontmatter (`title`, `date` as YYYY-MM-DD, optional `summary`, `draft` and `spotify`, a Spotify share link shown as a player above the post). `src/util/posts.ts` loads them, and posts with `draft: true` appear only in development. Post bodies are styled with `@tailwindcss/typography`.
- Plain CSS in `src/assets/css/`, entry `site.css`. No PostCSS config; the Tailwind Vite plugin processes all CSS, including nesting, `@apply` and vendor prefixes.
- Icons go through `components/util/Icon`, which takes a Lucide icon, a Font Awesome brand icon (`@fortawesome/free-brands-svg-icons`, for logos Lucide lacks), or a single-path `PathIcon` from `components/util/icons/` (for logos neither has, such as iNaturalist) and an explicit Tailwind spacing-scale `size`, optionally per breakpoint.
- masonic (photo mosaic on `/photography`)
- Hosted on GitHub Pages via `gh-pages`

## Commands

- `npm run dev`: dev server on :3000
- `npm run build`: type-check (`tsc -b`, covering `tsconfig.app.json` for `src/` and `tsconfig.node.json` for `vite.config.ts`) and build to `dist/`
- `npm run deploy`: build, then publish `dist/` to GitHub Pages

## Layout

- `src/components/`: `pages/` (one per route), `sections/` (page sections), `layout/` (root layout, header, footer), `util/` (`Icon`, `PageHeader`, `Wave`, and `botanical/` leaf, sprig and fern SVGs)
- `src/hooks/`: `usePageTitle`
- `src/util/`: photo list (`photoMap.ts`) and blog post loading (`posts.ts`)
- `src/data/`: `images.json` (photo metadata, including pixel dimensions), `links.ts` (email, resume, social links), and `work.ts` (experience and education on `/work`)
- `src/content/blog/`: blog posts
- `src/assets/`: `img/` (bundled images) and `css/` (global styles)
- `public/`: static files served as-is (favicons, fonts, project screenshots)

## Conventions

- **File order:** types → `UPPER_CASE` consts → other variables (e.g. schemas) → functions. Prefer function declarations over arrow-function consts for helpers.
- **CSS:** It is preferable to make identically named, sibling CSS files that components import, rather than adding styles to the assets CSS directory.
- **Icons:** Render through `Icon`, and import Lucide icons by their `Lucide`-prefixed names (`LucideArrowRight`). `src/types/lucide-react.d.ts` hides the other names from TypeScript, and `.vscode/settings.json` keeps them out of auto-import.
- **Formatting:** Prettier.

## Comments

- Keep them brief. Only explain a non-obvious "why"; never restate a name or obvious logic.
- Describe what the code does, not where or why callers use it, and without pointing to other code for contrast. Never carry over task or conversation context.
- When writing more than a few words, use full sentences, without colons or fragments.
- Prefer {@link declarationWithIdenticalComment} to duplicating comments across files.

## Workflow

- Never commit, push, or stage.
- Any time you attempt to make a claim about another tool during a discussion, you need to look up and verify your claim, or specify you don't have evidence.