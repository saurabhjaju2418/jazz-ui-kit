/* Jazz UI Kit — Agent Flow vanilla driver (no dependencies).
   Markup: <section data-jk-af-approval> with [data-jk-af-approve],
   [data-jk-af-edit] buttons and a [data-jk-af-status] live region.
   Demo only: announces the choice, never publishes anything. */
(function () {
  "use strict";
  document.querySelectorAll("[data-jk-af-approval]").forEach(function (card) {
    var status = card.querySelector("[data-jk-af-status]");
    function say(text) { if (status) status.textContent = text; }
    var approve = card.querySelector("[data-jk-af-approve]");
    var edit = card.querySelector("[data-jk-af-edit]");
    if (approve) approve.addEventListener("click", function () {
      card.setAttribute("data-jk-af-choice", "approved");
      say("Approved in demo — your app decides what happens next.");
    });
    if (edit) edit.addEventListener("click", function () {
      card.setAttribute("data-jk-af-choice", "edit");
      say("Sent back for edits. The pipeline pauses here.");
    });
  });
})();
