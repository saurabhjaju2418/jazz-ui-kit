# Component Catalogue

182 components are **✅ implemented** in `src/` — React exports from
`src/index.ts` (source: `src/components.tsx`, counted as exported
component functions; 9 Glass* aliases not counted) with matching `jk-*`
CSS classes in `src/components.css` for vanilla HTML. The patterns that
were previously documented-only are now implemented components too.

```tsx
import "jazz-ui-kit/tokens.css";      // tokens first
import "jazz-ui-kit/themes.css";      // 44 themes
import "jazz-ui-kit/components.css";  // then components
import { Button, Card, Input } from "jazz-ui-kit";
```

Vanilla equivalent:

```html
<link rel="stylesheet" href="../src/tokens.css">
<link rel="stylesheet" href="../src/components.css">
<body class="jk-scene"> … </body>
```

Conventions for every component: 48px touch targets, visible focus ring,
labels above fields, errors explain the fix, selected state never colour
alone, destructive actions separated, disabled explains why, RTL-safe
logical CSS, motion 150–250ms ease-out on user action only. The rules:
[ux-rules.md](./ux-rules.md) · [ui-rules.md](./ui-rules.md) ·
[accessibility.md](./accessibility.md).

`Glass*` aliases (`GlassShell`, `GlassCard`, `GlassNav`, `GlassDock`,
`GlassButton`, `GlassPill`, `GlassInput`, `GlassModal`, `GlassToast`) are
exported for liquid-glass-ui compatibility, and `--lg-*` token aliases are
kept in `tokens.css`.

---

## Layout & surfaces

### Scene ✅
`Scene` · `.jk-scene` — the wallpaper backdrop. Put it on `<body>` (vanilla)
or wrap the app. Pure CSS gradients tinted by `data-gem`; or layer a photo
from `assets/wallpapers/`. Text never sits directly on the Scene.

### Container ✅
`Container` · `.jk-container` — centred content column capped at
`--jk-content-w` (1200px) with inline padding.

### Shell ✅
`Shell` · `.jk-shell` — outermost glass tier (atmosphere, `.28` opacity,
22px radius). Page frame / hero backdrop. No body text directly on Shell.

### Card ✅
`Card` (`hover`, `title`) · `.jk-card`, `.jk-card--hover`, `.jk-card__title`
— information tier (`.55`). Short text, tiles, summaries. **No cards inside
cards** (UI rule 4): group with headings, dividers and rows.

### Reading ✅
`Reading` · `.jk-reading` — focus tier (`.82` Dark / `.88` Day). Long text,
forms, dialogs, approve/reject decisions live here.

### Divider ✅
`Divider` (`label`) · `.jk-divider`, `.jk-divider--label` — hairline
separator, optionally with a centred label ("or"). `role="separator"`.

### Hero ✅
`Hero` (`title`, `subtitle`, `actions`) · `.jk-hero` — landing/portfolio
headline block. One `<h1>` per page; actions row holds one primary button.

### Footer ✅
`Footer` · `.jk-footer` — page footer landmark content.

### Sidebar ✅
`Sidebar` (`sections`, `label`) · `.jk-sidebar` — sectioned side navigation
(`--jk-sidebar-w`). Current item: `aria-current="page"` + visual indicator,
not colour alone. Collapses behind a menu button on narrow screens in
templates.

## Navigation

### Nav ✅
`Nav` (`brand`, `items`, `actions`, `label`) · `.jk-nav` — top bar.
Items are `{ label, href, current?, icon? }`; current gets
`aria-current="page"`.

### Dock ✅
`Dock` (`items`, `label`) · `.jk-dock` — floating bottom navigation for
phone-first apps/portfolios. Items link or act (`href` or `onClick`).

### Breadcrumb ✅
`Breadcrumb` (`items`) · `.jk-breadcrumb` — path trail with separators;
last item is the current page (`aria-current="page"`, not a link).

### Pagination ✅
`Pagination` (`page`, `totalPages`, `onPage`) · `.jk-pagination` —
prev/next + page numbers; current page marked beyond colour; disabled
prev/next explain why at the ends.

