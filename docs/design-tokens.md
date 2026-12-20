# Design Tokens

All visual decisions in Jazz UI Kit are CSS custom properties prefixed
`--jk-`, defined in `src/tokens.css`. **Load tokens before components:**

```html
<link rel="stylesheet" href="../src/tokens.css">
<link rel="stylesheet" href="../src/components.css">
```

```ts
import "jazz-ui-kit/tokens.css";
import "jazz-ui-kit/components.css";
```

Override tokens per site (one accent, maybe a scene) — never fork component
CSS to change a colour. Token names below are the public API; if a value in
your checkout differs, `src/tokens.css` is the source of truth.

## The opacity ladder (the core idea)

Glass has three tiers. Opacity increases as content gets more important:

| Tier | Token (Dark) | Blur | Used for |
|---|---|---|---|
| **Shell** — atmosphere | `--jk-shell: rgba(20,16,12,.28)` | `--jk-blur-shell: 14px` | Page frame, hero backdrop. **No body text directly on Shell.** |
| **Card** — information | `--jk-card: rgba(15,12,10,.55)` | `--jk-blur-card: 18px` | Cards, nav, dock, tiles, short text. |
| **Reading** — focus | `--jk-reading: rgba(10,8,7,.82)` | `--jk-blur-reading: 20px` | Long text, forms, dialogs, approve/reject. |
| Solid fallback | `--jk-solid: #171310` | — | Reduced transparency, no `backdrop-filter`. |
| Scrim | `--jk-scrim: rgba(10,8,7,.45)` | — | Local darkening where contrast fails; modal backdrop. |

Day theme mirrors the ladder with white glass (`.35 / .62 / .88`, solid
`#ffffff`). Saturation/brightness lift: `--jk-saturate: 1.25`,
`--jk-brightness: 1.04`, applied with the blur as
`backdrop-filter: blur(var(--jk-blur-card)) saturate(var(--jk-saturate))`.

Performance rules: blur **containers**, not list items; max ~6–8 backdrop
layers per screen; blur steps down on small screens; never animate blur
radius during scroll.

## Border, specular, shadow

| Token | Dark value | Notes |
|---|---|---|
| `--jk-border` | `rgba(255,235,200,.42)` | Hairline edge of glass. |
| `--jk-border-soft` | `rgba(255,235,200,.22)` | Dividers, secondary edges. |
| `--jk-specular` | `inset 0 1px 0 rgba(255,255,255,.38)` | The light catching the top edge. |
| `--jk-inner-shadow` | `inset 0 -1px 0 rgba(0,0,0,.18)` | Grounds the bottom edge. |
| `--jk-shadow` | `0 24px 60px rgba(0,0,0,.42)` | Shell / modal elevation. Soft, never neon. |
| `--jk-shadow-sm` | `0 10px 28px rgba(0,0,0,.32)` | Card elevation. |
| `--jk-focus-ring` | `0 0 0 2px var(--jk-solid), 0 0 0 4px var(--jk-accent)` | Visible on any tier. Never remove focus outlines without this replacement. |

## Colour

### Text

| Token | Dark | Day |
|---|---|---|
| `--jk-text` | `#ffffff` | `#1c150c` |
| `--jk-text-muted` | `rgba(255,255,255,.76)` | `rgba(28,21,12,.78)` |
| `--jk-text-faint` | `rgba(255,255,255,.58)` | `rgba(28,21,12,.60)` |

Faint text is for large or non-essential text only — check it still meets
contrast for its size (see [accessibility.md](./accessibility.md)).

### Status

| Token | Value | Meaning |
|---|---|---|
| `--jk-success` | `#22c55e` | Done, live, healthy |
| `--jk-warning` | `#eab308` | Due soon, needs attention |
| `--jk-danger` | `#ef4444` | Error, destructive, failed |

Status is never colour alone — pair with an icon and/or text label
(UX rule 6).

### Gem accents (one per site)

Pick **one** gem per site with `data-gem` on `<html>` (default `amber`).
Each gem sets the accent tokens **and** the scene tints (`--jk-gem-a…d`,
`--jk-gem-base`), and works in Dark, Day and System — Day variants soften
the scene while keeping the accent readable.

```html
<html lang="en" dir="ltr" data-theme="system" data-gem="sapphire">
```

