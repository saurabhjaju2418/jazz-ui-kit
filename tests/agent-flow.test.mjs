import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const src = readFileSync(new URL("../src/agent-flow.tsx", import.meta.url), "utf8");
const css = readFileSync(new URL("../src/agent-flow.css", import.meta.url), "utf8");
const vanilla = readFileSync(new URL("../src/agent-flow.vanilla.js", import.meta.url), "utf8");
const index = readFileSync(new URL("../src/index.ts", import.meta.url), "utf8");
const demo = readFileSync(new URL("../demo/index.html", import.meta.url), "utf8");
const catalogue = JSON.parse(readFileSync(new URL("../ai/component-index.json", import.meta.url), "utf8"));
const NAMES = ["AgentFlowCanvas", "StagePill", "AgentGroupCard", "KnowledgePanel", "StyleMeter",
  "EditorTimeline", "ApprovalCard", "UploadRail", "StatusTerminal", "PauseGuardrails"];

test("all 10 agent-flow components exported, re-exported, catalogued (182 total)", () => {
  for (const name of NAMES) {
    assert.ok(src.includes(`export function ${name}(`), name);
    assert.ok(index.includes(name), `index: ${name}`);
    assert.ok(catalogue.components.some((c) => c.name === name), `catalogue: ${name}`);
  }
  assert.equal(catalogue.components.length, 182);
});
test("signature visuals: dotted canvas, dashed connectors, stage pill, timeline", () => {
  assert.ok(css.includes("radial-gradient(circle") && css.includes("background-size:22px"));
  assert.ok(css.includes("stroke-dasharray") && css.includes("@keyframes jk-af-flow"));
  assert.ok(src.includes("jk-af-stage__count") && src.includes("padStart"));
  assert.ok(src.includes("jk-af-timeline__head") && src.includes("jk-af-clip"));
  assert.ok(src.includes("DEFAULT_AGENTS") && (src.match(/status:/g) || []).length >= 5);
});
test("human gate + a11y: approve/edit callbacks, status text, progressbars, motion safety", () => {
  assert.ok(src.includes("onApprove") && src.includes("onEdit"));
  assert.ok(src.includes('aria-live="polite"') && src.includes('role="progressbar"'));
  assert.ok(src.includes("STATUS_LABEL") && src.includes("jk-sr-only"));
  assert.ok(css.includes("prefers-reduced-motion") && css.includes("prefers-reduced-transparency"));
  assert.ok(!src.includes("dangerouslySetInnerHTML") && !src.includes("eval("));
  assert.ok(!vanilla.includes("innerHTML"));
});
test("demo section with dummy data + vanilla driver", () => {
  assert.ok(demo.includes('id="agent-flow"'));
  assert.ok(demo.includes("agent-flow.css") && demo.includes("agent-flow.vanilla.js"));
  assert.ok(demo.includes("data-jk-af-approval") && demo.includes("Dummy data"));
});
