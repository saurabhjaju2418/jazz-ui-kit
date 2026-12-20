#!/usr/bin/env node
/* Jazz UI Kit — pick what you need.
   Usage:
     node scripts/pick.mjs Button Card ThemePicker [--out ./my-app/src]
     node scripts/pick.mjs --list [--category Forms] [--search table]
     node scripts/pick.mjs --category Forms --out ./out
   Copies ONLY the picked components' source (with their local type/helper
   dependencies), a CSS subset for their classes, tokens.css, and the
   shared modules they actually use (i18n / themes / security).
   Refuses to overwrite existing files unless --force. */
import { readFileSync, writeFileSync, mkdirSync, existsSync, lstatSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const index = JSON.parse(readFileSync(join(root, "ai/component-index.json"), "utf8"));
const catalogue = index.components;

const args = process.argv.slice(2);
const opt = { out: "./jazz-ui-picked", force: false, list: false, dryRun: false, category: null, search: null };
const names = [];
for (let i = 0; i < args.length; i++) {
  const a = args[i];
  if (a === "--out") opt.out = args[++i];
  else if (a === "--category") opt.category = args[++i];
  else if (a === "--search") opt.search = args[++i];
  else if (a === "--force") opt.force = true;
  else if (a === "--list") opt.list = true;
  else if (a === "--dry-run") opt.dryRun = true;
  else if (a === "--help" || a === "-h") { console.log("Usage: node scripts/pick.mjs <Component...> [--out dir] [--force]\n       node scripts/pick.mjs --list [--category Forms] [--search table]\n       node scripts/pick.mjs --category Forms [--out dir]"); process.exit(0); }
  else if (a.startsWith("--")) { console.error(`Unknown flag: ${a}`); process.exit(2); }
  else names.push(a);
}

const byLower = new Map(catalogue.map((c) => [c.name.toLowerCase(), c]));
let picked = [];
for (const n of names) {
  const hit = byLower.get(n.toLowerCase());
  if (!hit) {
    const near = catalogue.filter((c) => c.name.toLowerCase().includes(n.toLowerCase())).map((c) => c.name);
    console.error(`Unknown component: ${n}${near.length ? ` — did you mean: ${near.join(", ")}` : ""} (try --list)`);
    process.exit(2);
  }
  if (!picked.includes(hit)) picked.push(hit);
}
if (opt.category) {
  const inCat = catalogue.filter((c) => c.category.toLowerCase() === opt.category.toLowerCase());
  if (!inCat.length) {
    console.error(`Unknown category: ${opt.category}. Categories: ${[...new Set(catalogue.map((c) => c.category))].join(" | ")}`);
    process.exit(2);
  }
  for (const c of inCat) if (!picked.includes(c)) picked.push(c);
}
if (opt.list || (!picked.length && opt.search)) {
  let rows = catalogue;
  if (opt.category) rows = rows.filter((c) => c.category.toLowerCase() === opt.category.toLowerCase());
  if (opt.search) rows = rows.filter((c) => (c.name + " " + c.category).toLowerCase().includes(opt.search.toLowerCase()));
  for (const c of rows) console.log(`${c.name.padEnd(24)} ${c.category}`);
  console.log(`\n${rows.length} component(s). Pick: node scripts/pick.mjs ${rows.slice(0, 3).map((c) => c.name).join(" ")}`);
  process.exit(0);
}
if (!picked.length) { console.error("Nothing picked. Example: node scripts/pick.mjs Button Card ThemePicker"); process.exit(2); }

/* ---- extract component source + local dependencies ---- */
const src = ["src/components.tsx", "src/variants.tsx", "src/aurora.tsx", "src/login-animations.tsx", "src/agent-flow.tsx"]
  .filter((f) => existsSync(join(root, f)))
  .map((f) => readFileSync(join(root, f), "utf8")).join("\n");
const declRe = /^(?:export\s+)?(?:default\s+)?(function|interface|type|const|class)\s+([A-Za-z_$][\w$]*)/gm;
const starts = [];
let m;
while ((m = declRe.exec(src))) starts.push({ name: m[2], at: m.index });
const decls = new Map();
starts.forEach((s, i) => {
  const end = i + 1 < starts.length ? starts[i + 1].at : src.length;
  let body = src.slice(s.at, end).replace(/\s+$/, "") + "\n";
  // strip trailing section banner comments belonging to the next decl
  body = body.replace(/\n\/\* -+[^*]*-+ \*\/\s*$/, "\n");
  if (!decls.has(s.name)) decls.set(s.name, body);
});
const wanted = new Set();
const queue = picked.map((c) => c.name);
while (queue.length) {
  const name = queue.pop();
  if (wanted.has(name) || !decls.has(name)) continue;
  wanted.add(name);
  const body = decls.get(name)
    .replace(/\/\*[\s\S]*?\*\//g, "").replace(/"(?:\\.|[^"\\])*"/g, '""')
    .replace(/'(?:\\.|[^'\\])*'/g, "''").replace(/`(?:\\.|[^`\\])*`/g, "``");
  for (const other of decls.keys())
    if (other !== name && new RegExp(`\\b${other}\\b`).test(body)) queue.push(other);
}
const missing = picked.filter((c) => !decls.has(c.name));
if (missing.length) { console.error(`No source found for: ${missing.map((c) => c.name).join(", ")}`); process.exit(1); }
const ordered = starts.map((s) => s.name).filter((n, i, a) => wanted.has(n) && a.indexOf(n) === i);
const code = ordered.map((n) => decls.get(n)).join("\n");

const hooks = ["useEffect", "useId", "useRef", "useState", "useMemo", "useCallback"].filter((h) => new RegExp(`\\b${h}\\b`).test(code));
const shared = [];
const importLines = [`import React${hooks.length ? `, { ${hooks.join(", ")} }` : ""} from "react";`];
if (/\b(LOCALES|translate|Locale)\b/.test(code)) { shared.push("i18n.ts"); importLines.push(`import { LOCALES, t as translate, type Locale } from "./i18n";`); }
if (/\b(JAZZ_THEMES|JazzThemeCategory|applyJazzTheme)\b/.test(code)) { shared.push("themes.ts", "themes.css"); const themeNames = ["JAZZ_THEMES", "applyJazzTheme"].filter((n) => new RegExp(`\\b${n}\\b`).test(code));
  importLines.push(`import { ${themeNames.join(", ")}, type JazzThemeCategory } from "./themes";`); }
if (/\b(safeUrl|escapeHtml)\b/.test(code)) { shared.push("security.ts"); importLines.push(`import { safeUrl } from "./security";`); }
const pickedTsx = `/* Picked from Jazz UI Kit (MIT, Saurabh Jaju): ${picked.map((c) => c.name).join(", ")}.\n   Import "./tokens.css" then "./picked.css" once in your app entry. */\n${importLines.join("\n")}\n\n${code}`;

/* ---- CSS subset for picked classes ---- */
const classes = [...new Set(picked.flatMap((c) => c.cssClasses || []))];
const cssAll = readFileSync(join(root, "src/components.css"), "utf8");
function splitRules(css) {
  const rules = []; let depth = 0, start = 0;
  for (let i = 0; i < css.length; i++) {
    if (css[i] === "{") depth++;
    else if (css[i] === "}") { depth--; if (!depth) { rules.push(css.slice(start, i + 1)); start = i + 1; } }
  }
  return rules.map((r) => r.trim()).filter(Boolean);
}
function keepRule(rule) {
  const sel = rule.slice(0, rule.indexOf("{"));
  if (sel.startsWith("@keyframes")) return false; // re-added below if referenced
  if (!sel.includes(".jk-")) return true; // element / :root rules
  return classes.some((cl) => new RegExp(`\\.${cl}(?![\\w-])`).test(sel)) ||
    /\.jk-(row|stack|sr-only|faint|hint|error|label|icon)(?![\w-])/.test(sel);
}
function filterCss(css) {
  const kept = [];
  for (const rule of splitRules(css.replace(/\/\*[\s\S]*?\*\//g, ""))) {
    if (rule.startsWith("@media") || rule.startsWith("@supports")) {
      const inner = rule.slice(rule.indexOf("{") + 1, -1);
      const innerKept = splitRules(inner).filter(keepRule);
      if (innerKept.length) kept.push(`${rule.slice(0, rule.indexOf("{")).trim()} {\n${innerKept.join("\n")}\n}`);
    } else if (keepRule(rule)) kept.push(rule);
  }
  return kept;
}
let keptCss = filterCss(cssAll);
const animNames = new Set([...keptCss.join("\n").matchAll(/animation(?:-name)?:\s*([a-zA-Z][\w-]*)/g)].map((x) => x[1]));
for (const rule of splitRules(cssAll.replace(/\/\*[\s\S]*?\*\//g, "")))
  if (rule.startsWith("@keyframes") && animNames.has(rule.split(/\s+/)[1])) keptCss.push(rule);
let extraCss = "";
if (picked.some((c) => c.category === "Aurora login"))
  extraCss += "\n" + readFileSync(join(root, "src/aurora.css"), "utf8");
if (picked.some((c) => c.category === "Animated login"))
  extraCss += "\n" + readFileSync(join(root, "src/login-animations.css"), "utf8");
if (picked.some((c) => c.category === "Agent flow"))
  extraCss += "\n" + readFileSync(join(root, "src/agent-flow.css"), "utf8");
const pickedCss = `/* Jazz UI Kit CSS subset for: ${picked.map((c) => c.name).join(", ")} (MIT) */\n${keptCss.join("\n\n")}\n${extraCss}`;

const files = new Map([
  ["picked.tsx", pickedTsx],
  ["picked.css", pickedCss],
  ["tokens.css", readFileSync(join(root, "src/tokens.css"), "utf8")],
]);
for (const f of shared) files.set(f, readFileSync(join(root, "src", f), "utf8"));
const manifest = {
  kit: "jazz-ui-kit", version: index.version, licence: "MIT",
  picked: picked.map((c) => ({ name: c.name, category: c.category, cssClasses: c.cssClasses })),
  files: [...files.keys()], sharedModules: shared,
  importExample: `import { ${picked.map((c) => c.name).join(", ")} } from "./picked";`,
  cssOrder: ["tokens.css", ...(shared.includes("themes.css") ? ["themes.css"] : []), "picked.css"],
};
files.set("manifest.json", JSON.stringify(manifest, null, 2) + "\n");
files.set("README-picked.md",
  `# Picked from Jazz UI Kit\n\nComponents: ${picked.map((c) => c.name).join(", ")}\n\n` +
  "```tsx\nimport \"./tokens.css\";\n" + (shared.includes("themes.css") ? "import \"./themes.css\";\n" : "") +
  `import \"./picked.css\";\n${manifest.importExample}\n\`\`\`\n\nMIT licence — keep the attribution comment in picked.tsx.\n`);

const outDir = resolve(opt.out);
if (existsSync(outDir) && lstatSync(outDir).isSymbolicLink()) { console.error(`Refusing symlinked output dir: ${outDir}`); process.exit(1); }
const clashes = [...files.keys()].filter((f) => existsSync(join(outDir, f)));
if (clashes.length && !opt.force && !opt.dryRun) {
  console.error(`Refusing to overwrite: ${clashes.join(", ")} in ${outDir} (use --force)`);
  process.exit(1);
}
if (opt.dryRun) {
  console.log(`Would pick ${picked.length} component(s): ${picked.map((c) => c.name).join(", ")}`);
  for (const [f, body] of files) console.log(`  ${f} (${body.length} bytes)`);
  process.exit(0);
}
mkdirSync(outDir, { recursive: true });
for (const [f, body] of files) writeFileSync(join(outDir, f), body);
console.log(`Picked ${picked.length} component(s): ${picked.map((c) => c.name).join(", ")}`);
console.log(`Wrote ${files.size} file(s) to ${outDir}: ${[...files.keys()].join(", ")}`);
console.log(manifest.importExample);