| Gem (`data-gem`) | `--jk-accent` | `--jk-accent-strong` | `--jk-accent-contrast` | Character |
|---|---|---|---|---|
| `amber` (default) | `#f59e0b` | `#d97706` | `#1a1206` | Warm gold |
| `ruby` | `#e11d48` | `#be123c` | `#ffffff` | Bold, editorial |
| `emerald` | `#10b981` | `#059669` | `#04150e` | Calm, finance/health |
| `sapphire` | `#2563eb` | `#1d4ed8` | `#ffffff` | Trust, enterprise |
| `amethyst` | `#9333ea` | `#7e22ce` | `#ffffff` | Creative, AI |
| `topaz` | `#f97316` | `#ea580c` | `#1c0e02` | Warm orange, consumer |
| `aquamarine` | `#14b8a6` | `#0d9488` | `#031816` | Balanced, productivity |
| `rose` | `#f472b6` | `#ec4899` | `#20060f` | Rose quartz, playful |
| `onyx` | `#e5e7eb` | `#ffffff` | `#111111` | Monochrome, minimal |
| `pearl` | `#e7c98a` | `#d4af5f` | `#221806` | Soft ivory/champagne |
| `rubellite` | `#c2185b` | `#c2185b` | `#ffffff` | Hot pink tourmaline |
| `peridot` | `#a3c614` | `#84cc16` | `#162004` | Lime-green, fresh |
| `tourmaline` | `#0f766e` | `#0f766e` | `#ffffff` | Teal-pink watermelon |
| `diamond` | `#dbeafe` | `#93c5fd` | `#0b1c33` | Ice-white sparkle |

Gems are 14 of the **44 themes** in `src/themes.css` (`data-jk-theme`);
the other 30 are material and scene presets that also move blur,
opacity, radius and shadow. Full list and the ThemePicker drop-in:
[themes.md](./themes.md).

Related tokens: `--jk-accent-soft` (tinted fill for selected/hover states),
`--jk-link` (defaults to the accent), `--jk-info` `#38bdf8` plus
`--jk-success-soft` / `--jk-warning-soft` / `--jk-danger-soft` /
`--jk-info-soft` for status fills. `<GemPicker>` is the implemented picker
component.

Before shipping a custom accent, verify: accent text on Card/Reading
≥ 4.5:1 (or use it only for large text/UI ≥ 3:1), and
`--jk-accent-contrast` on the accent ≥ 4.5:1. In Day theme, darken light
accents one step for text use.

## Radius

| Token | Value | Used for |
|---|---|---|
| `--jk-radius-shell` | `22px` | Shell, modal |
| `--jk-radius-card` | `16px` | Card, reading surface |
| `--jk-radius-control` | `12px` | Buttons, inputs |
| `--jk-radius-pill` | `999px` | Pills, badges, dock |

Nested radius = outer radius − padding (UI rule 6). The ladder above is the
pre-computed approximation; custom nesting does the subtraction.

## Spacing

| Token | Value | Grouping role (UI rule 5) |
|---|---|---|
| `--jk-space-1` | `4px` | Inside an element (icon ↔ label: 2–4px) |
| `--jk-space-2` | `8px` | Related items (8–12px) |
| `--jk-space-3` | `12px` | Related items, control padding |
| `--jk-space-4` | `16px` | Card padding (compact) |
| `--jk-space-5` | `24px` | Between groups (24px+), card padding |
| `--jk-space-6` | `32px` | Between sections |
| `--jk-space-7` | `48px` | Large section breaks |
| `--jk-space-8` | `64px` | Page-level breaks |

## Typography

System stack only — no web fonts, no external requests:

```css
font-family: system-ui, -apple-system, "Segoe UI", Roboto,
             "Noto Sans", "Noto Sans Devanagari", "Noto Naskh Arabic",
             sans-serif;
```

The Noto fallbacks let Hindi (Devanagari) and Arabic render in a proper
face on systems where the default UI font lacks them. Tokens: `--jk-font`,
`--jk-font-mono`, size scale `--jk-text-xs` (12px) … `--jk-text-3xl`
(40px), `--jk-leading` 1.5 / `--jk-leading-reading` 1.65,
`--jk-measure: 70ch` readable line-length cap (UX rule 10), weights
400/600/700. Headings scale by `clamp()` so templates stay responsive
without breakpoints for type.

Other foundation tokens: `--jk-target: 48px` minimum touch target
(`--jk-target-sm: 40px` dense desktop), `--jk-icon: 18px` with
`--jk-icon-stroke: 1.75`, `--jk-sidebar-w: 260px`, `--jk-content-w: 1200px`,
`--jk-sunken` (inset wells), `--jk-page: #f4f5f8` neutral page base, and
z-index ladder `--jk-z-nav` 50 → `--jk-z-command` 130.

## Motion

| Token | Value |
|---|---|
| `--jk-motion` | `200ms cubic-bezier(.22,.8,.32,1)` (ease-out) |

Motion only on user action or one-shot entry, 150–250ms (UI rule 7). No
looping animation. `prefers-reduced-motion: reduce` disables entry
animation and collapses transitions.

## Themes

```html
<html data-theme="dark">   <!-- dark | day | system -->
```

- `dark` — dark glass, deep scene (default token values).
- `day` — light glass, pale scene, neutral `#f4f5f8`/white surfaces.
- `system` — follows `prefers-color-scheme`; implemented by re-applying the
  Day values inside `@media (prefers-color-scheme: light)`.

