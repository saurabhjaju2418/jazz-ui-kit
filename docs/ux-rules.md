# The 10 UX Rules

These rules apply to **every** project and application built with Jazz UI
Kit. They are merge blockers for contributions (see
[CONTRIBUTING.md](../CONTRIBUTING.md)), not suggestions. Each rule states the
plain meaning first, then how to apply it, then a do/don't.

---

## 1. Primary button in a consistent position

**Plain meaning:** the main action ("Continue", "Save", "Publish") is always
in the same place on every screen, so users never hunt for it.

- Pick one position per platform and keep it: e.g. bottom-inline-end of the
  form/dialog on desktop, full-width sticky bottom bar on phone.
- Secondary actions sit beside it in a predictable order (Cancel before
  Save in LTR reading order; mirror with logical properties in RTL).
- Only **one** primary button per view. If everything is primary, nothing is.

✅ Do: every dialog ends with `[Cancel] [Save]` in the same corner.
❌ Don't: Save top-right on one screen, bottom-left on the next.

## 2. Form labels above fields

**Plain meaning:** the label sits above its input, never only inside it as a
placeholder.

- Placeholders disappear while typing and are not labels. Use them, if at
  all, for a format example (`name@example.com`).
- `<label for="…">` is always wired to the input's `id`.
- Required fields say so in text ("Email (required)"), not by colour alone.

✅ Do: `Email` label above the field, hint below it.
❌ Don't: placeholder-only fields, or labels floating inside the box.

## 3. Error messages explain the fix

**Plain meaning:** an error tells the user how to fix it, not just that
something is wrong.

- Say what to enter: "Enter a valid email like name@example.com", not
  "Invalid input".
- Put the error next to the field, link it with `aria-describedby`, set
  `aria-invalid="true"`, and keep the user's typed value — never clear it.
- On submit with several errors, show a summary at the top that links to
  each field, and move focus to it.

✅ Do: "Password needs at least 8 characters — add 3 more."
❌ Don't: red border + "Error" with no explanation.

## 4. Preserve scroll position on back

**Plain meaning:** going back returns the user to exactly where they were.

- Lists, feeds and grids restore scroll (and expanded/filter state) when
  the user returns from a detail view.
- In SPAs, save `scrollY` per route/history entry and restore it on
  `popstate`; in multi-page sites, don't break the browser's built-in
  restoration with scroll-jacking or late layout shifts.
- Reserve space for images/skeletons so the page doesn't jump.

✅ Do: open item 40 in a list, go back, item 40 is still on screen.
❌ Don't: back always dumps the user at the top of a long list.

## 5. Show progress in multi-step flows

**Plain meaning:** if a task has steps, the user always knows where they are
and how much is left.

- Show "Step 2 of 4" in text **plus** a progress bar or step list — text
  alone is easy to miss, a bar alone doesn't say how many steps remain.
- Name the steps (Details → Review → Done) and mark completed ones with a
  check, not colour alone.
- Let users go back a step without losing entered data.

✅ Do: step header with names, checkmarks, and "Step 2 of 4".
❌ Don't: a 4-screen wizard with no indication it has 4 screens.

## 6. Selected state is never colour alone

**Plain meaning:** a selected item must be recognisable without relying on
colour — for colour-blind users, bright sunlight, and greyscale printing.

- Combine colour with at least one more signal: checkmark, underline, bold
  text, filled vs outline icon, border weight, or `aria-pressed`/
  `aria-selected` for assistive tech.
- Tabs: underline + bold. Chips: check icon + filled background. Nav:
  underline/indicator + stronger text.

✅ Do: selected chip shows a ✓ and a filled background.
❌ Don't: selected = slightly darker blue, nothing else changes.

## 7. Destructive actions separated from save/continue

**Plain meaning:** Delete/Revoke/Remove never sits right next to Save where
a slip of the thumb destroys data.

- Put destructive actions in their own area (a separate "Danger zone"
  section, or the opposite end of the dialog), styled as danger, and never
  as the primary button.
- Confirm destructive actions with a dialog that names the thing being
  deleted and what happens; offer Undo where possible instead of/in
  addition to confirmation.
- The confirm button repeats the verb ("Delete project"), never "OK".

✅ Do: Settings page ends with a separate Danger zone card.
❌ Don't: `[Save] [Delete]` side by side, same size, same style.

## 8. Empty states guide the next step

**Plain meaning:** an empty screen explains what belongs there and offers
the action to create the first item.

- Every empty state has: a short plain-language line, why it's empty (if
  not obvious), and one clear next action (button or link).
- Distinguish "nothing here yet" from "no results for your search" — the
  second offers "Clear search", not "Create".
- An empty state is not an error: no red, no warning icon.

✅ Do: "No projects yet. Create your first project to get started. [New project]"
❌ Don't: a blank white box, or "No data" with nowhere to go.

## 9. Explain why a button is disabled

**Plain meaning:** a greyed-out button with no reason is a dead end.

- Render the reason as visible text near the button and link it with
  `aria-describedby` (React: `disabledReason` prop; vanilla: a hint element
  referenced by the button).
- The reason names the fix: "Add a project first", "Enter your email to
  continue".
- Where feasible, prefer keeping the button enabled and explaining on tap —
  disabled buttons can't be focused or tapped, so the reason must be
  visible without interaction.

✅ Do: `[Publish — disabled]` with "Add a project first" beside it.
❌ Don't: disabled button, no text, user guessing.

## 10. Readable line lengths

**Plain meaning:** lines of text that are too long are hard to read; keep
them in a comfortable measure.

- Body text: **45–75 characters per line** (about `max-width: 65ch`).
- Long-form reading goes on the Reading tier in a column capped at ~65ch,
  even on wide screens — use the extra width for margins or a sidebar, not
  longer lines.
- Line height ~1.5 for body text; left-aligned (start-aligned in RTL),
  never justified, for UI copy.

✅ Do: article column capped at 65ch inside a wide shell.
❌ Don't: paragraph stretching the full 1440px width of the monitor.

---

## Quick checklist (paste into PRs)

- [ ] One primary button, in the usual position
- [ ] Labels above fields, wired with `for`/`id`
- [ ] Every error explains the fix; typed values preserved
- [ ] Back restores scroll + state
- [ ] Multi-step flow shows named progress ("Step n of m")
- [ ] Selected = colour + check/underline/bold (never colour alone)
- [ ] Destructive actions separated, confirmed by name, Undo where possible
- [ ] Empty states offer the next action
- [ ] Disabled buttons show their reason
- [ ] Body text ≤ ~75 characters per line
