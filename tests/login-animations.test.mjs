import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const src = readFileSync(new URL("../src/login-animations.tsx", import.meta.url), "utf8");
const css = readFileSync(new URL("../src/login-animations.css", import.meta.url), "utf8");
const vanilla = readFileSync(new URL("../src/login-animations.vanilla.js", import.meta.url), "utf8");
const index = readFileSync(new URL("../src/index.ts", import.meta.url), "utf8");
const demo = readFileSync(new URL("../demo/index.html", import.meta.url), "utf8");
const catalogue = JSON.parse(readFileSync(new URL("../ai/component-index.json", import.meta.url), "utf8"));
const NAMES = ["OtpFingerprintLogin", "PasswordMorphLogin", "TorchHaloLogin",
  "LampPullLogin", "GlassParallaxLogin", "WaveLabelLogin", "ElectricBorderLogin"];

test("all 7 animated logins exported, re-exported, catalogued (182 total)", () => {
  for (const name of NAMES) {
    assert.ok(src.includes(`export function ${name}(`), name);
    assert.ok(index.includes(name), `index: ${name}`);
    assert.ok(catalogue.components.some((c) => c.name === name), `catalogue: ${name}`);
  }
  assert.equal(catalogue.components.length, 182);
});
test("each pattern's signature animation exists", () => {
  assert.ok(src.includes("jk-la-fingerprint") && src.includes("strokeDashoffset") && vanilla.includes("jk-la-fingerprint path"));
  assert.ok(src.includes("passwordStrength") && css.includes("jk-la-morph-button"));
  assert.ok(css.includes("jk-la-torch-wrap") && css.includes("--jk-la-x"));
  assert.ok(src.includes("jk-la-lamp__cord") && src.includes("aria-pressed={lit}"));
  assert.ok(css.includes("jk-la-orb--a") && css.includes("--jk-la-px"));
  assert.ok(src.includes("transitionDelay") && css.includes("jk-la-wave"));
  assert.ok(css.includes("@keyframes jk-la-electric") && css.includes("stroke-dasharray"));
});
test("a11y + motion safety: labels, alerts, reduced motion/transparency", () => {
  assert.ok(src.includes('role="alert"') && src.includes('role="status"'));
  assert.ok(src.includes("aria-invalid") && src.includes("autoComplete"));
  assert.ok(css.includes("prefers-reduced-motion") && css.includes("prefers-reduced-transparency"));
  assert.ok(src.includes("prefers-reduced-motion"));
  assert.ok(!src.includes("dangerouslySetInnerHTML") && !src.includes("eval("));
  assert.ok(!vanilla.includes("innerHTML"));
});
test("demo section with labelled dummy passwords + vanilla driver", () => {
  assert.ok(demo.includes('id="login-animations"'));
  assert.ok(demo.includes("login-animations.css") && demo.includes("login-animations.vanilla.js"));
  for (const pw of ["123456", "Jazz@2026", "torch", "lamp", "glass", "wave", "electric"])
    assert.ok(demo.includes(pw), `demo password ${pw}`);
  assert.ok(demo.includes("Demo only"));
});
