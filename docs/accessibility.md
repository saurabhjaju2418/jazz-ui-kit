# Accessibility

Target: **WCAG 2.2 AA**. Glass is an enhancement, never a requirement for
legibility — if a surface can't be read, the design is wrong, not the user.

## Contrast on glass (the hard part)

Translucent surfaces mean contrast depends on what is behind them. Rules:

- Body text **≥ 4.5:1**, large text (≥ 24px, or 19px bold) **≥ 3:1**,
  UI component boundaries and focus indicators **≥ 3:1** against adjacent
  colours.
- Test over the **brightest and darkest** parts of the wallpaper scene, in
  **Dark and Day** themes. A screenshot over one convenient area proves
  nothing.
- Long text, forms and decisions go on the **Reading tier** (`.82` Dark /
  `.88` Day opacity) — that is what it exists for. Body text never sits on
  the Shell tier or directly on the scene.
- Where contrast fails locally, add a `--jk-scrim` layer behind the text.
  Do not fix contrast by making every card opaque (that deletes the
  material) and do not fix it by darkening the whole scene (that deletes
  the wallpaper).
- `--jk-text-faint` is for large/non-essential text only; verify its ratio
  at the size you use it.
- Accent colour used as text must meet 4.5:1 on Card/Reading; otherwise
  use the accent for fills/borders (3:1) and `--jk-text` for the words.
  Text on an accent fill uses `--jk-accent-contrast` at ≥ 4.5:1.
- Status is never colour alone: success/warning/danger always pair with an
  icon and/or a text label (UX rule 6).

## Focus

- Every interactive element has a visible focus indicator:
  `--jk-focus-ring` (solid offset ring + accent ring) so it reads on any
  glass tier and over any scene colour.
- Never `outline: none` without the replacement ring. `:focus-visible`
  styling is fine; removing focus for keyboard users is not.
- Focus order follows visual/reading order (and mirrors in RTL). No
  positive `tabindex` values.
- Sticky nav/dock must not cover the focused element — use
  `scroll-margin-top`/`scroll-padding` so focus scrolling clears them.

## Keyboard

| Component | Keys |
|---|---|
| Button / link / chip | Enter, Space (button) |
| Modal / drawer | Escape closes; Tab trapped inside; focus returns to opener |
| Menu / dropdown | Arrows move, Enter selects, Escape closes + returns focus, Home/End jump |
| Tabs | Left/Right (mirrored in RTL) move, Home/End jump, activation on focus or Enter — pick one pattern and be consistent |
| Accordion | Enter/Space toggles header |
| Switch / checkbox / radio | Space toggles; arrows move within radio group |
| Toast | Never steals focus; dismissible without keyboard trap |

Everything clickable is reachable and operable by keyboard, and hover-only
content (tooltips, menus) also appears on focus.

## Semantics & ARIA

- Prefer native elements: `<button>`, `<a href>`, `<input>`, `<select>`,
  `<dialog>` where suitable. ARIA is for what HTML can't say.
- Labels above fields, wired with `for`/`id` (UX rule 2). Placeholder is
  never the label.
- Errors: `aria-invalid="true"` + `aria-describedby` pointing at an error
  message that explains the fix (UX rule 3). Hints use the same mechanism.
- Disabled buttons explain why: visible reason text linked via
  `aria-describedby` (UX rule 9). Note a truly `disabled` button is not
  focusable — the reason must be readable without interacting with it.
- Toasts: `aria-live="polite"`; urgent errors `role="alert"`. Don't move
  focus to a toast.
- Modal: `role="dialog"`, `aria-modal="true"`, labelled by its heading
  (`aria-labelledby`), initial focus inside, Escape closes, focus returns
  to the opener.
- Selected state: `aria-selected` (tabs/options), `aria-pressed`
  (toggle buttons), `aria-current="page"` (nav) — plus the visual
  check/underline/bold, never colour alone.
- Icons: decorative SVGs `aria-hidden="true"`; icon-only buttons get an
  `aria-label` naming the action. Count badges expose text
  ("Inbox, 3 unread").
- Headings in order, one `<h1>` per page, landmarks (`header`, `nav`,
  `main`, `footer`) so screen-reader users can jump.

## Touch & pointer

- Targets **≥ 48px** (44px absolute minimum in dense desktop toolbars),
  with spacing so adjacent targets don't overlap.
- Nothing essential is hover-only; tap and keyboard get the same content.
- Drag interactions (sliders, carousels) always have a tap/keyboard
  alternative.

## Motion & transparency preferences

Built into the tokens, no opt-in:

- `prefers-reduced-motion: reduce` — entry animation off, transitions
  collapse to instant, no looping animation exists to disable (UI rule 7).
- `prefers-reduced-transparency: reduce` — Shell/Card/Reading become
  `--jk-solid`, blur → 0. Layout and contrast must still work; test it.
- Forced-colors mode (Windows High Contrast): don't suppress system
  colours with `forced-color-adjust: none` on text/controls; borders and
  focus must survive when backgrounds are stripped. A
  `@media (forced-colors: active)` block that restores `ButtonText`/
  `CanvasText` borders is welcome in contributions.

## Language & direction

- `<html lang="en" dir="ltr">` always set correctly for the chosen
  language; Arabic switches to `lang="ar" dir="rtl"`. Screen readers need
  `lang` to pronounce correctly — this is an accessibility feature, not
  just i18n. See [i18n.md](./i18n.md).
- Don't convey meaning by position alone ("the button on the right") in
  copy — RTL mirrors position.

## Testing checklist

- [ ] Contrast checked over brightest + darkest scene areas, Dark + Day
- [ ] Full task completed keyboard-only; focus always visible, never lost
- [ ] Screen reader pass: headings, landmarks, labels, errors, live regions
- [ ] 200% zoom / 320px width: no clipped text, no horizontal scroll
- [ ] Reduced motion + reduced transparency emulated
- [ ] RTL (`dir="rtl"`) layout, focus order and directional icons
- [ ] Touch targets ≥ 48px on phone width
