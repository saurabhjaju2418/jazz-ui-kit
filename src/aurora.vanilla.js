/* Jazz UI Kit — Aurora Login, vanilla edition (original).
   Usage: markup with [data-jk-aurora] wrapper containing
   canvas.jk-aurora__canvas, form[data-jk-aurora-form] with
   input[name=email], input[name=password], [data-jk-aurora-error],
   [data-jk-aurora-welcome]. Demo password via data-demo-password
   (default "aurora", labelled in the markup). No dependencies. */
(function () {
  "use strict";
  var COLOURS = {
    idle: ["#22d3ee", "#a78bfa", "#34d399"],
    typing: ["#38bdf8", "#c084fc", "#2dd4bf"],
    error: ["#ef4444", "#f97316", "#991b1b"],
    success: ["#34d399", "#22d3ee", "#facc15"]
  };
  function rgb(hex) {
    var n = parseInt(hex.slice(1), 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  function init(wrap) {
    var canvas = wrap.querySelector(".jk-aurora__canvas");
    var form = wrap.querySelector("[data-jk-aurora-form]");
    var card = wrap.querySelector(".jk-aurora-card");
    var error = wrap.querySelector("[data-jk-aurora-error]");
    var welcome = wrap.querySelector("[data-jk-aurora-welcome]");
    var state = "idle", pulse = 0, t = Math.random() * 1000;
    function setState(next) {
      state = next;
      wrap.className = wrap.className.replace(/jk-aurora--\w+/g, "").trim() +
        " jk-aurora--" + next;
      wrap.dataset.auroraState = next;
    }
    if (form) {
      form.addEventListener("input", function () {
        pulse = 1;
        if (state === "idle" || state === "error") {
          setState("typing");
          if (error) error.hidden = true;
        }
      });
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var pw = form.querySelector('[name="password"]');
        var demo = wrap.dataset.demoPassword || "aurora";
        if (pw && pw.value === demo) {
          setState("success");
          if (error) error.hidden = true;
          if (welcome) {
            var word = welcome.dataset.word || "Welcome";
            welcome.querySelector("h2").innerHTML = "";
            word.split("").forEach(function (ch, i) {
              var s = document.createElement("span");
              s.textContent = ch === " " ? "\u00A0" : ch;
              s.setAttribute("aria-hidden", "true");
              s.style.animationDelay = i * 70 + "ms";
              welcome.querySelector("h2").appendChild(s);
            });
            welcome.hidden = false;
            form.hidden = true;
          }
        } else {
          setState("error");
          if (error) error.hidden = false;
          if (pw) pw.setAttribute("aria-invalid", "true");
          if (card) {
            card.classList.remove("jk-aurora-card--shake");
            void card.offsetWidth; /* restart shake */
            card.classList.add("jk-aurora-card--shake");
          }
        }
      });
    }
    var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var ctx = !reduced && canvas && canvas.getContext("2d");
    if (!ctx) { wrap.classList.add("jk-aurora--still"); return; }
    var dpr = Math.min(window.devicePixelRatio || 1, 1.5); /* DPR cap */
    function resize() {
      var r = wrap.getBoundingClientRect();
      canvas.width = Math.max(1, Math.round(r.width * dpr));
      canvas.height = Math.max(1, Math.round(r.height * dpr));
    }
    resize();
    if (window.ResizeObserver) new ResizeObserver(resize).observe(wrap);
    var running = true;
    document.addEventListener("visibilitychange", function () { /* pause hidden */
      running = !document.hidden;
      if (running) requestAnimationFrame(frame);
    });
    function frame() {
      if (!running) return;
      t += 0.008;
      pulse *= 0.94;
      var w = canvas.width, h = canvas.height;
      var speed = state === "error" ? 3.2 : state === "success" ? 1.6 : 1;
      var amp = (state === "error" ? 0.16 : 0.10) + pulse * 0.08;
      var flood = state === "success" ? 0.55 : 0;
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";
      COLOURS[state].forEach(function (hex, i) {
        var c = rgb(hex);
        for (var pass = 0; pass < 3; pass++) {
          ctx.beginPath();
          var yBase = h * (0.22 + i * 0.2 + pass * 0.045);
          for (var x = 0; x <= w; x += Math.max(6, w / 90)) {
            var p = x / w;
            var y = yBase +
              Math.sin(p * 5.2 + t * speed * (1 + i * 0.35) + i * 2.1) * h * amp +
              Math.sin(p * 11 + t * speed * 1.7 + pass) * h * amp * 0.35;
            if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
          }
          var grad = ctx.createLinearGradient(0, 0, w, 0);
          var a = Math.min(0.85, (0.16 - pass * 0.045) * (1 + pulse * 1.6) + flood * 0.22);
          grad.addColorStop(0, "rgba(" + c + ",0)");
          grad.addColorStop(0.5, "rgba(" + c + "," + a + ")");
          grad.addColorStop(1, "rgba(" + c + ",0)");
          ctx.strokeStyle = grad;
          ctx.lineWidth = h * (0.16 - pass * 0.04) * (1 + flood);
          ctx.lineCap = "round";
          ctx.stroke();
        }
      });
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }
  document.querySelectorAll("[data-jk-aurora]").forEach(init);
})();
