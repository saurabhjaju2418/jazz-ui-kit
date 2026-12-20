# Functional audit — 2026-12-20

Method: Playwright (Chromium) against a local server. Every interactive
surface in `demo/index.html` (375 buttons, 68 inputs, 12 forms, 22
sections), `demo/catalogue.html` (182 cards) and all 6 templates was
clicked / typed / selected / toggled / searched / sorted / paginated.
Three passes: main, deep, and correct-password/form pass.
Before fixes: 98/106 + 29/34 + 29/30 checks passed (some failures were
test-selector mistakes, re-verified by hand below).

## Issue list (found, in fix order)

1. **Newsletter form rejects valid email.** The regex in demo/index.html
   is double-escaped (`/^[^\s@]+…/` written with doubled backslashes),
   so `jazz@example.com` still shows "That email looks incomplete".
2. **Template login + settings forms POST and navigate.**
   `templates/login.html` and `templates/settings.html` forms have
   `action="#" method="post"` and no submit handler — submitting leaves
   the demo (501 on a static server, reload on GitHub Pages).
3. **Variant LoginSplit form navigates** (`demo/index.html` form 12):
   Enter in email/password reloads the page with `?`. No handler,
   Sign-in button is `type="button"` and dead.
4. **Dead buttons in variant/demo sections.** LoginSocial, LoginOtp
   verify, LoginBiometric, LoginMagicLink, QuickActions and other
   variant buttons are `type="button"` with no handler — clicking does
   nothing, no feedback.
5. **Catalogue favicon 404** — only console error on catalogue page;
   demo/templates have inline SVG favicon, catalogue does not.
6. **Music player aria-label never changes** — stays "Play track"
   while the visible label becomes "Pause" (screen-reader mismatch).
   Same pattern check for video/audio players.
7. **Fingerprint OTP error wording** — wrong code says "That password
   does not match" instead of talking about the code.
8. ~~DataGrid select-all~~ — re-verified: it selects page rows only
   (the audit had set page size 12 first). Not a bug.
9. **Template language picker does not translate anything** — changing
   Language in any template only sets `lang`/`dir`; all visible text
   stays English, so the 22-language picker looks broken.
10. **Dashboard template search is dead** — typing in "Search
    projects" filters nothing.
11. **Calendar day click selects the wrong day** — `var b` in the
    render loop means every click handler closes over the last day
    button, so clicking any day marks the month's last day pressed
    and announces that date.
12. **Gem picker persistence mismatch** — gem click sets `data-gem`
    but stores the gem name in `jazz-ui-theme-preset`; on reload the
    restore script sets `data-jk-theme=<gem>` instead, and the gem
    button pressed state is not restored.
13. **Combobox city search showed no suggestions** (reported by Jazz).
    Fixed by the parallel combobox agent during this audit; re-verified
    here: typing "Dub" → Dubai, "Mum" → Mumbai, select fills input,
    no-match message shows.
14. **Fingerprint shape** (reported by Jazz): rainbow/arch shape.
    Fixed by the parallel fingerprint agent during this audit;
    re-verified here: proper oval whorl, draws per digit, wrong code
    errors, `123456` succeeds.

## Checked and working (no fix needed)

Theme modes Dark/Day/System; 44-theme gallery search/filter/clear/
apply; wallpaper picker; 160-icon search/clear/size/copy; demo form
validation; switch; modal open/Esc/cancel; toast; password strength +
show/hide; OTP auto-advance; multiselect; tag add/remove; colour
picker ↔ hex sync; dual range clamp; quantity stepper; DataGrid
search/sort/pagination/page-size/column filter/columns menu + hide/
CSV export; carousel next/prev/dots; calendar month navigation; tree
expand/collapse; chat send; follow toggle; audio/video fake players
advance; notifications mark-read; i18n picker 22 languages, Hindi
text, Arabic RTL, back to English; variant burger drawer; variant
theme dock prev/next; Aurora wrong/correct password; all 7 animated
logins wrong + correct password; Agent Flow Approve; scrollspy
highlight; catalogue search/category/select/copy/clear; template
theme/mode pickers (44 themes); mobile 390px no overflow; no broken
images; no console errors on demo/templates.

## Known limitation (not fixed here)

Many of the 182 catalogue components (e.g. Tabs, Rating) exist as
React components + catalogue copy snippets but have no live example in
the demo gallery. Adding live examples for all of them is a separate
build, listed here so it is not mistaken for "tested live".

## Fix verification

All 12 real issues fixed one by one and re-tested: focused fix suite
17/17 pass; full audit re-run 105/106, deep 31/34, part-3 30/30 (the
remaining 4 are test-selector false positives — carousel, tree and
DataGrid columns pass in part-3; the form error is hidden and now also
cleared). Unit tests 33/33 pass. Screenshots:
`demo/screenshots/functional-audit-fingerprint.png`,
`demo/screenshots/functional-audit-dashboard.png`.
