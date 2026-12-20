# The 7 UI Design Rules

These rules apply to **every** project and application built with Jazz UI
Kit. They are merge blockers for contributions (see
[CONTRIBUTING.md](../CONTRIBUTING.md)). The liquid-glass material itself —
translucent surfaces, backdrop blur, hairline border, specular top edge,
soft shadow — is the kit's identity; these rules keep it disciplined
instead of decorative.

---

## 1. No decorative gradients or glows

**Plain meaning:** controls and surfaces are flat, neutral and calm. Colour
comes from the one accent and from status, not from decoration.

- Neutral surfaces: `#f4f5f8` / white in Day, deep neutrals in Dark. One
  dark accent per site (`--jk-accent`).
- No gradient buttons, no neon glow, no coloured drop shadows, no
  gradient text.
- **The one exception: liquid-glass background art.** The wallpaper scene
  behind the glass (`--jk-scene`, pure CSS gradients) may be rich and
  colourful — it is atmosphere *behind* the interface, never decoration
  *on* a control. Text still never sits directly on the scene; it sits on
  Card or Reading tiers. See
  [design-tokens.md](./design-tokens.md#wallpaper-scenes).

✅ Do: flat primary button in the accent colour over a rich scene.
❌ Don't: purple-to-pink gradient button with a glowing shadow.

## 2. Lucide-style line icons, 1.75px, 16–20px, no emoji icons

**Plain meaning:** one icon language everywhere — thin line icons, drawn as
inline SVG.

- `stroke-width="1.75"`, `fill="none"`, `stroke="currentColor"`, round
  caps and joins; size **16–20px** in UI, 24px only for large touch
  targets. (Scale the stroke visually: keep 1.75 at 24 viewBox units.)
- **No emoji as UI icons** — no 🔍 for search, no ⚙️ for settings. Emoji
  are content (chat, reactions), never interface.
- Icon-only buttons get an `aria-label` naming the action; the SVG itself
  is `aria-hidden="true"`.
- Directional icons (back arrow, chevron, external link) flip in RTL:
  `[dir="rtl"] .icon--directional { transform: scaleX(-1); }`.
- No icon fonts or sprite requests — inline the path.

✅ Do: 18px line icon at 1.75 stroke next to a text label.
❌ Don't: mixing filled, duotone and emoji icons on one screen.

## 3. No non-actionable badges

**Plain meaning:** a badge must tell the user something they can act on or
need to know — status, not marketing.

- Keep **status badges**: `Live`, `Due tomorrow`, `3 pending`, `Failed`.
- Delete decorative badges: `NEW`, `HOT`, `PRO`, `✨ AI` sprinkled on
  headings, cards and buttons. If removing it loses no information, it
  goes.
- A count badge on an icon (e.g. unread messages) is status — keep it, and
  expose the count to assistive tech ("Inbox, 3 unread").

✅ Do: badge reading "Due tomorrow" on a task card.
❌ Don't: "NEW!" badge on a feature that shipped two years ago.

## 4. No cards inside cards

**Plain meaning:** one level of card. Nesting cards inside cards makes
borders, shadows and padding fight each other and buries the hierarchy.

- Group inside a card with spacing, headings, dividers or list rows — not
  another bordered, shadowed box.
- The glass tiers are not an exception to abuse: Shell → Card → content is
  the structure; a Card inside a Card needs a redesign, not a smaller
  radius. (Reading tier inside a Shell is fine — that is the system.)
- If a section truly needs separation, use a flat tinted region with no
  border/shadow, or split into sibling cards.

✅ Do: card with a heading, divider, and rows.
❌ Don't: card containing three mini-cards each with their own shadow.

## 5. Grouping spacing: 2–4 / 8–12 / 24px+

**Plain meaning:** space shows grouping — tight inside a group, generous
between groups.

| Relationship | Gap |
|---|---|
| Inside one element (icon ↔ label, label ↔ hint) | **2–4px** |
| Between related items (fields in a form, buttons in a row, rows in a list) | **8–12px** |
| Between groups / sections | **24px or more** |

- Use the spacing tokens (`--jk-space-1` … `--jk-space-6`) instead of
  one-off values.
- If two things look related but aren't, increase the gap; if related
  things look scattered, decrease it. Whitespace is the first grouping
  tool — before borders and backgrounds.

✅ Do: 4px icon-to-label, 12px between fields, 32px between sections.
❌ Don't: uniform 16px everywhere, so nothing reads as grouped.

## 6. Nested radius = outer radius − padding

**Plain meaning:** when a rounded element sits inside a rounded container,
its corner radius shrinks by the padding so the curves stay concentric.

```
inner radius = outer radius − container padding
```

- Example: card radius 16px, padding 12px → inner element radius 4px.
  Shell 22px with 16px padding → card 6px… in practice the token ladder
  (shell 22 / card 16 / control 12 / pill 999) already approximates this;
  when you nest something custom, do the subtraction.
- Never give an inner element a *larger* radius than its container, and
  never the same radius when there is visible padding — both look broken
  at the corners.

✅ Do: 20px-radius panel, 12px padding, 8px-radius button inside.
❌ Don't: 12px-radius button inside a 12px-radius card with 16px padding.

## 7. No looping animation; motion 150–250ms ease-out, on action only

**Plain meaning:** the interface moves when the user does something, then
stops. Nothing pulses, floats or shimmers forever.

- Allowed: hover/press feedback, open/close transitions, one-shot entry
  animation. Duration **150–250ms**, ease-out
  (`--jk-motion: 200ms cubic-bezier(.22,.8,.32,1)`).
- Not allowed: looping/pulsing glows, floating blobs, infinite shimmer
  (skeleton shimmer, if used, must stop under reduced motion and be
  replaced by a static block), auto-playing carousels, parallax on scroll.
- Never animate `backdrop-filter` blur radius during scroll — it is
  expensive and distracting. Blur containers, not list items; max ~6–8
  backdrop layers per screen.
- `prefers-reduced-motion: reduce` turns entry animation off and makes
  transitions instant. This is built into the tokens; don't override it.

✅ Do: dialog fades/scales in over 200ms, then is still.
❌ Don't: a CTA button that pulses forever to attract attention.

---

## Quick checklist (paste into PRs)

- [ ] No decorative gradients/glows on controls (wallpaper scene excepted)
- [ ] Line icons only, 1.75px stroke, 16–20px, no emoji icons
- [ ] Every badge is status/actionable; decorative badges deleted
- [ ] No cards inside cards
- [ ] Spacing groups at 2–4 / 8–12 / 24px+
- [ ] Nested radius = outer radius − padding
- [ ] No looping animation; motion 150–250ms ease-out, on user action