### Tabs ✅
`Tabs` (`tabs`, `value`, `onChange`) · `.jk-tabs`, `.jk-tabpanel` —
arrow-key navigation (mirrored in RTL), Home/End, `aria-selected` +
underline + bold for the active tab.

### Stepper ✅
`Stepper` (`steps`, `current`) · `.jk-stepper` — multi-step progress
(UX rule 5): named steps, checkmarks for completed, "Step n of m" text for
assistive tech.

### SkipLink ✅
Implemented: first focusable element, visually hidden until focused
(`.jk-sr-only` + `:focus` reveal), jumps to `#main`. Required on every
template page.

## Actions

### Button ✅
`Button` (`variant`: default/primary/danger/ghost, `size`: sm/md, `block`,
`icon`, `disabledReason`) · `.jk-button`, `--primary`, `--danger`,
`--ghost`, `--sm`, `--block`.

```tsx
<Button variant="primary">Save</Button>
<Button disabled disabledReason="Add a project first">Publish</Button>
```

One primary per view, consistent position (UX rule 1); danger separated
from save/continue (UX rule 7); disabled always explains why (UX rule 9) —
the reason renders as visible text linked via `aria-describedby`.

### IconButton ✅
`IconButton` (`label` required, `pressed`) · `.jk-icon-button` — icon-only
button; `label` is the accessible name ("Close dialog"). Toggle state via
`aria-pressed` + visual change beyond colour.

### Pill ✅
`Pill` (`pressed`) · `.jk-pill` — selectable filter/tag pill. Selected =
check/fill + `aria-pressed`, never colour alone.

### Chip ✅
`Chip` (`pressed`, `onRemove`, `removeLabel`) · `.jk-chip` — removable
token (selected filter, recipient). Remove button labelled
("Remove {name}").

### TextLink ✅
Implemented (`.jk-link` class also exists): accent-coloured, underlined on
hover/focus, never colour alone in body text (underline or weight).
External links say so in text or `aria-label` when it matters.

### ButtonGroup ✅
Implemented: `.jk-row` of Buttons with 8–12px gaps (UI rule 5), one primary,
destructive action moved out of the group (UX rule 7).

## Forms

All form controls: label **above** the field (UX rule 2), hint below label,
error below field explaining the fix (UX rule 3), `aria-invalid` +
`aria-describedby` wired by the React components, 48px targets, values
preserved on error.

### Field ✅
`Field` (`label`, `hint`, `error`, `htmlFor`) · `.jk-field`, `.jk-hint`,
`.jk-error` — label/hint/error wrapper for custom controls.

### Input ✅
`Input` (`label`, `hint`, `error`, + native input props) · `.jk-input`.

```html
<div class="jk-field">
  <label for="email">Email</label>
  <input class="jk-input" id="email" type="email" autocomplete="email"
         aria-invalid="true" aria-describedby="email-error">
  <p class="jk-error" id="email-error">Enter a valid email like name@example.com</p>
</div>
```

### Textarea ✅
`Textarea` (`label`, `hint`, `error`) · `.jk-textarea` — auto-height where
possible; character count as text when there is a limit.

### Select ✅
`Select` (`label`, `hint`, `error`, `options`) · `.jk-select` — native
`<select>` under the glass styling; never rebuild a listbox without full
keyboard/ARIA support.

### Checkbox ✅
`Checkbox` (`label`) · `.jk-checkbox`, `.jk-check` — native checkbox,
visible check, label clickable, indeterminate state where needed.

### Radio ✅
`Radio` (`label`) — native radio in a `<fieldset>` with `<legend>`;
arrow keys move within the group.

### Switch ✅
`Switch` (`label`) · `.jk-switch` — on/off setting that applies
immediately. If it needs Save, use a Checkbox instead. State shown by
position + label, not colour alone.

### Slider ✅
`Slider` (`label`, `showValue`) · `.jk-slider` — native range input with
visible value text; keyboard arrows work natively.

### SearchInput ✅
`SearchInput` (`label`, `icon`, `shortcut`) · `.jk-search` — search field
with icon and optional keyboard-shortcut hint (`Kbd`). Clear button
appears with text; "no results" uses EmptyState with a clear-search action.

