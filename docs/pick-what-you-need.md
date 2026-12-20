# Pick what you need

Users do not have to take the whole kit. Three ways, smallest first:

## 1. Catalogue (browser)

Open `demo/catalogue.html` (or "Pick components" in the demo nav):
search by name/category/class, filter by category, tick components, then
**Copy import / Copy JSX / Copy HTML** per component, **Copy pick command**,
or **Download selected bundle (.zip)** with `manifest.json`, `imports.txt`,
`snippets.jsx`, `snippets.html` and `pick-command.txt`. The zip is built
in the browser — no server, no CDN, nothing uploaded.

## 2. Pick script (only the source you need)

```sh
node scripts/pick.mjs Button Card ThemePicker --out ./src/jazz-ui
node scripts/pick.mjs --list --search table
node scripts/pick.mjs --category Forms --out ./src/jazz-ui
node scripts/pick.mjs Button --dry-run
```

It writes `picked.tsx` (only those components plus the local types/helpers
they really use), `picked.css` (only their `jk-*` classes), `tokens.css`,
and shared modules only when used (`i18n.ts`, `themes.ts` + `themes.css`,
`security.ts`), plus `manifest.json` and `README-picked.md`. It refuses to
overwrite existing files without `--force` and refuses a symlinked output
folder. Unknown names fail with suggestions — nothing is written.

## 3. Named imports + tree-shaking (whole package)

```tsx
import "jazz-ui-kit/tokens.css";
import "jazz-ui-kit/themes.css";   // only if you use themes
import "jazz-ui-kit/components.css";
import { Button, Card } from "jazz-ui-kit";
```

`package.json` sets `"sideEffects": ["**/*.css"]`, so bundlers (Vite,
webpack, Rollup, esbuild) tree-shake every component you do not import.
Per-component import paths are the named imports above — there is no
default export and no barrel side effect. CSS is the one shared cost:
use the pick script's `picked.css` subset if CSS size matters.

## Which to use

| Need | Use |
|---|---|
| Try / copy a snippet | Catalogue |
| Vendor a few components into a repo | Pick script |
| Whole design system, updates via package | Named imports |
