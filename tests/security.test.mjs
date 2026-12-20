import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { safeUrl, escapeHtml } from "../src/security.ts";
import { createI18n, sanitizeCatalog } from "../src/i18n.vanilla.js";

test("safeUrl blocks script-bearing schemes", () => {
  for (const bad of [
    "javascript:alert(1)", "JaVaScRiPt:alert(1)", " javascript:alert(1)",
    "java\tscript:alert(1)", "vbscript:msgbox", "data:text/html,<script>1</script>",
    "data:image/svg+xml,<svg onload=alert(1)>", "//evil.example/x",
    "file:///etc/passwd", "blob:https://x/1",
  ]) assert.equal(safeUrl(bad), undefined, bad);
});

test("safeUrl allows normal links and raster data images only when asked", () => {
  for (const ok of ["https://example.com", "http://a.b/c?d=e", "mailto:a@b.c",
    "tel:+971500000000", "/dashboard", "./settings", "#main", "pricing.html"])
    assert.equal(safeUrl(ok), ok);
  const png = "data:image/png;base64,iVBORw0KGgo=";
  assert.equal(safeUrl(png), undefined);
  assert.equal(safeUrl(png, { allowDataImage: true }), png);
  assert.equal(safeUrl("data:image/svg+xml;base64,PHN2Zz4=", { allowDataImage: true }), undefined);
});

test("escapeHtml escapes attribute breakers", () => {
  assert.equal(escapeHtml(`"><script>'&`), "&quot;&gt;&lt;script&gt;&#39;&amp;");
});

test("i18n catalogs cannot pollute prototypes", () => {
  const evil = JSON.parse('{"__proto__":{"polluted":true},"constructor":"x","save":"Save","n":42}');
  const clean = sanitizeCatalog(evil);
  assert.deepEqual(clean, { save: "Save" });
  assert.equal({}.polluted, undefined);
  const i18n = createI18n({ persist: false, applyToDocument: false });
  i18n.registerMessages("hi", evil);
  assert.equal({}.polluted, undefined);
  assert.equal(i18n.t("toString"), "toString"); // no prototype lookup leak
});

test("library has no HTML injection sinks", () => {
  for (const f of ["src/components.tsx", "src/i18n.ts", "src/i18n.vanilla.js", "src/themes.ts"]) {
    const src = readFileSync(new URL(`../${f}`, import.meta.url), "utf8");
    assert.ok(!/dangerouslySetInnerHTML|eval\(|new Function|document\.write/.test(src), f);
  }
});

test("icon renderer escapes label/className", async () => {
  const src = readFileSync(new URL("../icons/icons.js", import.meta.url), "utf8");
  const g = {};
  new Function("window", src)(g);
  const svg = g.JazzIcons.render("home", { label: '"><script>alert(1)</script>', className: 'x" onload="y', size: "20;evil" });
  assert.ok(!svg.includes("<script>"), svg);
  assert.ok(svg.includes("&quot;&gt;&lt;script&gt;"), svg);
  assert.ok(!svg.includes('onload="y'), svg);
});