### SegmentedControl ✅
`SegmentedControl` (`options`, `value`, `onChange`) · `.jk-segmented` —
2–4 mutually exclusive options; selected = filled + bold + `aria-pressed`/
radio semantics.

### FileUpload ✅
`FileUpload` (`label`, `hint`, `accept`, `multiple`, `onFiles`) ·
`.jk-file-upload` — drag-and-drop **and** browse button (never drag-only);
state accepted types/size in the hint; errors explain the fix
("PDF only, up to 10 MB — this file is 14 MB").

### Rating ✅
`Rating` (`value`, `onChange`, `max`, `label`) · `.jk-rating` — star
rating with numeric text value ("4 of 5"), keyboard operable.

### PasswordInput ✅
Implemented: Input `type="password"` + IconButton show/hide
(`aria-label="Show password"` toggling to "Hide password",
`aria-pressed`), `autocomplete="current-password"` or `"new-password"`,
strength guidance as text, errors explain the fix.

### OtpInput ✅
Implemented: single input with `inputmode="numeric"`,
`autocomplete="one-time-code"` (best for autofill) styled with letter
spacing — preferred over split boxes, which break paste and screen
readers. If split boxes are used, they must support paste, backspace
navigation and one group label.

### DateInput / TimeInput ✅
Implemented: native `type="date"` / `type="time"` Input first; format hints as
text; validate with fix-explaining errors. A full Calendar month picker is implemented below.

### QuantityStepper ✅
Implemented: minus/plus IconButtons (labelled "Decrease quantity" /
"Increase quantity") around a numeric Input; min/max reached → button
disabled **with reason** (UX rule 9). Not to confuse with `Stepper`
(multi-step progress, implemented).

### ValidationSummary ✅
Implemented: on submit with errors, an Alert at the top listing each error as
a link to its field; focus moves to the summary; inline errors remain
beside fields (UX rule 3).

## Feedback & status

### Badge ✅
`Badge` (`tone`: default/success/warning/danger/info/accent) · `.jk-badge`
— **status only** (UI rule 3): Live, Due tomorrow, Failed. No decorative
NEW/HOT badges.

### Alert ✅
`Alert` (`tone`: info/success/warning/danger, `title`, `icon`) ·
`.jk-alert` — inline message with icon + title + text; tone never carried
by colour alone. Urgent alerts use `role="alert"`.

### Toast ✅
`Toast` (`message`, `action`, `onDismiss`) · `.jk-toast` —
`aria-live="polite"`, never steals focus, dismissible, optional single
action (e.g. Undo). Don't put critical information only in a toast.

### Progress ✅
`Progress` (`value`, `max`, `label`, `tone`) · `.jk-progress` — bar +
percentage text; `role="progressbar"` semantics via native `<progress>`
pattern in markup.

### Spinner ✅
`Spinner` (`label`) · `.jk-spinner` — functional loading indicator with
text label ("Loading…") for assistive tech. Loading states are the one
sanctioned continuous motion; they stop under reduced motion (static
label remains).

### Skeleton ✅
`Skeleton` (`width`, `height`) · `.jk-skeleton` — placeholder block that
reserves layout space (protects scroll restoration, UX rule 4).
`aria-hidden`; the region announces loading once.

### EmptyState ✅
`EmptyState` (`title`, `body`, `action`, `icon`) · `.jk-empty` — guides
the next step (UX rule 8): plain line + one clear action. Distinguish
"nothing yet" from "no search results".

## Overlays

### Modal ✅
`Modal` (`open`, `title`, `onClose`, `actions`) · `.jk-modal`,
`.jk-modal-backdrop`, `.jk-modal__actions` — `role="dialog"`,
`aria-modal`, labelled by title, focus trapped, Escape closes, focus
returns to opener. Primary action in the consistent position; destructive
action separated (UX rules 1, 7).

### Drawer ✅
`Drawer` (`open`, `title`, `onClose`, `side`: start/end) · `.jk-drawer` —
side sheet, logical sides so RTL mirrors correctly. Same focus rules as
Modal.

