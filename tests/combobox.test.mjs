import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const demo = readFileSync(new URL("../demo/index.html", import.meta.url), "utf8");
const tsx = readFileSync(new URL("../src/components.tsx", import.meta.url), "utf8");
const css = readFileSync(new URL("../src/components.css", import.meta.url), "utf8");

test("demo combobox is a custom listbox, not native datalist (iOS Safari)", () => {
  assert.ok(!demo.includes("<datalist"), "datalist shows no dropdown on iOS");
  assert.match(demo, /id="demo-combobox"[^>]*role="combobox"/);
  assert.match(demo, /id="demo-cities" role="listbox"/);
  assert.match(demo, /aria-expanded/);
  assert.match(demo, /No cities match/);
  for (const city of ["Dubai", "Mumbai", "Pune", "Bengaluru"]) {
    assert.ok(demo.includes(`"${city}"`), city);
  }
  for (const key of ["ArrowDown", "ArrowUp", "Enter", "Escape"]) {
    assert.ok(demo.includes(`"${key}"`), key);
  }
});

test("react combobox filters live without pinning the selection", () => {
  assert.ok(!tsx.includes("|| o.value === current"));
  assert.match(tsx, /query === selectedText/);
  assert.match(tsx, /No matches for/);
});

test("listbox paints opaque above following glass cards", () => {
  assert.match(css, /\.jk-card:focus-within \{ position: relative; z-index: 30; \}/);
  assert.match(css, /linear-gradient\(var\(--jk-reading\), var\(--jk-reading\)\), var\(--jk-solid\)/);
});
