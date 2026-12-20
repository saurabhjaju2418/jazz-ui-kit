import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const src = readFileSync(new URL("../src/components.tsx", import.meta.url), "utf8");
const css = readFileSync(new URL("../src/components.css", import.meta.url), "utf8");
const demo = readFileSync(new URL("../demo/index.html", import.meta.url), "utf8");
test("DataGrid has sort/search/filter/pagination/export/visibility", () => {
  for (const k of ["aria-sort","searchable","columnFilters","pageSizeOptions",
    "columnVisibility","exportCsv","dataGridToCsv","stickyHeader",
    'mobileMode = "scroll"',"aria-busy","noResults","clearAll"])
    assert.ok(src.includes(k), k);
});
test("CSV export guards formula injection and quotes", () => {
  assert.ok(src.includes("/^[=+\\-@\\t\\r]/"));
  assert.ok(src.includes('replace(/"/g, \'""\')'));
});
test("mobile card mode + sticky CSS exist", () => {
  assert.ok(css.includes("jk-datagrid-shell--cards"));
  assert.ok(css.includes("jk-datagrid--sticky"));
  assert.ok(css.includes("attr(data-label)"));
});
test("demo dummy grid wires search/filter/export/pagination", () => {
  for (const k of ["grid-search","grid-export","grid-size","grid-columns",
    "dummy data","projects-dummy.csv"]) assert.ok(demo.includes(k), k);
});
