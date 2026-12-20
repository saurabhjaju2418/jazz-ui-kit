# Page Templates

Six standalone, responsive page templates in [`templates/`](../templates).
Open any of them directly in a browser — no build step, no server, no
external assets (no fonts, CDNs or remote images).

Every template follows the same contract:

```html
<html lang="en" dir="ltr" data-theme="system" data-gem="amber">
<head>
  <link rel="stylesheet" href="../src/tokens.css">      <!-- tokens first -->
  <link rel="stylesheet" href="../src/components.css">  <!-- then components -->
  <style>/* template layout only — grids, centring, skip link */</style>
</head>
<body class="jk-scene"> <!-- wallpaper: pure CSS gradients, gem-tinted -->
```

- **Wallpaper** is the `.jk-scene` CSS gradient scene (tinted by
  `data-gem`). To use a photo instead, layer one of
  `assets/wallpapers/*.webp` under the glass and keep a solid background
  colour as the loading fallback — see
  [design-tokens.md](./design-tokens.md#wallpaper-scenes).
- **Theme + language** are restored from `localStorage`
  (`jazz-ui-theme`, `jazz-ui-gem`, `jazz-ui-lang`) by a tiny inline script.
  English is the default and is **never** auto-switched from the device
  locale; Arabic (`ar`) flips the page to RTL. See [i18n.md](./i18n.md).
- **Icons** are inline SVG, Lucide-style: 24 viewBox, 1.75 stroke,
  `currentColor`, 18px via `.jk-icon`. No emoji icons.
- **Accessibility**: skip link, landmarks, one `<h1>`, labels above fields,
  status badges only, selected state never colour alone, destructive
  actions separated, disabled buttons explain why, 48px targets, visible
  focus. See [accessibility.md](./accessibility.md).
- **Responsive**: grids collapse 4 → 2 → 1 columns, sidebars stack above
  content, action buttons stretch on narrow phones. Test at ~360px and
  wide desktop, in Dark/Day/System and with `dir="rtl"`.

## The templates

### `dashboard.html` — app dashboard
Sidebar + Shell greeting, four KPI tiles with status badges, searchable
projects table (caption, status badges, primary action bottom-inline-end),
and a Reading-tier empty state that guides the next step. Gem: sapphire.
Use for: SaaS consoles, admin panels, internal tools.

### `landing.html` — product landing
Hero with badge + one primary CTA, three feature cards, and a Reading-tier
"start in two lines" code block. Gem: amethyst.
Use for: product sites, open-source project pages, waitlists.

### `portfolio.html` — personal portfolio
Avatar hero, project cards with honest status badges (Live / Open source /
Building), Reading-tier About, contact card, and a floating Dock. Includes
a disabled résumé button that explains why (UX rule 9). Gem: amber.
Use for: personal sites, freelancer pages. Replace the sample name,
projects and email with your own.

### `login.html` — sign-in
Centred Reading-tier form: labels above fields, show/hide password toggle
with `aria-pressed`, remember-me checkbox, block primary button, and the
EN/HI/AR language picker with the no-auto-switch note. Gem: emerald.
Use for: auth pages. Wire the form `action` to your backend; add inline
errors that explain the fix (UX rule 3).

### `pricing.html` — pricing tiers
Centred hero, monthly/yearly pill toggle (selected = check + bold +
`aria-pressed`), three plan cards with the featured plan marked by badge
text + stronger border (never colour alone), and a Reading-tier FAQ.
Gem: ruby. Note in the template itself: the kit is MIT/free — the tiers
are sample content to replace.

### `settings.html` — settings
Sidebar sections, profile form on the Reading tier (Cancel before Save,
primary at inline-end), working Dark/Day/System theme pills, gem accent
overview, language picker (Arabic flips RTL live), switch/checkbox
notifications, and a separated Danger zone card (UX rule 7).
Gem: aquamarine.

## Customising a template

1. **Copy the file** into your project and fix the two stylesheet paths
   (or paste `tokens.css` + `components.css` into a `<style>` block for a
   true single-file page — see the README's single-file install).
2. **Pick one gem** (`data-gem`) and one theme default (`data-theme`).
   Don't recolour components individually.
3. **Replace sample content** — names, numbers, plans, links. Keep the
   honest status badges honest.
4. **Keep the rules**: one primary button per view in the consistent
   position, labels above fields, errors explain the fix, no cards inside
   cards, no decorative badges, no looping animation.
   ([ux-rules.md](./ux-rules.md) · [ui-rules.md](./ui-rules.md))
5. **Check before shipping**: Dark/Day/System, EN/HI/AR (RTL), keyboard
   only, 360px width, reduced motion/transparency, text contrast over the
   brightest part of the wallpaper.

## Adding a template

New templates must be standalone HTML in `templates/`, link
`../src/tokens.css` + `../src/components.css`, use the `.jk-scene`
wallpaper, contain no external assets, be responsive, and pass the
checklist above. Document it on this page and in the README table in the
same PR. See [CONTRIBUTING.md](../CONTRIBUTING.md).