### Menu ✅
`Menu` (`trigger`, `items`) · `.jk-menu` — dropdown menu; arrows move,
Enter selects, Escape closes and returns focus; destructive item separated
by `.jk-menu__sep` at the end.

### Popover ✅
`Popover` (`trigger`, `label`) · `.jk-popover` — non-modal floating panel;
Escape closes, focus returns to trigger; content reachable by keyboard.

### Tooltip ✅
`Tooltip` (`label`) · `.jk-tooltip` — short hint on hover **and** focus;
never the only place essential information lives; not for touch-only
actions.

### CommandPalette ✅
`CommandPalette` (`open`, `onClose`, `items`, `placeholder`) ·
`.jk-command` — Cmd/Ctrl-K search-and-run list; arrows + Enter, Escape
closes, empty result uses the no-results empty state.

## Data display

### Table ✅
`Table` (`caption`, `columns`, rows) · `.jk-table`, `.jk-table-wrap` —
caption always, `<th scope>`, numeric columns end-aligned, wrapper scrolls
horizontally on narrow screens instead of crushing columns.

### Stat ✅
`Stat` (`label`, `value`, `delta`, `deltaDir`) · `.jk-stat` — KPI tile:
label, big value, delta with direction arrow + text (not colour alone).
Tiles are siblings, never nested cards.

### ChartBars ✅
`ChartBars` (`data`, `label`, `height`) · `.jk-chart-bars` — simple bar
chart with value labels; provide the data as text/table alternative for
screen readers.

### DonutChart ✅
`DonutChart` (`value`, `label`, `centreLabel`) · `.jk-donut` — single
proportion ring with centre value as text.

### List ✅
`List` (`items`, `label`) · `.jk-list` — rows with title/sub/main areas;
whole-row links keep a visible focus ring; restore scroll on back
(UX rule 4).

### Timeline ✅
`Timeline` (`items`) · `.jk-timeline` — vertical events with time labels;
order in DOM = chronological order.

### Kanban ✅
`KanbanBoard` + `KanbanColumn` (`title`, `count`) + `KanbanCard`
(`title`, `footer`) · `.jk-kanban*` — board columns scroll horizontally;
cards are the one sanctioned card-like unit inside columns (columns are
flat regions, not cards — UI rule 4). Drag must have a keyboard/move-menu
alternative in apps.

### PricingCard ✅
`PricingCard` (`name`, `price`, `period`, `features`, `featured`) ·
`.jk-pricing` — plan tier; featured plan marked with badge text
("Most popular") + border, not colour alone; price/period as text.

### CalendarChip ✅
`CalendarChip` (`day`, `date`, `pressed`, `onClick`, `label`) ·
`.jk-calendar-chip` — selectable date pill; selected = filled + bold +
`aria-pressed`.

### Avatar ✅ / AvatarGroup ✅
`Avatar` (`name`, `src`, `size`) · `.jk-avatar` — image or initials;
`name` provides alt/initials. `AvatarGroup` (`people`, `max`) overlaps
avatars with a "+n" overflow count as text.

### Kbd ✅
`Kbd` · `.jk-kbd` — keyboard key hint (⌘K, Esc). Text, not an icon.

### Accordion ✅
`Accordion` (`items`, `allowMultiple`) · `.jk-accordion` — disclosure
headers are buttons with `aria-expanded`; chevron rotates (150–250ms);
content region labelled by its header.

## Foundation pickers

### ThemeSwitch ✅
`ThemeSwitch` (`value`, `onChange`, `locale`) — Dark / Day / System
segmented picker, labels localised. Persist choice; apply before first
paint; keep any existing signature theme as an extra option.

### GemPicker ✅
`GemPicker` (`value`, `onChange`, `label`) — the 14 gems (amber, ruby,
emerald, sapphire, amethyst, topaz, aquamarine, rose, onyx, pearl,
rubellite, peridot, tourmaline, diamond); sets `data-gem`. Selected gem
shows check + name, not colour alone.

