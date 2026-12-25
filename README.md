<div align="center">

# Jazz UI Kit

### Liquid-glass design system for the web — 182 components, 44 themes, 22 languages, one AI command

**React + TypeScript and vanilla CSS · zero runtime dependencies · accessible by default**

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](./LICENSE)
[![Version](https://img.shields.io/badge/version-1.4.0-blue.svg)](./package.json)
[![Components](https://img.shields.io/badge/components-182-8b5cf6.svg)](#component-inventory-182-implemented)
[![Themes](https://img.shields.io/badge/themes-44-9333ea.svg)](#themes)
[![Icons](https://img.shields.io/badge/icons-160%20original-0ea5e9.svg)](#icons)
[![i18n](https://img.shields.io/badge/i18n-22%20languages%20(RTL)-f59e0b.svg)](#internationalisation)
[![React](https://img.shields.io/badge/React-%3E%3D18-61dafb.svg?logo=react&logoColor=white)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-ready-3178c6.svg?logo=typescript&logoColor=white)](#quick-start)
[![Zero dependencies](https://img.shields.io/badge/runtime%20dependencies-0-brightgreen.svg)](#quick-start)
[![Accessibility](https://img.shields.io/badge/a11y-WCAG%202.2%20AA%20target-005a9c.svg)](./docs/accessibility.md)

[**Live demo**](https://jazz-ui-kit.pages.dev/) ·
[**GitHub Pages mirror**](https://saurabhjaju2418.github.io/jazz-ui-kit/) ·
[**Repository**](https://github.com/saurabhjaju2418/jazz-ui-kit) ·
[**Component catalogue**](./demo/catalogue.html) ·
[**AI skill `/jazz-glass`**](#use-with-ai-coding-agents-claude-code--codex--cursor--vs-code)

![Jazz UI Kit liquid-glass demo](demo/screenshots/desktop.png)

*Demo and templates use clearly labelled dummy/sample data.*

</div>

> **Shell = atmosphere · Card = information · Reading = focus.**
> Text never sits directly on the Shell tier.

Jazz UI Kit is one design system for every website: a transparent liquid-glass
shell over a rich wallpaper, readable cards, a near-opaque Reading tier for
long text and forms, hairline borders, a specular top edge, soft shadows,
**one accent per site**, and neon never. It ships as React + TypeScript
components **and** plain CSS classes, so the same look works in a Vite app, a
server-rendered page, and a single self-contained HTML file.

## New here? Plain-English guide (no coding knowledge needed first)

**What is this for?** Jazz UI Kit is a ready-made box of website building
blocks — buttons, cards, forms, tables, menus and more — that already look
beautiful together, like frosted glass over a painting. Instead of designing
every button from zero, you pick a ready block and put it in your website.

**Who should use it?** Anyone making a website or app: a student making a
portfolio, a shop owner making a page, a developer making a dashboard, or a
non-technical person asking an AI tool or a developer to build the site.
You do **not** need to understand all 182 components. Start with one.

**Step by step — copy one component (example: a login button)**

1. Open the live demo: https://jazz-ui-kit.pages.dev/ (or the `demo/` folder).
2. Scroll to **Component gallery** and find the block you like, for example a
   button, a card or a login form. Tap it, type in it, resize your phone —
   everything you see is a working example, not a picture.
3. Under that block you will see four buttons:
   - **Copy HTML** — use this for a normal web page (`.html` file). Paste the
     copied code where you want the block to appear.
   - **Copy React** — use this only if your project is a React app. Paste it
     into a React component file (`.tsx` / `.jsx`).
   - **Copy CSS** — this is the "look" (colours, glass, spacing). Paste it
     into your stylesheet (`.css` file), or press **Download CSS** to get it
     as a ready file and link that file from your page.
   Simple rule: **HTML = the block itself, CSS = how it looks, React = the
   same block for React apps.** A block needs its CSS once; after that you can
   copy the HTML many times.
4. Change the words inside the copied code (for example `Login` to
   `Order now`). Keep the class names (words starting with `jk-`) as they are —
   they connect the block to its look.
5. Want a different colour mood? Pick one of the 44 themes and Dark / Day /
   System at the top of the demo first, then copy — the copied CSS follows
   your chosen theme. One theme per website keeps it calm and readable.
6. Want another language? The kit speaks 22 languages (including Hindi,
   Marathi and right-to-left Arabic/Urdu). English is the default; the
   visitor picks their own mother tongue — the kit never switches by itself.

**Background, in simple words:** the colourful painting sits *behind*
everything. Blocks float above it on frosted glass, and long text sits on a
more solid "reading" card, so words stay easy to read. The painting is
decoration only — your text never sits directly on it.

**Privacy:** browsing the demo and copying components uploads nothing. Copy
buttons only put text on your own clipboard, and Download CSS only saves a
file to your own device. There is no account, no tracking and no paid service.

**Example journey:** "I need a login page for my shop." → Open the demo →
find a login variant you like → press **Copy HTML** and paste it into
`login.html` → press **Download CSS** once and link the file → change the
heading to your shop name. Done — glass look, phone-friendly, no design work.

---

## Features

| Feature | What's included |
|---|---|
| Components | **182 implemented** — 111 core + 52 variants + 2 aurora + 7 animated logins + 10 agent flow |
| Icons | **160 original** SVG icons, 24×24, 1.75px stroke |
| Themes | **44 themes** — 14 gem, 10 material, 20 scene; ThemePicker on every website |
| Modes | Dark / Day / System, preserved user choice |
| Languages | **22 languages**, Arabic/Urdu RTL, English default, mother-tongue picker |
| Tables | DataGrid: sort, search, filters, pagination, column visibility, CSV export |
| Sample media | Original generated 12s sample video (poster + captions) and sample audio in the live demo — play/pause/seek/volume, no autoplay |
| Templates | Dashboard, landing, portfolio, login, pricing, settings — dummy data |
| Pick what you need | Catalogue copy buttons, selected bundle, `jazz-pick` script, tree-shaking |
| AI skill | `/jazz-glass` for Claude Code, Codex and Cursor |
| Security | Safe URL allowlist, XSS guards, hardened installer, [SECURITY.md](./SECURITY.md) |
| Responsive | Verified 320px–1440px, RTL, 200% text, 48px tap targets |
| Cost | Zero runtime dependencies, no CDN, no paid fonts or icon packs |

## Why

- **One system, every site** — portfolio, dashboard, landing page, PWA.
- **Zero spend, zero lock-in** — no paid fonts, icon packs or CDNs.
  Everything is original code, CSS gradients and local artwork.
- **44 themes, picker on every site** — 14 gem, 10 material, 20 scene,
  with a drop-in `<ThemePicker />` (search, preview cards, persistence)
  so users choose their theme on every website. See
  [docs/themes.md](./docs/themes.md).
- **DataGrid table** — sort, global search, column filters, pagination +
  page size, row selection, column visibility, CSV export, loading/empty
  states, sticky header, mobile card mode, `aria-sort`.
- **Variant pack (52)** — simple, animated, dummy-data-ready variants for
  login (split/glass/OTP/social/magic-link/biometric/minimal/animated),
  theme pickers (list/dock/floating/preview/switcher), dashboard widgets,
  header, footer, sidebar, navbar, breadcrumbs + animation presets.
  See [docs/variants.md](./docs/variants.md).
- **Honest status** — 182 components are implemented in `src/` (111 core in
  `src/components.tsx` + 52 variants in `src/variants.tsx`, React + `jk-*`
  CSS classes; Glass* aliases not counted). Nothing is dressed up as
  shipped when it is not.
- **Rules baked in, not bolted on** — 10 UX rules and 7 UI rules
  ([docs/ux-rules.md](./docs/ux-rules.md), [docs/ui-rules.md](./docs/ui-rules.md))
  are encoded in the components themselves: labels above fields, errors that
  explain the fix, disabled buttons that say why, selected states that are
  never colour alone.
- **No language barrier** — a full i18n library (`createI18n`, `t()`,
  plurals, `Intl` formatting, lazy locale JSON, React `useI18n`, vanilla JS)
  with core strings in **22 languages** including Arabic/Urdu RTL. English
  by default; the kit never auto-switches language from the device locale.
  See [docs/i18n.md](./docs/i18n.md).

## Use it with your AI coding agent

This repo ships an AI skill, so Claude Code, Codex and Cursor build with the
same components, themes and rules:

```bash
bash ai/install.sh /path/to/your-project
```

Then: Claude Code `/jazz-glass dashboard banao Sapphire theme me` ·
Cursor `/use-jazz-glass` · Codex reads `AGENTS.md` automatically.
Skill: [`ai/SKILL.md`](./ai/SKILL.md) (`jazz-liquid-glass`) · full guide:
[Use with AI coding agents](#use-with-ai-coding-agents-claude-code--codex--cursor--vs-code).

Live demo (dummy/sample data): https://jazz-ui-kit.pages.dev/ · GitHub Pages mirror: https://saurabhjaju2418.github.io/jazz-ui-kit/

## Quick start

> **Status, honestly:** Jazz UI Kit is **not published to npm yet**. Until it
> is, install it from this repository — copy it, vendor it, or use a local
> `file:` dependency. The import paths below are the ones declared in
> `package.json` (`exports`), so they will keep working unchanged if/when it
> is published.

### React + TypeScript

```bash
# from a checkout of this repo, inside your app:
npm install ../jazz-ui-kit          # local folder / file: dependency
# or, once published:
# npm install jazz-ui-kit
```

```tsx
// main.tsx — load order matters: tokens, themes, then components
import "jazz-ui-kit/tokens.css";
import "jazz-ui-kit/themes.css";
import "jazz-ui-kit/components.css";
import { Button, Card, Input, ThemePicker } from "jazz-ui-kit";
```

React ≥ 18 is a peer dependency. There are no other runtime dependencies.

Set the mode and the theme preset on `<html>`, and ship the picker so
users can change it on every website:

```html
<html lang="en" dir="ltr" data-theme="system" data-jk-theme="liquid-glass">
```

```tsx
<ThemePicker defaultMode="system" locale="en" />
```

One theme = one accent at a time (see [Themes](#themes)). The older
`--lg-*` token names from liquid-glass-ui are kept as aliases in
`tokens.css`, so existing markup keeps working.

### Vanilla HTML + CSS (no build step)

Copy `src/tokens.css`, `src/themes.css` and `src/components.css` next to
your page, then:

```html
<link rel="stylesheet" href="src/tokens.css">
<link rel="stylesheet" href="src/themes.css">
<link rel="stylesheet" href="src/components.css">

<body class="jk-scene">
  <section class="jk-shell">
    <div class="jk-card">
      <h1>Governed tools. Human approval.</h1>
      <span class="jk-pill">MCP</span>
      <button class="jk-button jk-button--primary" type="button">View my work</button>
    </div>
  </section>
</body>
```

Every React component has a matching `jk-*` CSS class, so vanilla pages and
React pages look and behave the same. Class names are listed per component
in [docs/components.md](./docs/components.md).

### Single-file HTML

For a page that must be one file (no external requests at all — strict CSP,
offline, email-safe previews, portfolio variants):

1. Paste the contents of `src/tokens.css` into a `<style>` block in `<head>`.
2. Paste the contents of `src/components.css` into the same (or a second)
   `<style>` block, **after** the tokens.
3. Use the `jk-*` classes in the body, starting with `class="jk-scene"` on
   `<body>` for the wallpaper.

No fonts, images or scripts are fetched: the wallpaper is pure CSS
gradients, icons are inline SVG, and the type stack is the system stack.
That also keeps a `connect-src 'self'` CSP untouched.

## Usage

### React

```tsx
import { Shell, Card, Reading, Button, Input, Badge } from "jazz-ui-kit";

export function Hero() {
  return (
    <Shell>
      <Card>
        <Badge tone="success">Live</Badge>
        <h1>Enterprise MCP Gateway</h1>
        <p>Governed tools, human approval, full audit trail.</p>
        <Button variant="primary">View my work</Button>
        <Button disabled disabledReason="Add a project first">
          Publish
        </Button>
      </Card>

      <Reading>
        <Input
          label="Email"
          type="email"
          autoComplete="email"
          error="Enter a valid email like name@example.com"
        />
      </Reading>
    </Shell>
  );
}
```

Notes that are rules, not suggestions:

- Long text, forms and approve/reject decisions go on the **Reading** tier
  (`<Reading>` / `.jk-reading`), never directly on the Shell.
- A disabled button must say why (`disabledReason` is rendered and linked
  with `aria-describedby`).
- An error message explains the fix, not just the failure.

### Vanilla

```html
<div class="jk-reading">
  <div class="jk-field">
    <label for="email">Email</label>
    <input class="jk-input" id="email" type="email" autocomplete="email"
           aria-invalid="true" aria-describedby="email-error">
    <p class="jk-error" id="email-error">
      Enter a valid email like name@example.com
    </p>
  </div>
  <button class="jk-button jk-button--primary" type="submit">Continue</button>
</div>
```

## Pick what you need

Take only the components your site needs — not the whole kit:

- **Catalogue:** open [`demo/catalogue.html`](demo/catalogue.html), search/filter
  by category, tick components, copy import / JSX / HTML snippets, or download
  a selected-components bundle (.zip, built in your browser).
- **Pick script:** `node scripts/pick.mjs Button Card ThemePicker --out ./src/jazz-ui`
  copies only those components' source, their CSS subset and the shared
  modules they use. `--list --search table` to browse, `--category Forms`
  for a whole category, `--dry-run` to preview. It refuses to overwrite
  without `--force`.
- **Tree-shaking:** named imports (`import { Button } from "jazz-ui-kit"`)
  with `"sideEffects": ["**/*.css"]` — bundlers drop everything unused.

Full guide: [`docs/pick-what-you-need.md`](docs/pick-what-you-need.md).

## Component inventory (182 implemented)

**How to read the Status column — this is the honest part:**

- **✅ Implemented** — in `src/`: a React export from `src/index.ts`
  (components in `src/components.tsx`) with matching `jk-*` CSS classes in
  `src/components.css` / `src/variants.css` for vanilla use. 182 exported
  component functions (111 core + 52 variants + 2 aurora + 7 animated logins + 10 agent flow),

  plus 9 `Glass*` aliases (`GlassShell`, `GlassCard`, `GlassButton`, …)
  for liquid-glass-ui compatibility — aliases are **not** counted.
- The previously documented-only patterns (password, OTP, date/time,
  quantity stepper, validation summary, carousel, calendar, skip link,
  link, button group) are now real implemented components below.

| # | Component | Category | Status |
|---|-----------|----------|--------|
| 1 | Scene | Layout | ✅ Implemented |
| 2 | Container | Layout | ✅ Implemented |
| 3 | Shell | Layout | ✅ Implemented |
| 4 | Card | Layout | ✅ Implemented |
| 5 | Reading | Layout | ✅ Implemented |
| 6 | Divider | Layout | ✅ Implemented |
| 7 | Kbd | Data | ✅ Implemented |
| 8 | Nav | Navigation | ✅ Implemented |
| 9 | Sidebar | Navigation | ✅ Implemented |
| 10 | Dock | Navigation | ✅ Implemented |
| 11 | Hero | Layout | ✅ Implemented |
| 12 | Footer | Layout | ✅ Implemented |
| 13 | Button | Action | ✅ Implemented |
| 14 | IconButton | Action | ✅ Implemented |
| 15 | Pill | Action | ✅ Implemented |
| 16 | Badge | Feedback | ✅ Implemented |
| 17 | Chip | Action | ✅ Implemented |
| 18 | Avatar | Data | ✅ Implemented |
| 19 | AvatarGroup | Data | ✅ Implemented |
| 20 | Field | Form | ✅ Implemented |
| 21 | Input | Form | ✅ Implemented |
| 22 | Textarea | Form | ✅ Implemented |
| 23 | Select | Form | ✅ Implemented |
| 24 | Checkbox | Form | ✅ Implemented |
| 25 | Radio | Form | ✅ Implemented |
| 26 | Switch | Form | ✅ Implemented |
| 27 | Slider | Form | ✅ Implemented |
| 28 | SearchInput | Form | ✅ Implemented |
| 29 | SegmentedControl | Form | ✅ Implemented |
| 30 | ThemeSwitch | Foundation | ✅ Implemented |
| 31 | GemPicker | Foundation | ✅ Implemented |
| 32 | LanguagePicker | Foundation | ✅ Implemented |
| 33 | FileUpload | Form | ✅ Implemented |
| 34 | Rating | Form | ✅ Implemented |
| 35 | Table | Data | ✅ Implemented |
| 36 | Stat | Data | ✅ Implemented |
| 37 | ChartBars | Data | ✅ Implemented |
| 38 | DonutChart | Data | ✅ Implemented |
| 39 | List | Data | ✅ Implemented |
| 40 | Timeline | Data | ✅ Implemented |
| 41 | KanbanCard | Data | ✅ Implemented |
| 42 | KanbanColumn | Data | ✅ Implemented |
| 43 | KanbanBoard | Data | ✅ Implemented |
| 44 | PricingCard | Data | ✅ Implemented |
| 45 | CalendarChip | Data | ✅ Implemented |
| 46 | Breadcrumb | Navigation | ✅ Implemented |
| 47 | Pagination | Navigation | ✅ Implemented |
| 48 | Stepper | Navigation | ✅ Implemented |
| 49 | Tabs | Navigation | ✅ Implemented |
| 50 | Accordion | Data | ✅ Implemented |
| 51 | Modal | Overlay | ✅ Implemented |
| 52 | Drawer | Overlay | ✅ Implemented |
| 53 | Toast | Feedback | ✅ Implemented |
| 54 | Alert | Feedback | ✅ Implemented |
| 55 | Progress | Feedback | ✅ Implemented |
| 56 | Skeleton | Feedback | ✅ Implemented |
| 57 | Spinner | Feedback | ✅ Implemented |
| 58 | EmptyState | Feedback | ✅ Implemented |
| 59 | Tooltip | Overlay | ✅ Implemented |
| 60 | Popover | Overlay | ✅ Implemented |
| 61 | Menu | Navigation | ✅ Implemented |
| 62 | CommandPalette | Overlay | ✅ Implemented |
| 63 | SkipLink | Navigation | ✅ Implemented |
| 64 | TextLink | Action | ✅ Implemented |
| 65 | ButtonGroup | Action | ✅ Implemented |
| 66 | PasswordInput | Form | ✅ Implemented |
| 67 | OtpInput | Form | ✅ Implemented |
| 68 | DateInput | Form | ✅ Implemented |
| 69 | TimeInput | Form | ✅ Implemented |
| 70 | QuantityStepper | Form | ✅ Implemented |
| 71 | ValidationSummary | Form | ✅ Implemented |
| 72 | Carousel | Media | ✅ Implemented |
| 73 | Calendar | Data | ✅ Implemented |
| 74 | DataGrid | Data | ✅ Implemented |
| 75 | FileManager | Data | ✅ Implemented |
| 76 | ChatThread | Data | ✅ Implemented |
| 77 | VideoPlayer | Media | ✅ Implemented |
| 78 | AudioPlayer | Media | ✅ Implemented |
| 79 | MapPlaceholder | Data | ✅ Implemented |
| 80 | CodeBlock | Data | ✅ Implemented |
| 81 | DiffViewer | Data | ✅ Implemented |
| 82 | TreeView | Data | ✅ Implemented |
| 83 | SplitPane | Layout | ✅ Implemented |
| 84 | ResizablePanel | Layout | ✅ Implemented |
| 85 | ContextMenu | Navigation | ✅ Implemented |
| 86 | Combobox | Form | ✅ Implemented |
| 87 | MultiSelect | Form | ✅ Implemented |
| 88 | TagInput | Form | ✅ Implemented |
| 89 | ColorPicker | Form | ✅ Implemented |
| 90 | DualRangeSlider | Form | ✅ Implemented |
| 91 | Countdown | Feedback | ✅ Implemented |
| 92 | Marquee | Media | ✅ Implemented |
| 93 | Testimonial | Media | ✅ Implemented |
| 94 | Faq | Media | ✅ Implemented |
| 95 | NewsletterForm | Form | ✅ Implemented |
| 96 | AuthForm | Form | ✅ Implemented |
| 97 | CheckoutForm | Form | ✅ Implemented |
| 98 | Invoice | Data | ✅ Implemented |
| 99 | ProfileCard | Data | ✅ Implemented |
| 100 | NotificationCenter | Data | ✅ Implemented |
| 101 | ActivityFeed | Data | ✅ Implemented |
| 102 | Leaderboard | Data | ✅ Implemented |
| 103 | WeatherWidget | Data | ✅ Implemented |
| 104 | MusicCard | Media | ✅ Implemented |
| 105 | Banner | Layout | ✅ Implemented |
| 106 | CookieConsent | Action | ✅ Implemented |
| 107 | BackToTop | Navigation | ✅ Implemented |
| 108 | ScrollProgress | Navigation | ✅ Implemented |
| 109 | ImageGallery | Media | ✅ Implemented |
| 110 | Lightbox | Overlay | ✅ Implemented |
| 111 | ThemePicker | Foundation | ✅ Implemented |
| 112 | Reveal | Animation variant | ✅ Implemented |
| 113 | Stagger | Animation variant | ✅ Implemented |
| 114 | HoverLift | Animation variant | ✅ Implemented |
| 115 | PageTransition | Animation variant | ✅ Implemented |
| 116 | AnimatedBackground | Animation variant | ✅ Implemented |
| 117 | LoginSplit | Login variant | ✅ Implemented |
| 118 | LoginGlassCard | Login variant | ✅ Implemented |
| 119 | LoginOtp | Login variant | ✅ Implemented |
| 120 | LoginSocial | Login variant | ✅ Implemented |
| 121 | LoginMagicLink | Login variant | ✅ Implemented |
| 122 | LoginBiometric | Login variant | ✅ Implemented |
| 123 | LoginMinimal | Login variant | ✅ Implemented |
| 124 | LoginAnimated | Login variant | ✅ Implemented |
| 125 | ThemePickerList | Themes variant | ✅ Implemented |
| 126 | ThemePickerDock | Themes variant | ✅ Implemented |
| 127 | ThemePickerFloating | Themes variant | ✅ Implemented |
| 128 | ThemePreviewCard | Themes variant | ✅ Implemented |
| 129 | ThemeSwitcherBar | Themes variant | ✅ Implemented |
| 130 | StatCard | Dashboard variant | ✅ Implemented |
| 131 | KpiCard | Dashboard variant | ✅ Implemented |
| 132 | ChartWidget | Dashboard variant | ✅ Implemented |
| 133 | ActivityWidget | Dashboard variant | ✅ Implemented |
| 134 | TableWidget | Dashboard variant | ✅ Implemented |
| 135 | MapWidget | Dashboard variant | ✅ Implemented |
| 136 | CalendarWidget | Dashboard variant | ✅ Implemented |
| 137 | ProgressWidget | Dashboard variant | ✅ Implemented |
| 138 | QuickActions | Dashboard variant | ✅ Implemented |
| 139 | HeaderSimple | Header variant | ✅ Implemented |
| 140 | HeaderGlass | Header variant | ✅ Implemented |
| 141 | HeaderCentered | Header variant | ✅ Implemented |
| 142 | HeaderWithSearch | Header variant | ✅ Implemented |
| 143 | HeaderAnnouncement | Header variant | ✅ Implemented |
| 144 | FooterSimple | Footer variant | ✅ Implemented |
| 145 | FooterColumns | Footer variant | ✅ Implemented |
| 146 | FooterGlass | Footer variant | ✅ Implemented |
| 147 | FooterNewsletter | Footer variant | ✅ Implemented |
| 148 | FooterMinimal | Footer variant | ✅ Implemented |
| 149 | SidebarCollapsed | Sidebar variant | ✅ Implemented |
| 150 | SidebarFloating | Sidebar variant | ✅ Implemented |
| 151 | SidebarGlass | Sidebar variant | ✅ Implemented |
| 152 | SidebarTree | Sidebar variant | ✅ Implemented |
| 153 | SidebarProfile | Sidebar variant | ✅ Implemented |
| 154 | NavbarPill | Navbar variant | ✅ Implemented |
| 155 | NavbarGlass | Navbar variant | ✅ Implemented |
| 156 | NavbarMegaMenu | Navbar variant | ✅ Implemented |
| 157 | NavbarMobileDrawer | Navbar variant | ✅ Implemented |
| 158 | BottomNav | Navbar variant | ✅ Implemented |
| 159 | BreadcrumbPill | Breadcrumbs variant | ✅ Implemented |
| 160 | BreadcrumbGlass | Breadcrumbs variant | ✅ Implemented |
| 161 | BreadcrumbDropdown | Breadcrumbs variant | ✅ Implemented |
| 162 | BreadcrumbSteps | Breadcrumbs variant | ✅ Implemented |
| 163 | BreadcrumbBack | Breadcrumbs variant | ✅ Implemented |
| 164 | AuroraBackground | Aurora login | ✅ Implemented |
| 165 | AuroraLogin | Aurora login | ✅ Implemented |
| 166 | OtpFingerprintLogin | Animated login | ✅ Implemented |
| 167 | PasswordMorphLogin | Animated login | ✅ Implemented |
| 168 | TorchHaloLogin | Animated login | ✅ Implemented |
| 169 | LampPullLogin | Animated login | ✅ Implemented |
| 170 | GlassParallaxLogin | Animated login | ✅ Implemented |
| 171 | WaveLabelLogin | Animated login | ✅ Implemented |
| 172 | ElectricBorderLogin | Animated login | ✅ Implemented |
| 173 | AgentFlowCanvas | Agent flow | ✅ Implemented |
| 174 | StagePill | Agent flow | ✅ Implemented |
| 175 | AgentGroupCard | Agent flow | ✅ Implemented |
| 176 | KnowledgePanel | Agent flow | ✅ Implemented |
| 177 | StyleMeter | Agent flow | ✅ Implemented |
| 178 | EditorTimeline | Agent flow | ✅ Implemented |
| 179 | ApprovalCard | Agent flow | ✅ Implemented |
| 180 | UploadRail | Agent flow | ✅ Implemented |
| 181 | StatusTerminal | Agent flow | ✅ Implemented |
| 182 | PauseGuardrails | Agent flow | ✅ Implemented |

Full catalogue with markup, states and ARIA for every row:
[docs/components.md](./docs/components.md).

## Animated Login pack

Seven sign-in animations where motion carries meaning — OTP fingerprint
draw, password strength + morphing button, legible torch halo, lamp-pull
theme flip, glass parallax success, wave floating labels and an electric
embossed border (plus Aurora Login). Dummy demo passwords are labelled;
real apps authenticate server-side. See
[docs/login-animations.md](./docs/login-animations.md) and the
[live demo section](https://jazz-ui-kit.pages.dev/demo/#login-animations).

## Icons

- **160 original line icons** ship in [`icons/`](./icons) (`icons.json`
  catalogue + `icons.js` browser build, `JazzIcons.render("home")`),
  Lucide-style: `viewBox="0 0 24 24"`, `stroke-width="1.75"`,
  `fill="none"`, `stroke="currentColor"`, round caps/joins, sized
  **16–20px** (24px only for large touch targets). No third-party icon
  paths are copied. In React, pass any icon node to components; `.jk-icon`
  sizes it (18px / 1.75).
- **No emoji as UI icons**, ever. Emoji are content, not interface.
- Icons are decorative by default (`aria-hidden="true"`); an icon-only
  button gets an `aria-label` that names the action ("Close dialog"), and
  the icon itself stays hidden from assistive tech.
- No icon font, no sprite request, no external asset — inline the SVG.
  If you bring your own paths, keep them original or MIT/ISC-licensed and
  keep the licence notice.
- Directional icons (arrows, chevrons, "back") must flip in RTL:
  `[dir="rtl"] .icon--directional { transform: scaleX(-1); }`.

## Wallpapers

Two ways to get the liquid-glass backdrop, both local — no hotlinking:

**1. CSS scene (default, zero image weight).** Pure CSS gradients tinted by
the chosen gem. This is the one place decorative gradient art is allowed
(see UI rule 1): background atmosphere behind glass, never decoration on a
control.

```html
<body class="jk-scene"> … </body>
```

Re-skin it per site by overriding `--jk-scene` (recipes in
[docs/design-tokens.md](./docs/design-tokens.md#wallpaper-scenes)), or just
change `data-gem` and the scene tints follow the accent.

**2. Photo wallpapers.** Four original 2048×1152 WebP scenes ship in
[`assets/wallpapers/`](./assets/wallpapers) — `classical-painting.webp`
(default hero), `warm-classical.webp`, `dubai-night.webp`,
`marble-glass.webp`:

```css
.hero { background: url("assets/wallpapers/classical-painting.webp") center / cover no-repeat; }
```

Rules either way: text never sits directly on the wallpaper/scene — it goes
on Card or Reading glass; test contrast over the **brightest and darkest**
areas; add a local scrim (`--jk-scrim`) where contrast fails instead of
making cards opaque; blur containers, not list items (max ~6–8 backdrop
layers per screen); never animate blur during scroll; wallpapers are
decorative (`aria-hidden` / empty `alt`), never bake text into them, and
pair photo scenes with a solid background colour so the page is readable
before the image loads. Detail: [assets/README.md](./assets/README.md).

## Themes

**44 themes** — 14 gem, 10 material, 20 scene — plus a separate
Dark / Day / System **mode**. **Every website built with the kit ships
the ThemePicker** so users can select their theme on every site:

```html
<html data-theme="system" data-jk-theme="liquid-glass">
<!-- mode: dark | day | system · preset: any of the 44 ids -->
```

```tsx
import { ThemePicker } from "jazz-ui-kit";
<ThemePicker defaultMode="system" locale="en" />
```

- **Gem (14):** amber, ruby, emerald, sapphire, amethyst, topaz,
  aquamarine, rose, onyx, pearl, rubellite, peridot, tourmaline, diamond.
- **Material (10):** neumorphic, skeuomorphic, material-dark, soft,
  frosted, chrome, acrylic, clay, glossy, iridescent.
- **Scene (20):** liquid-glass, classical-painting, dubai-night, marble,
  sunset, ocean, forest, rose-gold, midnight, arctic, desert,
  neon-cyber, pastel, mono, royal, coffee, mint, lavender, coral, indigo.
- The picker has preview cards, search, category filter, EN/HI/AR labels
  and localStorage persistence (`jazz-ui-theme-preset`, `jazz-ui-mode`);
  apply the saved choice before first paint to avoid a flash. If your
  site already has a signature theme, keep it as an additional preserved
  option — never silently replace a user's existing theme.
- Legacy `data-gem` (14 gems) still works; `data-jk-theme` wins if both
  are set. Every accent/contrast pair measures ≥ 4.5:1, Day included.
- `prefers-reduced-transparency` automatically falls back to solid surfaces;
  `prefers-reduced-motion` disables entry animation. No opt-in needed.

Full list, drop-in recipes and contrast notes:
[docs/themes.md](./docs/themes.md).

## Internationalisation

- Ships an **i18n library**: `createI18n()` + `t()` with interpolation,
  `Intl.PluralRules` pluralization, number/date/currency/relative-time/list
  formatting, missing-key fallback (locale → English → key), persisted
  choice, lazy `locales/<code>.json` loading, React `I18nProvider`/`useI18n`,
  and a vanilla `src/i18n.vanilla.js` build.
- Core UI strings (48 keys) in **22 languages**: English (default), हिन्दी,
  العربية + اردو (RTL), मराठी, தமிழ், తెలుగు, বাংলা, മലയാളം, ಕನ್ನಡ,
  ગુજરાતી, ਪੰਜਾਬੀ, Español, Français, Deutsch, Português, 日本語, 한국어,
  简体中文, Русский, Italiano, Türkçe — see [docs/i18n.md](./docs/i18n.md).
- **English is always the default. Never auto-switch** from
  `navigator.language` or device locale; the user picks their mother tongue
  from a language picker, and that choice is persisted.
- Arabic/Urdu set `dir="rtl"`; components use CSS logical properties
  (`margin-inline-start`, `inset-inline-end`, …) so layout mirrors correctly
  with no extra stylesheet.
- Numbers, dates and currency go through `Intl.*` with the **chosen**
  language, not the device locale.

## Templates

Six standalone, responsive page templates in [`templates/`](./templates) —
no external assets, they link `../src/tokens.css` + `../src/components.css`
and use the wallpaper scene:

| Template | Use it for |
|---|---|
| [`templates/dashboard.html`](./templates/dashboard.html) | App dashboard with nav, KPI tiles, table |
| [`templates/landing.html`](./templates/landing.html) | Product landing page with hero + features |
| [`templates/portfolio.html`](./templates/portfolio.html) | Personal portfolio with projects + dock |
| [`templates/login.html`](./templates/login.html) | Sign-in form on the Reading tier |
| [`templates/pricing.html`](./templates/pricing.html) | Pricing tiers with a highlighted plan |
| [`templates/settings.html`](./templates/settings.html) | Settings with language/theme pickers |

Details and customisation notes: [docs/templates.md](./docs/templates.md).

## Documentation

| Doc | What |
|---|---|
| [docs/themes.md](./docs/themes.md) | All 44 themes, ThemePicker drop-in, contrast notes |
| [docs/design-tokens.md](./docs/design-tokens.md) | Every token: opacity ladder, blur, radius, spacing, motion, accents, wallpaper scenes |
| [docs/ux-rules.md](./docs/ux-rules.md) | The 10 UX rules, with do/don't for each |
| [docs/ui-rules.md](./docs/ui-rules.md) | The 7 UI design rules, with do/don't for each |
| [docs/accessibility.md](./docs/accessibility.md) | Contrast, focus, keyboard, ARIA, reduced motion/transparency |
| [docs/i18n.md](./docs/i18n.md) | i18n library: 22 languages, RTL, plurals, Intl formatting, React hook, vanilla JS |
| [docs/components.md](./docs/components.md) | Full 182-component catalogue |
| [docs/templates.md](./docs/templates.md) | The six page templates |
| [CONTRIBUTING.md](./CONTRIBUTING.md) | How to contribute, and the rules a PR must pass |

## Use with AI coding agents (Claude Code / Codex / Cursor / VS Code)

The [`ai/`](./ai/README.md) pack teaches coding agents to build with this
kit — same components, tokens and rules, no reinventing:

| Tool | File | Activate |
|---|---|---|
| Claude Code skill | `ai/SKILL.md` | Skill `jazz-liquid-glass`, auto on UI work |
| Claude Code command | `ai/.claude/commands/jazz-glass.md` | `/jazz-glass <what to build>` (alias `/jazz-ui`) |
| Codex | `ai/AGENTS.md` | Read automatically |
| Cursor rule + command | `ai/.cursor/rules/jazz-ui-kit.mdc`, `ai/.cursor/commands/use-jazz-glass.md` | Always-on rule; `/use-jazz-glass` |
| VS Code / any agent | `ai/AGENTS.md` + `ai/component-index.json` | Point the agent at them |

Install into any project (never overwrites an existing `AGENTS.md`):

```bash
./ai/install.sh /path/to/your-project
```

`ai/component-index.json` is the machine-readable catalogue: all 182
components with categories and CSS classes, 160 icon names, 44 themes,
tokens and rules.

## Accessibility (summary)

WCAG 2.2 AA is the target: body text ≥ 4.5:1, large text ≥ 3:1, visible
focus ring on glass, 48px touch targets, labels above fields, errors linked
with `aria-describedby`, modal focus trap + Escape + focus return, toasts in
`aria-live="polite"`, selected state never colour alone, and automatic
solid fallback under `prefers-reduced-transparency`. Full detail:
[docs/accessibility.md](./docs/accessibility.md).

## Browser support

Modern evergreen browsers with `backdrop-filter` support. Where
`backdrop-filter` is unavailable, surfaces fall back to their (more opaque)
background colour and remain fully readable — glass is an enhancement,
never a requirement for legibility.

## Security

Safe defaults are built in: a URL allowlist blocks `javascript:` and other
script-bearing links, icon/i18n rendering escapes untrusted text, locale data
cannot pollute prototypes, and the AI-skill installer refuses symlinked or
silently-overwritten files. There are zero runtime dependencies and no CDN,
tracker or external font. Your app still owns login, server-side validation
and response security headers — see [SECURITY.md](./SECURITY.md).

## Responsiveness & accessibility

Verified at 320 / 390 / 768 / 1024 / 1440px, landscape, Arabic RTL and 200%
text: no horizontal overflow, no tap target under 48px, no console errors.
Components include visible focus rings, labels above fields, errors that
explain the fix, selected states that are never colour alone,
`prefers-reduced-motion` and `prefers-reduced-transparency` fallbacks, and a
WCAG 2.2 AA contrast target. See [docs/accessibility.md](./docs/accessibility.md).

## Project structure

```text
jazz-ui-kit/
├── src/          React + TypeScript components, variants, tokens, themes, i18n
├── icons/        160 original SVG icons (JSON + JS renderer)
├── locales/      22 language files, 48 core UI keys each
├── templates/    6 dummy-data website templates
├── demo/         Live demo + pick-what-you-need catalogue
├── ai/           /jazz-glass skill for Claude Code, Codex and Cursor
├── scripts/      jazz-pick — copy only the components you need
├── docs/         Themes, i18n, variants, UX/UI rules, accessibility
├── tests/        Security, DataGrid, pick and variants tests
└── assets/       Original wallpapers
```

## Roadmap

- [ ] Publish to npm
- [ ] More templates (e-commerce, admin, docs)
- [ ] Native-speaker review of all 22 locale files
- [ ] Storybook-style interactive props playground

## Contributing

PRs welcome — read [CONTRIBUTING.md](./CONTRIBUTING.md) first. Short version:
original code only, no external assets, the 10 UX rules and 7 UI rules are
merge blockers, and a new component needs docs + an honest status entry.


## Author

**Saurabh Jaju** — Senior Software Engineer, Dubai, UAE. Building enterprise
APIs, an Enterprise MCP Gateway and practical AI agents with Java and Spring Boot.

- Portfolio: https://saurabh-ai-portfolio.pages.dev/
- GitHub: https://github.com/saurabhjaju2418
- LinkedIn: https://ae.linkedin.com/in/saurabhjaju

## License

MIT © Saurabh Jaju — see [LICENSE](./LICENSE).
