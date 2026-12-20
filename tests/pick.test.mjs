import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, existsSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const run = (args) => execFileSync("node", [join(root, "scripts/pick.mjs"), ...args], { encoding: "utf8" });

test("pick copies only picked components + used shared modules", () => {
  const out = mkdtempSync(join(tmpdir(), "jk-pick-"));
  run(["Button", "Card", "ThemePicker", "--out", out]);
  const tsx = readFileSync(join(out, "picked.tsx"), "utf8");
  assert.match(tsx, /export function Button/);
  assert.match(tsx, /export function ThemePicker/);
  assert.doesNotMatch(tsx, /export function DataGrid/);
  assert.ok(existsSync(join(out, "themes.css")), "ThemePicker pulls themes");
  assert.ok(existsSync(join(out, "picked.css")));
  const manifest = JSON.parse(readFileSync(join(out, "manifest.json"), "utf8"));
  assert.deepEqual(manifest.picked.map((c) => c.name), ["Button", "Card", "ThemePicker"]);
});
test("pick without themes does not copy themes/i18n", () => {
  const out = mkdtempSync(join(tmpdir(), "jk-pick-"));
  run(["Button", "--out", out]);
  assert.ok(!existsSync(join(out, "themes.css")));
  assert.ok(!existsSync(join(out, "i18n.ts")));
});
test("unknown component fails, list/search works, overwrite refused", () => {
  assert.throws(() => run(["NopeComponent"]));
  assert.match(run(["--list", "--search", "table"]), /Table/);
  const out = mkdtempSync(join(tmpdir(), "jk-pick-"));
  run(["Button", "--out", out]);
  assert.throws(() => run(["Button", "--out", out]), /Refusing to overwrite/);
});
