# Themes — 44 presets, picker on every website

Jazz UI Kit ships **44 themes** and one rule: **every website built with
the kit includes the ThemePicker**, so users can choose their theme on
every site — not just the demo.

| Category | Count | What it changes |
|---|---:|---|
| Gem | 14 | One jewel accent + scene tints |
| Material | 10 | Surface material: blur, opacity, radius, shadow, specular |
| Scene | 20 | Whole scene: background colours, accent, glass tint |

Dark / Day / System is a separate **mode** (`data-theme`), never mixed
into the preset. Every preset also has a readable Day adaptation.

## Drop-in (React)

```tsx
import "jazz-ui-kit/tokens.css";
import "jazz-ui-kit/themes.css";      // after tokens, before components
import "jazz-ui-kit/components.css";
import { ThemePicker } from "jazz-ui-kit";

// Settings page / nav drawer — that's it. Search, preview cards,
// category filter, localStorage persistence and live switching included.
export function Appearance() {
  return <ThemePicker defaultMode="system" locale="en" />;
}
```

- Uncontrolled by default: restores `localStorage["jazz-ui-theme-preset"]`
  and `["jazz-ui-mode"]`, applies `data-jk-theme` / `data-theme` on
  `<html>`. Controlled use: `value` / `onChange`, `mode` / `onModeChange`.
- Labels in English, Hindi and Arabic (`locale="en" | "hi" | "ar"`);
  theme names stay as proper nouns. Arabic mirrors via logical CSS.
- Selected state is check + bold + ring, never colour alone. 48px targets,
  visible focus ring, empty search state explains the next step.
- Apply the saved theme before first paint to avoid a flash:

```html
<script>
  try {
    var t = localStorage.getItem("jazz-ui-theme-preset");
    var m = localStorage.getItem("jazz-ui-mode");
    if (t) document.documentElement.dataset.jkTheme = t;
    if (m) document.documentElement.dataset.theme = m;
  } catch (e) {}
</script>
```

## Vanilla / single-file HTML

Link the three CSS files in order, set the attributes, and build the
gallery with `jk-theme-gallery` / `jk-theme-card` classes (the demo's
`#themes` section is a working vanilla twin of `<ThemePicker />`):

```html
<link rel="stylesheet" href="../src/tokens.css">
<link rel="stylesheet" href="../src/themes.css">
<link rel="stylesheet" href="../src/components.css">
<html lang="en" dir="ltr" data-theme="system" data-jk-theme="sapphire">
```

Legacy `data-gem="…"` (14 gems) still works; if both `data-gem` and
`data-jk-theme` are set, `data-jk-theme` wins.

## The 44 themes

### Gem (14)

`amber` (default) · `ruby` · `emerald` · `sapphire` · `amethyst` ·
`topaz` · `aquamarine` · `rose` (rose quartz) · `onyx` · `pearl` ·
`rubellite` · `peridot` · `tourmaline` · `diamond`

The earlier reel set — Sapphire, Emerald, Rubellite, Topaz, Amethyst,
Aquamarine, Peridot, Tourmaline, Onyx, Diamond — is fully included;
amber, ruby, rose and pearl from the kit's first release are kept.

### Material (10)

`neumorphic` · `skeuomorphic` · `material-dark` · `soft` · `frosted` ·
`chrome` · `acrylic` · `clay` · `glossy` · `iridescent`

These change the material itself: neumorphic/clay are opaque with dual
or chunky inner shadows and no blur; frosted/acrylic push blur to
24–30px; chrome/glossy raise the specular edge; iridescent adds a
rainbow sheen scene. Neumorphic and clay are designed for Day;
material-dark for Dark; the rest work in both.

### Scene (20)

`liquid-glass` · `classical-painting` · `dubai-night` · `marble` ·
`sunset` · `ocean` · `forest` · `rose-gold` · `midnight` · `arctic` ·
`desert` · `neon-cyber` · `pastel` · `mono` · `royal` · `coffee` ·
`mint` · `lavender` · `coral` · `indigo`

`liquid-glass`, `classical-painting`, `dubai-night`, `marble` and
`amber`/`sapphire` pair with the bundled original wallpapers in
`assets/wallpapers/`; the rest are pure CSS scenes (strict-CSP safe).
Arctic, pastel, mono, mint and lavender are light scenes designed for
Day; midnight, dubai-night, classical-painting, royal and neon-cyber
are dark scenes. Neon Cyber is optional and still one accent only —
no neon glow on controls.

Machine-readable registry (id, name, category, accent, recommended
mode, description, wallpaper): `src/themes.ts` (`JAZZ_THEMES`,
`applyJazzTheme()`) and `ai/component-index.json` (`themes`).

## Contrast notes

- Every preset's accent vs its `--jk-accent-contrast` (button text)
  measures **≥ 4.5:1**; Day accents are darkened one step so links and
  buttons stay ≥ 4.5:1 on white glass. Verified by script over all 44.
- Text never sits on the Shell tier; Card/Reading opacity keeps body
  text ≥ 4.5:1 over the scene. Over a photo wallpaper, check the
  brightest and darkest areas and add a local `--jk-scrim` if needed.
- `prefers-reduced-transparency` falls back to solid surfaces in every
  theme; `prefers-reduced-motion` disables card hover lift.
- Keep one accent at a time: a theme changes the accent, it does not
  add a second one. Status colours (success/danger/warning/info) stay
  semantic in all 44 themes.
