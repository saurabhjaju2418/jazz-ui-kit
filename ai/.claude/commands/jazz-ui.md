---
description: Alias of /jazz-glass — build liquid-glass UI with Jazz UI Kit
argument-hint: [what to build]
---

Build or restyle UI with Jazz UI Kit (liquid glass). (`/jazz-ui` is an alias of `/jazz-glass`.)

Steps:
1. Read `ai/component-index.json` in the jazz-ui-kit folder and reuse existing components — do not invent duplicates.
2. Import in order: `jazz-ui-kit/tokens.css`, then `jazz-ui-kit/themes.css`, then `jazz-ui-kit/components.css`, components from `jazz-ui-kit` (vanilla: `jk-*` classes).
3. Set `<html data-theme="system" data-jk-theme="liquid-glass">` (44 themes: 14 gem, 10 material, 20 scene; one accent at a time) and ship `<ThemePicker />` on every website so users can select their theme (vanilla: `jk-theme-gallery`/`jk-theme-card`).
4. Compose Scene -> Shell (atmosphere, no text) -> Card (information) -> Reading (forms/long text/decisions).
5. Apply the 10 UX rules + 7 UI rules in `ai/SKILL.md`: labels above fields, errors explain the fix, selected never colour alone, destructive separated, disabled explains why, no cards in cards, no neon/gradient controls, line icons 1.75px, motion 150-250ms on action only.
6. English default + 22-language i18n picker, never locale auto-switch; Arabic/Urdu RTL with logical CSS. Dark/System/Day is the separate mode.
7. Verify mobile 390px, Day theme, RTL: no overflow, contrast >= 4.5:1, 48px targets.

User request: $ARGUMENTS