### ThemePicker ✅
`ThemePicker` (`value`, `defaultValue`, `onChange`, `mode`, `defaultMode`,
`onModeChange`, `locale`, `persist`, `storageKey`) — **drop-in on every
website**: all 44 themes (14 gem, 10 material, 20 scene) as preview
cards with search and category filter, EN/HI/AR labels, localStorage
persistence, live `data-jk-theme` switching, and Dark/Day/System as a
separate mode switch. Uncontrolled one-liner:
`<ThemePicker defaultMode="system" locale="en" />`.
See [themes.md](./themes.md).

### LanguagePicker ✅
`LanguagePicker` (`value`, `onChange`) — English · हिन्दी · العربية in
their own names. English default, **never** auto-switch from device
locale; changing sets `lang`/`dir` via `applyLocale` (Arabic = RTL).
See [i18n.md](./i18n.md).

## New in this expansion (48 components)

### Carousel ✅
Implemented React export with matching `jk-*` CSS. See demo sections
(forms-extra / data-extra / media-social) for a live vanilla example.

### Calendar ✅
Implemented React export with matching `jk-*` CSS. See demo sections
(forms-extra / data-extra / media-social) for a live vanilla example.

### DataGrid ✅
Full user-ready table. Column sort asc/desc/none (`aria-sort`, keyboard
buttons), global search (`searchable`), per-column text/select filters
(`columnFilters` + column `filter`), pagination + page-size selector
(`pageSize`, `pageSizeOptions`), row selection (page select-all,
indeterminate), column visibility menu (`columnVisibility`), CSV export of
filtered rows + visible columns (`exportCsv`, formula-injection safe),
loading skeleton (`loading`, `aria-busy`), empty vs no-results states with
clear-filters action, sticky header (`stickyHeader`), mobile horizontal
scroll or card mode (`mobileMode="cards"`), i18n via `labels` prop.
Column helpers: `sortValue`, `searchValue`, `filterValue`, `exportValue`,
`hideable`. Helper `dataGridToCsv(columns, rows)` exported. Live dummy-data
example in demo “Data extra” section.

### FileManager ✅
Implemented React export with matching `jk-*` CSS. See demo sections
(forms-extra / data-extra / media-social) for a live vanilla example.

### ChatThread ✅
Implemented React export with matching `jk-*` CSS. See demo sections
(forms-extra / data-extra / media-social) for a live vanilla example.

### VideoPlayer ✅
Implemented React export with matching `jk-*` CSS. Live demo
(`demo/#media-social`) plays an original generated 12-second sample video
(`demo/media/sample-video.mp4`, poster + English captions VTT) with
play/pause, seek, volume, captions toggle and fullscreen. No autoplay;
poster stays under reduced-motion until the user presses play.

### AudioPlayer ✅
Implemented React export with matching `jk-*` CSS. Live demo plays an
original generated 12-second sample audio (`demo/media/sample-audio.mp3`)
with play/pause, seek, volume and waveform progress. Dummy data, labelled.

### MapPlaceholder ✅
Implemented React export with matching `jk-*` CSS. See demo sections
(forms-extra / data-extra / media-social) for a live vanilla example.

### CodeBlock ✅
Implemented React export with matching `jk-*` CSS. See demo sections
(forms-extra / data-extra / media-social) for a live vanilla example.

### DiffViewer ✅
Implemented React export with matching `jk-*` CSS. See demo sections
(forms-extra / data-extra / media-social) for a live vanilla example.

### TreeView ✅
Implemented React export with matching `jk-*` CSS. See demo sections
(forms-extra / data-extra / media-social) for a live vanilla example.

### SplitPane ✅
Implemented React export with matching `jk-*` CSS. See demo sections
(forms-extra / data-extra / media-social) for a live vanilla example.

### ResizablePanel ✅
Implemented React export with matching `jk-*` CSS. See demo sections
(forms-extra / data-extra / media-social) for a live vanilla example.

### ContextMenu ✅
Implemented React export with matching `jk-*` CSS. See demo sections
(forms-extra / data-extra / media-social) for a live vanilla example.

### Combobox ✅
Implemented React export with matching `jk-*` CSS. See demo sections
(forms-extra / data-extra / media-social) for a live vanilla example.

