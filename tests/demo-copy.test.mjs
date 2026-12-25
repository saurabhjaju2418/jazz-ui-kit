import test from 'node:test'; import assert from 'node:assert'; import fs from 'node:fs';
const demo = fs.readFileSync(new URL('../demo/index.html', import.meta.url), 'utf8');

test('per-component copy/download toolbars are injected generically', () => {
  for (const x of [
    'data-jk-copy-buttons="v1"',
    'JK-COPY-BUTTONS v1',
    '".demo-section"',
    '".demo-grid > *"',
    '"Copy HTML"',
    '"Copy React"',
    '"Copy CSS"',
    '"Download CSS"',
    'Every section and component card has Copy HTML, Copy React, Copy CSS',
  ]) assert.ok(demo.includes(x), x);
  // One toolbar per section at minimum: the injector loops sections, grid
  // children and direct blocks instead of hard-coding component names.
  assert.ok((demo.match(/class="demo-section"/g) || []).length >= 21);
});

test('CSS copy/download fetches kit CSS and labels extraction vs fallback', () => {
  for (const x of [
    'fetch("../src/" + file)',
    '"tokens.css", "themes.css", "components.css"',
    'matched rule(s) extracted from',
    'fallback: no per-component rules matched this block',
    'full bundle — no per-component rules matched',
    '"jazz-" + slugify(name) + ".css"',
    'text/css;charset=utf-8',
  ]) assert.ok(demo.includes(x), x);
});

test('clipboard fallback, toast feedback, React JSX conversion', () => {
  for (const x of [
    'navigator.clipboard.writeText',
    'document.execCommand("copy")',
    'document.getElementById("toast")',
    '"className"',
    '"htmlFor"',
    'defaultValue',
    'import "jazz-ui-kit/',
  ]) assert.ok(demo.includes(x), x);
});
