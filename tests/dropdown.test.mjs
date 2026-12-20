import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const read = (p) => readFileSync(new URL("../" + p, import.meta.url), "utf8");

test("shared dismiss: outside pointer, Escape, one open at a time", () => {
  const s = read("src/dismiss.ts");
  assert.match(s, /pointerdown/);
  assert.match(s, /Escape/);
  assert.match(s, /current\.close\(\)/);
});
test("all React dropdowns use shared dismiss", () => {
  const c = read("src/components.tsx"), v = read("src/variants.tsx");
  assert.equal((c.match(/useDropdownDismiss\(/g) || []).length, 6);
  assert.equal((v.match(/useDropdownDismiss\(/g) || []).length, 4);
});
test("vanilla + demo + templates wired", () => {
  assert.match(read("src/dropdown.vanilla.js"), /jk-multi-select/);
  assert.match(read("demo/index.html"), /dropdown\.vanilla\.js/);
  for (const t of ["dashboard","landing","login","portfolio","pricing","settings"])
    assert.match(read(`templates/${t}.html`), /dropdown\.vanilla\.js/);
});
