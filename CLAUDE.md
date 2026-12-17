# ethansaso.github.io

Personal site for Ethan Saso, full-stack developer and naturalist.

## Stack

- Vite 7, React 19, TypeScript. Single page with no router; `public/404.html` redirects unknown paths home.
- Tailwind CSS 4 + daisyUI 5. Themes are defined in `src/main.css`. `index.html` sets `data-theme="custom"` (development portfolio), and the header toggle switches to daisyUI's `lemonade` theme (photography portfolio) through `theme-controller`.
- Plain CSS in `src/assets/css/`, entry `site.css`. No PostCSS config; the Tailwind Vite plugin processes all CSS, including nesting, `@apply` and vendor prefixes.
- Icons go through `components/util/Icon`, which takes a Lucide icon or a Font Awesome brand icon (`@fortawesome/free-brands-svg-icons`, for logos Lucide lacks) and an explicit Tailwind spacing-scale `size`, optionally per breakpoint.
- masonic (photo mosaic)
- Hosted on GitHub Pages via `gh-pages`

## Commands

- `npm run dev`: dev server on :3000
- `npm run build`: type-check (`tsc -b`, covering `tsconfig.app.json` for `src/` and `tsconfig.node.json` for `vite.config.ts`) and build to `dist/`
- `npm run deploy`: build, then publish `dist/` to GitHub Pages

## Layout

- `src/components/`: `pages/` (`Home`), `sections/` (homepage sections), `layout/` (header, footer), `util/` (`Icon`, `Card`, `Scroller`, etc.)
- `src/hooks/`: scroll and window-size hooks
- `src/util/`: lookup maps for photos and scroller images
- `src/data/`: `images.json`
- `src/assets/`: `img/` (bundled images) and `css/` (global styles)
- `public/`: static files served as-is (favicons, fonts, project screenshots, `404.html`)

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