### MultiSelect ✅
Implemented React export with matching `jk-*` CSS. See demo sections
(forms-extra / data-extra / media-social) for a live vanilla example.

### TagInput ✅
Implemented React export with matching `jk-*` CSS. See demo sections
(forms-extra / data-extra / media-social) for a live vanilla example.

### ColorPicker ✅
Implemented React export with matching `jk-*` CSS. See demo sections
(forms-extra / data-extra / media-social) for a live vanilla example.

### DualRangeSlider ✅
Implemented React export with matching `jk-*` CSS. See demo sections
(forms-extra / data-extra / media-social) for a live vanilla example.

### Countdown ✅
Implemented React export with matching `jk-*` CSS. See demo sections
(forms-extra / data-extra / media-social) for a live vanilla example.

### Marquee ✅
Implemented React export with matching `jk-*` CSS. See demo sections
(forms-extra / data-extra / media-social) for a live vanilla example.

### Testimonial ✅
Implemented React export with matching `jk-*` CSS. See demo sections
(forms-extra / data-extra / media-social) for a live vanilla example.

### Faq ✅
Implemented React export with matching `jk-*` CSS. See demo sections
(forms-extra / data-extra / media-social) for a live vanilla example.

### NewsletterForm ✅
Implemented React export with matching `jk-*` CSS. See demo sections
(forms-extra / data-extra / media-social) for a live vanilla example.

### AuthForm ✅
Implemented React export with matching `jk-*` CSS. See demo sections
(forms-extra / data-extra / media-social) for a live vanilla example.

### CheckoutForm ✅
Implemented React export with matching `jk-*` CSS. See demo sections
(forms-extra / data-extra / media-social) for a live vanilla example.

### Invoice ✅
Implemented React export with matching `jk-*` CSS. See demo sections
(forms-extra / data-extra / media-social) for a live vanilla example.

### ProfileCard ✅
Implemented React export with matching `jk-*` CSS. See demo sections
(forms-extra / data-extra / media-social) for a live vanilla example.

### NotificationCenter ✅
Implemented React export with matching `jk-*` CSS. See demo sections
(forms-extra / data-extra / media-social) for a live vanilla example.

### ActivityFeed ✅
Implemented React export with matching `jk-*` CSS. See demo sections
(forms-extra / data-extra / media-social) for a live vanilla example.

### Leaderboard ✅
Implemented React export with matching `jk-*` CSS. See demo sections
(forms-extra / data-extra / media-social) for a live vanilla example.

### WeatherWidget ✅
Implemented React export with matching `jk-*` CSS. See demo sections
(forms-extra / data-extra / media-social) for a live vanilla example.

### MusicCard ✅
Implemented React export with matching `jk-*` CSS. See demo sections
(forms-extra / data-extra / media-social) for a live vanilla example.

### Banner ✅
Implemented React export with matching `jk-*` CSS. See demo sections
(forms-extra / data-extra / media-social) for a live vanilla example.

### CookieConsent ✅
Implemented React export with matching `jk-*` CSS. See demo sections
(forms-extra / data-extra / media-social) for a live vanilla example.

### BackToTop ✅
Implemented React export with matching `jk-*` CSS. See demo sections
(forms-extra / data-extra / media-social) for a live vanilla example.

### ScrollProgress ✅
Implemented React export with matching `jk-*` CSS. See demo sections
(forms-extra / data-extra / media-social) for a live vanilla example.

### ImageGallery ✅
Implemented React export with matching `jk-*` CSS. See demo sections
(forms-extra / data-extra / media-social) for a live vanilla example.

### Lightbox ✅
Implemented React export with matching `jk-*` CSS. See demo sections
(forms-extra / data-extra / media-social) for a live vanilla example.

## Roadmap

No documented-only patterns remain from the previous list — password, OTP,
date/time, quantity stepper, validation summary, carousel, calendar, skip
link, link and button group are all implemented above. Future ideas are
labelled as ideas until they land in `src/`.

## Variant pack (52) — `src/variants.tsx` + `src/variants.css`

