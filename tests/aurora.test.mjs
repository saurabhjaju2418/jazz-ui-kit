import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const src = readFileSync(new URL("../src/aurora.tsx", import.meta.url), "utf8");
const css = readFileSync(new URL("../src/aurora.css", import.meta.url), "utf8");
const vanilla = readFileSync(new URL("../src/aurora.vanilla.js", import.meta.url), "utf8");
const index = readFileSync(new URL("../src/index.ts", import.meta.url), "utf8");
const demo = readFileSync(new URL("../demo/index.html", import.meta.url), "utf8");
const template = readFileSync(new URL("../templates/login.html", import.meta.url), "utf8");
const catalogue = JSON.parse(readFileSync(new URL("../ai/component-index.json", import.meta.url), "utf8"));

test("aurora exports both components, re-exported from index", () => {
  for (const name of ["AuroraBackground", "AuroraLogin"]) {
    assert.ok(src.includes(`export function ${name}(`), name);
    assert.ok(index.includes(name), `index: ${name}`);
    assert.ok(catalogue.components.some((c) => c.name === name), `catalogue: ${name}`);
  }
  assert.equal(catalogue.components.length, 165);
});
test("states: typing pulse, error storm+shake, success flood+split text", () => {
  for (const s of ['"idle"', '"typing"', '"error"', '"success"']) assert.ok(src.includes(s), s);
  assert.ok(src.includes("setPulse") && src.includes("jk-aurora-card--shake"));
  assert.ok(src.includes("[...text.welcome]")); // split-text letters
  assert.ok(css.includes("@keyframes jk-aurora-shake"));
  assert.ok(css.includes("@keyframes jk-aurora-letter"));
});
test("performance + motion safety: DPR cap, pause hidden, reduced motion", () => {
  assert.ok(src.includes("Math.min(window.devicePixelRatio || 1, 1.5)"));
  assert.ok(src.includes("visibilitychange"));
  assert.ok(src.includes("prefers-reduced-motion"));
  assert.ok(css.includes("prefers-reduced-motion"));
  assert.ok(css.includes("prefers-reduced-transparency"));
  assert.ok(vanilla.includes("visibilitychange") && vanilla.includes("1.5"));
});
test("demo password labelled, error explained, no raw HTML sinks", () => {
  assert.ok(src.includes("Demo only"));
  assert.ok(src.includes('role="alert"') && src.includes("aria-invalid"));
  assert.ok(!src.includes("dangerouslySetInnerHTML") && !src.includes("eval("));
  assert.ok(demo.includes('id="aurora-login"') && demo.includes("aurora.vanilla.js"));
  assert.ok(template.includes("tpl-style-aurora") && template.includes("data-jk-aurora"));
});
