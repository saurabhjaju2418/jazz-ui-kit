/* Jazz UI Kit — vanilla dropdown dismissal.
   Auto-enhances <details class="jk-multi-select">, .jk-grid-columns,
   .jk-datagrid__columns and any [data-jk-dropdown] details:
   outside click/tap closes, Escape closes (focus back to summary),
   only one open at a time. Selecting inside stays open (multi-select);
   tapping anywhere else closes it. */
(function () {
  "use strict";
  var SEL = "details.jk-multi-select, details.jk-grid-columns," +
    " details.jk-datagrid__columns, details[data-jk-dropdown]";
  function all() { return Array.prototype.slice.call(document.querySelectorAll(SEL)); }
  function closeOthers(except) {
    all().forEach(function (d) { if (d !== except && d.open) d.open = false; });
    if (window.__jkCloseCombo) window.__jkCloseCombo();
    if (window.__jkCloseDrawer) window.__jkCloseDrawer();
  }
  document.addEventListener("toggle", function (ev) {
    var d = ev.target;
    if (d && d.matches && d.matches(SEL) && d.open) closeOthers(d);
  }, true);
  document.addEventListener("pointerdown", function (ev) {
    all().forEach(function (d) {
      if (d.open && !d.contains(ev.target)) d.open = false;
    });
  }, true);
  document.addEventListener("keydown", function (ev) {
    if (ev.key !== "Escape") return;
    all().forEach(function (d) {
      if (d.open) {
        d.open = false;
        var s = d.querySelector("summary");
        if (s) s.focus();
      }
    });
  });
  window.JazzDropdown = { closeAll: function () { closeOthers(null); } };
})();
