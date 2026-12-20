import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const src = readFileSync(new URL("../src/variants.tsx", import.meta.url), "utf8");
const css = readFileSync(new URL("../src/variants.css", import.meta.url), "utf8");
const index = readFileSync(new URL("../src/index.ts", import.meta.url), "utf8");
const demo = readFileSync(new URL("../demo/index.html", import.meta.url), "utf8");

const EXPECTED = [
  "Reveal","Stagger","HoverLift","PageTransition","AnimatedBackground",
  "LoginSplit","LoginGlassCard","LoginOtp","LoginSocial","LoginMagicLink",
  "LoginBiometric","LoginMinimal","LoginAnimated",
  "ThemePickerList","ThemePickerDock","ThemePickerFloating","ThemePreviewCard","ThemeSwitcherBar",
  "StatCard","KpiCard","ChartWidget","ActivityWidget","TableWidget","MapWidget",
  "CalendarWidget","ProgressWidget","QuickActions",
  "HeaderSimple","HeaderGlass","HeaderCentered","HeaderWithSearch","HeaderAnnouncement",
  "FooterSimple","FooterColumns","FooterGlass","FooterNewsletter","FooterMinimal",
  "SidebarCollapsed","SidebarFloating","SidebarGlass","SidebarTree","SidebarProfile",
  "NavbarPill","NavbarGlass","NavbarMegaMenu","NavbarMobileDrawer","BottomNav",
  "BreadcrumbPill","BreadcrumbGlass","BreadcrumbDropdown","BreadcrumbSteps","BreadcrumbBack",
];
test("variant pack exports 52 components, all re-exported from index", () => {
  assert.equal(EXPECTED.length, 52);
  for (const name of EXPECTED) {
    assert.ok(src.includes(`export function ${name}(`), name);
    assert.ok(index.includes(name), `index: ${name}`);
  }
});
test("animations respect reduced motion + transparency", () => {
  assert.ok(css.includes("prefers-reduced-motion"));
  assert.ok(css.includes("prefers-reduced-transparency"));
  for (const k of ["jk-fade","jk-slide-up","jk-scale-in","jk-blur-in","jk-drift"])
    assert.ok(css.includes(`@keyframes ${k}`), k);
});
test("variants are safe: safeUrl links, no raw HTML sinks", () => {
  assert.ok(!src.includes("dangerouslySetInnerHTML"));
  assert.ok(!src.includes("eval("));
  assert.ok((src.match(/safeUrl\(/g) || []).length >= 10);
});
test("a11y: aria-current/pressed/expanded, labels, 48px targets in CSS", () => {
  for (const k of ["aria-current","aria-pressed","aria-expanded","aria-label"])
    assert.ok(src.includes(k), k);
  assert.ok(css.includes("min-height: var(--jk-target)"));
  assert.ok(css.includes("env(safe-area-inset-bottom)"));
});
test("demo gallery shows every variant category with dummy data", () => {
  for (const id of ["variants-login","variants-themes","variants-dashboard",
    "variants-header","variants-footer","variants-sidebar","variants-navbar",
    "variants-breadcrumbs","variants-animation"])
    assert.ok(demo.includes(`id="${id}"`), id);
  assert.ok(demo.includes("variants.css"));
});
