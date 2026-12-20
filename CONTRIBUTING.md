# Contributing to Jazz UI Kit

Thanks for helping. This kit has a small surface and strict rules — most PRs
are accepted or sent back on the rules below, not on taste. Read this page,
[docs/ux-rules.md](./docs/ux-rules.md) and [docs/ui-rules.md](./docs/ui-rules.md)
before opening a PR.

## Ground rules

1. **Original code only.** Do not copy code, assets or copy from another UI
   kit, template, reel or repo unless its licence clearly allows it (MIT/ISC/
   Apache-2.0) **and** you keep the required notice. If there is no clear
   licence, take the *idea* and write your own implementation. When in
   doubt, ask in the issue first.
2. **Zero external assets.** No web fonts, no CDN links, no remote images,
   no icon fonts. Icons are inline SVG, wallpapers are CSS gradients, type
   is the system stack. A PR that adds a network request will be sent back.
3. **Zero runtime dependencies.** React is a peer dependency; nothing else.
4. **Honest status.** If a component is a documented pattern rather than an
   implemented export, say so in the README inventory and in
   [docs/components.md](./docs/components.md). Never mark something
   ✅ Implemented until it is in `src/` with a CSS class and/or React export.
5. **One accent per site, neon never.** New tokens must work with any single
   `--jk-accent` and in Dark, Day and System themes.

## The merge blockers (10 UX + 7 UI rules)

A PR that breaks any of these needs a fix before merge:

- **UX:** primary button in a consistent position · labels above fields ·
  errors explain the fix · scroll position preserved on back · progress in
  multi-step flows · selected state is never colour alone · destructive
  actions separated from save/continue · empty states guide the next step ·
  disabled buttons explain why · readable line lengths.
- **UI:** no decorative gradients/glows (liquid-glass wallpaper art is the
  only exception) · Lucide-style line icons, 1.75px stroke, 16–20px, no
  emoji icons · no non-actionable badges (status badges only) · no cards
  inside cards · grouping spacing 2–4 / 8–12 / 24px+ · nested radius =
  outer radius − padding · no looping animation, motion only on user action
  or one-shot entry, 150–250ms ease-out.

Full text with examples: [docs/ux-rules.md](./docs/ux-rules.md) ·
[docs/ui-rules.md](./docs/ui-rules.md).

## Accessibility is part of "done"

- Body text ≥ 4.5:1, large text ≥ 3:1 — in **both** Dark and Day, tested
  over the brightest and darkest parts of the wallpaper scene.
- Visible focus ring; full keyboard path; Escape closes overlays and focus
  returns to the opener.
- Labels above fields, errors linked via `aria-describedby`,
  `aria-invalid` where relevant, live regions for toasts.
- Touch targets ≥ 48px (44px absolute minimum for dense desktop toolbars).
- `prefers-reduced-motion` and `prefers-reduced-transparency` respected.
- Works in RTL (`dir="rtl"`): use CSS logical properties
  (`margin-inline-start`, `padding-inline-end`, `inset-inline-start`), never
  physical `left`/`right` for layout. Directional icons flip in RTL.

Detail: [docs/accessibility.md](./docs/accessibility.md) ·
[docs/i18n.md](./docs/i18n.md).

## Adding or changing a component

1. **Open an issue first** for a new component: name, category, why the core
   primitives can't already compose it, and its proposed status
   (implemented vs documented pattern).
2. Implement in `src/` following the existing naming: React component
   `PascalCase`, CSS class `jk-kebab-case` with `jk-block__element` and
   `jk-block--modifier` parts.
3. Tokens before values: use `--jk-*` custom properties; add a new token to
   `src/tokens.css` (and [docs/design-tokens.md](./docs/design-tokens.md))
   instead of hard-coding a colour, radius or shadow.
4. Document it in [docs/components.md](./docs/components.md): purpose, when
   to use / not use, markup or JSX, states, ARIA, do/don't.
5. Update the inventory table in [README.md](./README.md) with the honest
   status.
6. If it is a page-level pattern, consider a template in `templates/` —
   standalone, responsive, no external assets, linking
   `../src/tokens.css` + `../src/components.css`.

## Development

```bash
npm install        # dev dependencies only (TypeScript + React types)
npm run typecheck  # tsc --noEmit — must pass
```

There is no build step for consumers: `src/index.ts` is the entry point and
the CSS files are shipped as-is. Keep it that way unless an issue agrees
otherwise.

Before submitting, check your change as a real user would:

- [ ] Dark, Day and System themes
- [ ] English, Hindi, and Arabic with `dir="rtl"`
- [ ] Keyboard only (Tab / Shift+Tab / Enter / Space / Escape / arrows)
- [ ] Narrow phone width (~360px) and a wide desktop width
- [ ] Reduced motion and reduced transparency emulated
- [ ] Text over the brightest part of the wallpaper is still readable

## Commits and PRs

- One logical change per PR; group related file changes into that single PR
  rather than a stream of tiny ones.
- Commit messages: imperative, specific — `Add switch component with RTL-safe
  thumb`, not `update files`.
- PR description: what changed, which rules it touches, screenshots or a
  short clip for visual changes (Dark **and** Day), and the checklist above
  ticked honestly.
- Do not commit secrets, `.env` files, personal data, or generated media.
  `.gitignore` already covers the common cases.

## Reporting bugs

Include: component, theme, language/direction, browser + OS, viewport width,
what you expected, what happened, and a minimal reproduction (a template
file edited down is perfect). Contrast and keyboard bugs are treated as
high priority.

## Licence

By contributing you agree your contribution is licensed under the
[MIT Licence](./LICENSE) of this project.