Simple animated variants with dummy-data defaults. Full guide:
[docs/variants.md](./variants.md).

- **Animation:** Reveal, Stagger, HoverLift, PageTransition, AnimatedBackground
- **Login:** LoginSplit, LoginGlassCard, LoginOtp, LoginSocial, LoginMagicLink, LoginBiometric, LoginMinimal, LoginAnimated
- **Theme pickers:** ThemePickerList, ThemePickerDock, ThemePickerFloating, ThemePreviewCard, ThemeSwitcherBar
- **Dashboard:** StatCard, KpiCard, ChartWidget, ActivityWidget, TableWidget, MapWidget, CalendarWidget, ProgressWidget, QuickActions
- **Header:** HeaderSimple, HeaderGlass, HeaderCentered, HeaderWithSearch, HeaderAnnouncement
- **Footer:** FooterSimple, FooterColumns, FooterGlass, FooterNewsletter, FooterMinimal
- **Sidebar:** SidebarCollapsed, SidebarFloating, SidebarGlass, SidebarTree, SidebarProfile
- **Navbar:** NavbarPill, NavbarGlass, NavbarMegaMenu, NavbarMobileDrawer, BottomNav
- **Breadcrumbs:** BreadcrumbPill, BreadcrumbGlass, BreadcrumbDropdown, BreadcrumbSteps, BreadcrumbBack

## Aurora pack (2) — `src/aurora.tsx` + `src/aurora.css`

Living aurora login. Full guide: [docs/aurora.md](./aurora.md).

- **AuroraBackground:** canvas ribbons (idle/typing/error/success),
  typing pulse, CSS-gradient fallback, DPR cap, pause when hidden,
  still scene under reduced-motion.
- **AuroraLogin:** glass card; wrong password = red storm + shake +
  explained `role="alert"` error; correct = colour flood + split-text
  welcome. Demo password `aurora` (labelled, dummy only) or wire
  `onAuthenticate` to a server. Vanilla: `src/aurora.vanilla.js`.

## Animated login pack (7) — `src/login-animations.tsx` + `src/login-animations.css`

- **OtpFingerprintLogin:** fingerprint strokes draw as the 6-digit code fills; paste, auto-advance, explained error.
- **PasswordMorphLogin:** live strength meter; button morphs to a loader, then a success check.
- **TorchHaloLogin:** pointer torch halo over a dark scene; the card surface stays legible.
- **LampPullLogin:** pull the cord (a real button, `aria-pressed`) to flip lamp light/dark inside the card.
- **GlassParallaxLogin:** glass orbs + card parallax with the pointer; success separates the layers.
- **WaveLabelLogin:** floating labels wave up letter by letter on focus/fill.
- **ElectricBorderLogin:** embossed card, travelling electric border that charges faster on focus.

All seven: real labels, `aria-invalid` + explained `role="alert"` errors,
`role="status"` success, show/hide password where applicable, 48px targets,
labelled dummy demo passwords, `prefers-reduced-motion` still state and
`prefers-reduced-transparency` solid fallback. Vanilla driver:
`src/login-animations.vanilla.js`. Full guide: [login-animations.md](./login-animations.md).

## Agent flow pack (10) — `src/agent-flow.tsx` + `src/agent-flow.css`

`AgentFlowCanvas`, `StagePill`, `AgentGroupCard`, `KnowledgePanel`, `StyleMeter`, `EditorTimeline`, `ApprovalCard`, `UploadRail`, `StatusTerminal`, `PauseGuardrails`.
Human-approved AI agent pipeline visuals: dotted canvas, dashed
connectors, stage pills, five-sub-agent groups, knowledge/style/editor
panels, Approve/Edit gate, upload rail, terminal, pause guardrails.
Vanilla driver `src/agent-flow.vanilla.js`. Full guide: [agent-flow.md](./agent-flow.md).


Dropdown rule: every dropdown/popover/menu/combobox/multi-select closes on outside click/tap and Escape; only one open at a time. Multi-select stays open while selecting inside, closes when tapping elsewhere. Vanilla: include `src/dropdown.vanilla.js`.