Offer Dark / System / Day in a picker; if a site already has a signature
theme, keep it as an extra preserved option. Persist the choice and apply
it before first paint (inline script in `<head>` reading
`localStorage["jazz-ui-theme"]`) to avoid a flash of the wrong theme.

Automatic fallbacks, no opt-in:

- `@media (prefers-reduced-transparency: reduce)` — glass tiers become
  `--jk-solid`, blur → 0.
- No `backdrop-filter` support — surfaces use their background colour,
  which is opaque enough to stay readable.

## Wallpaper scenes

The scene is the **only** place decorative gradient art is allowed
(UI rule 1): rich colour *behind* the glass, never on a control. It is pure
CSS — no image file, CSP-safe, works offline.

```html
<body class="jk-scene"> … </body>
```

Default (amber/violet, Dark):

```css
--jk-scene:
  radial-gradient(circle at 18% 12%, rgba(217,164,65,.85) 0, rgba(138,90,43,.55) 30%, transparent 58%),
  radial-gradient(circle at 86% 82%, rgba(91,58,110,.8) 0, rgba(43,33,24,.6) 46%, transparent 72%),
  linear-gradient(135deg, #3a2a1a, #171310 60%, #241a12);
```

More recipes — override `--jk-scene` per site/theme. Each is two soft
radial pools over a diagonal base; keep the base dark in Dark theme and
pale in Day theme so the opacity ladder keeps working.

```css
/* Ocean (Dark) */
--jk-scene:
  radial-gradient(circle at 15% 10%, rgba(56,189,248,.7) 0, rgba(14,116,144,.45) 32%, transparent 60%),
  radial-gradient(circle at 85% 85%, rgba(37,99,235,.65) 0, rgba(30,41,59,.55) 48%, transparent 72%),
  linear-gradient(135deg, #0c2436, #0a141f 60%, #0e2233);

/* Forest (Dark) */
--jk-scene:
  radial-gradient(circle at 18% 12%, rgba(74,222,128,.55) 0, rgba(22,101,52,.45) 32%, transparent 60%),
  radial-gradient(circle at 84% 84%, rgba(217,164,65,.5) 0, rgba(59,47,20,.5) 46%, transparent 72%),
  linear-gradient(135deg, #14261a, #0d1710 60%, #16241a);

/* Rose (Dark) */
--jk-scene:
  radial-gradient(circle at 16% 12%, rgba(251,113,133,.65) 0, rgba(159,18,57,.45) 32%, transparent 60%),
  radial-gradient(circle at 86% 82%, rgba(147,51,234,.55) 0, rgba(59,28,74,.5) 46%, transparent 72%),
  linear-gradient(135deg, #2e1420, #1a0e16 60%, #281423);

/* Mono (Dark) — near-neutral, for data-heavy tools */
--jk-scene:
  radial-gradient(circle at 18% 12%, rgba(148,163,184,.45) 0, rgba(71,85,105,.35) 34%, transparent 62%),
  radial-gradient(circle at 86% 84%, rgba(100,116,139,.4) 0, rgba(30,41,59,.45) 48%, transparent 74%),
  linear-gradient(135deg, #1e293b, #0f172a 60%, #1a2436);

/* Amber (Day) */
--jk-scene:
  radial-gradient(circle at 18% 12%, rgba(252,211,106,.9) 0, rgba(217,164,65,.45) 32%, transparent 60%),
  radial-gradient(circle at 86% 82%, rgba(196,181,253,.75) 0, rgba(251,207,232,.5) 46%, transparent 72%),
  linear-gradient(135deg, #fdf6e9, #f4f5f8 60%, #f7ead2);

/* Ocean (Day) */
--jk-scene:
  radial-gradient(circle at 15% 10%, rgba(125,211,252,.85) 0, rgba(56,189,248,.4) 34%, transparent 62%),
  radial-gradient(circle at 85% 85%, rgba(165,180,252,.7) 0, rgba(224,242,254,.5) 48%, transparent 74%),
  linear-gradient(135deg, #f0f9ff, #f4f5f8 60%, #e8f4fb);
```

Photo wallpapers are the alternative backdrop: four original 2048×1152
WebP scenes in `assets/wallpapers/` (`classical-painting.webp`,
`warm-classical.webp`, `dubai-night.webp`, `marble-glass.webp`) — see
[assets/README.md](../assets/README.md). The CSS scene above remains the
zero-weight default and the fallback while a photo loads.

Scene rules:

1. Test text over the **brightest and darkest** areas of the scene, in both
   themes. Where contrast fails, add a local `--jk-scrim` behind the text
   instead of making the card opaque.
2. Body text never sits directly on the scene or Shell tier.
3. No scene animation, no parallax, no blur animation on scroll.
4. A scene is background art, not content — it carries no information, so
   nothing is lost when reduced transparency replaces it with solid colour.
