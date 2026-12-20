# Jazz Icons

Original stroke icon set for **Jazz UI Kit** — **160 icons**, drawn from
scratch as simple geometric shapes (circles, rectangles, lines) for this kit.
No third-party icon paths are copied; the familiar 24×24 / 1.75-stroke
convention is followed so icons sit naturally beside other UI text.

- Grid: `viewBox="0 0 24 24"`
- Stroke: `1.75`, round caps and joins, `fill="none"`, `stroke="currentColor"`
- Recommended render size: 16–20px in UI, 24px standalone
- License: **MIT** (see below)

## Files

| File | What |
|---|---|
| `icons.json` | Machine-readable catalogue: `{ name, version, license, viewBox, strokeWidth, count, icons: [{ name, tags, svg }] }` where `svg` is the **inner markup** only (paths/circles), ready to wrap in your own `<svg>` |
| `icons.js` | Zero-dependency browser build. Exposes `window.JazzIcons` with the same data plus a render helper |

## Usage (browser)

```html
<script src="icons/icons.js"></script>
<script>
  // Render one icon as an SVG string
  document.getElementById("slot").innerHTML =
    JazzIcons.render("home", { size: 20 });

  // Accessible icon with a label
  JazzIcons.render("bell", { size: 18, label: "Notifications" });

  // Declarative: <span data-jazz-icon="search" data-size="18"></span>
  JazzIcons.mount();

  // Catalogue helpers
  JazzIcons.names();          // ["home", "menu", ...] (160)
  JazzIcons.search("chat");   // matches name or tags -> [message, ...]
  JazzIcons.byName["gem"];    // { name, tags, svg }
</script>
```

`render(name, { size, strokeWidth, className, label })` returns `""` for an
unknown name. Without `label`, the SVG is `aria-hidden` (decorative) — give
icon-only buttons their own `aria-label`.

## Usage (any framework / build step)

Read `icons.json` and wrap the inner markup:

```js
import data from "./icons/icons.json";
const icon = data.icons.find((i) => i.name === "gem");
const svg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
  stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"
  width="20" height="20" aria-hidden="true">${icon.svg}</svg>`;
```

## Categories covered

Navigation & UI (arrows, chevrons, menu, grid, search, settings…) ·
People & communication (user, mail, message, calendar, globe…) ·
Media (play, camera, image, music, mic, volume…) ·
Files & editing (file, folder, trash, pencil, save…) ·
Dev & data (code, terminal, database, server, cpu, git-branch, charts…) ·
Devices & commerce (smartphone, monitor, keyboard, scan, qr-code, receipt, truck, package…) ·
Nature & misc (sun, moon, leaf, coffee, gift, wallet, gem, sparkles…)

Full list with search tags: open `../demo/index.html` → Icon catalogue.

## Attribution & license

Jazz Icons are original work created for Jazz UI Kit and are released under
the MIT License. Attribution is appreciated but not required:

> Jazz Icons — part of Jazz UI Kit (MIT)

```
MIT License

Copyright (c) 2026 Jazz UI Kit contributors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```
