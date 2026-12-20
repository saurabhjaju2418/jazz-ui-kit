/* Jazz UI Kit — Animated Login, vanilla driver (no dependencies).
   Markup: <section class="jk-la jk-la--torch" data-jk-la data-demo-password="torch">
   Demo passwords are dummy data only; real apps must authenticate server-side. */
(function () {
  "use strict";
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function strength(pw) {
    var s = 0;
    if (pw.length >= 8) s++; if (pw.length >= 12) s++;
    if (/[a-z]/.test(pw) && /[A-Z]/.test(pw)) s++;
    if (/\d/.test(pw) && /[^A-Za-z0-9]/.test(pw)) s++;
    return Math.min(4, s);
  }
  document.querySelectorAll("[data-jk-la]").forEach(function (root) {
    var form = root.querySelector("form");
    var error = root.querySelector("[data-jk-la-error]");
    var success = root.querySelector("[data-jk-la-success]");
    var submitBtn = root.querySelector("[type=submit]");
    function setState(state) {
      root.classList.remove("jk-la--idle", "jk-la--busy", "jk-la--error", "jk-la--success");
      root.classList.add("jk-la--" + state);
      if (error) error.hidden = state !== "error";
      if (success) success.hidden = state !== "success";
      root.querySelectorAll("input").forEach(function (i) {
        if (state === "error") i.setAttribute("aria-invalid", "true");
        else i.removeAttribute("aria-invalid");
      });
    }
    root.querySelectorAll("input").forEach(function (i) {
      i.addEventListener("input", function () {
        if (root.classList.contains("jk-la--error")) setState("idle");
      });
    });
    /* OTP fingerprint draw */
    var otpInputs = Array.prototype.slice.call(root.querySelectorAll(".jk-la-otp input"));
    if (otpInputs.length) {
      var syncOtp = function () {
        var filled = otpInputs.filter(function (i) { return i.value; }).length;
        var ridges = root.querySelectorAll(".jk-la-fingerprint path");
        ridges.forEach(function (path, i) {
          var local = Math.max(0, Math.min(1,
            filled - (i * otpInputs.length) / ridges.length));
          path.style.strokeDashoffset = String(100 - local * 100);
          path.style.opacity = local > 0 ? "1" : "0.18";
        });
        if (submitBtn) submitBtn.disabled = filled < otpInputs.length;
      };
      otpInputs.forEach(function (input, i) {
        input.addEventListener("input", function () {
          var clean = input.value.replace(/\D/g, "");
          if (clean.length > 1) {
            otpInputs.forEach(function (el, k) { el.value = clean[k] || ""; });
            otpInputs[Math.min(clean.length, otpInputs.length - 1)].focus();
          } else {
            input.value = clean;
            if (clean && i < otpInputs.length - 1) otpInputs[i + 1].focus();
          }
          syncOtp();
        });
        input.addEventListener("keydown", function (e) {
          if (e.key === "Backspace" && !input.value && i > 0) otpInputs[i - 1].focus();
        });
      });
      syncOtp();
    }
    /* Password strength meter */
    var pw = root.querySelector("input[type=password], input[data-jk-la-password]");
    var bars = root.querySelectorAll(".jk-la-strength__bars span");
    var strengthText = root.querySelector("[data-jk-la-strength-text]");
    if (pw && bars.length) {
      pw.addEventListener("input", function () {
        var score = strength(pw.value);
        bars.forEach(function (b, i) {
          if (score > i) b.setAttribute("data-on", ""); else b.removeAttribute("data-on");
        });
        if (strengthText) strengthText.textContent = pw.value
          ? "Password strength: " + ["Too weak", "Weak", "Okay", "Strong", "Excellent"][score]
          : "Use 12+ characters with upper, lower, number and symbol.";
      });
    }
    /* Show / hide password */
    root.querySelectorAll(".jk-la-eye").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var field = root.querySelector("[data-jk-la-password]");
        if (!field) return;
        var show = field.type === "password";
        field.type = show ? "text" : "password";
        btn.textContent = show ? "Hide" : "Show";
        btn.setAttribute("aria-pressed", String(show));
        btn.setAttribute("aria-label", show ? "Hide password" : "Show password");
      });
    });
    /* Lamp cord */
    var cord = root.querySelector(".jk-la-lamp__cord");
    var lamp = root.querySelector(".jk-la-lamp");
    if (cord && lamp) cord.addEventListener("click", function () {
      var lit = !lamp.hasAttribute("data-lit");
      if (lit) lamp.setAttribute("data-lit", ""); else lamp.removeAttribute("data-lit");
      cord.setAttribute("aria-pressed", String(lit));
      cord.setAttribute("aria-label", lit
        ? "Pull cord to turn the lamp off" : "Pull cord to turn the lamp on");
    });
    /* Torch halo + glass parallax pointer tracking */
    var wrap = root.closest(".jk-la-torch-wrap, .jk-la-parallax-wrap");
    if (wrap && !reduced) wrap.addEventListener("pointermove", function (e) {
      var r = wrap.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      wrap.style.setProperty("--jk-la-x", x * 100 + "%");
      wrap.style.setProperty("--jk-la-y", y * 100 + "%");
      wrap.style.setProperty("--jk-la-px", String((x - 0.5) * 2));
      wrap.style.setProperty("--jk-la-py", String((y - 0.5) * 2));
    });
    /* Wave labels stay up when filled */
    root.querySelectorAll(".jk-la-wave input").forEach(function (input) {
      var sync = function () {
        var box = input.closest(".jk-la-wave");
        if (box) {
          if (input.value || document.activeElement === input) box.setAttribute("data-active", "");
          else box.removeAttribute("data-active");
        }
      };
      input.addEventListener("focus", sync);
      input.addEventListener("blur", sync);
      input.addEventListener("input", sync);
    });
    if (form) form.addEventListener("submit", function (e) {
      e.preventDefault();
      setState("busy");
      if (submitBtn) submitBtn.disabled = true;
      var label = submitBtn && submitBtn.querySelector(".jk-la-morph-button__label");
      var oldLabel = label ? label.textContent : "";
      if (label) label.textContent = "";
      if (submitBtn && root.classList.contains("jk-la--morph") &&
          !submitBtn.querySelector(".jk-la-spinner")) {
        var sp = document.createElement("span");
        sp.className = "jk-la-spinner"; sp.setAttribute("aria-hidden", "true");
        submitBtn.appendChild(sp);
      }
      var entered = otpInputs.length
        ? otpInputs.map(function (i) { return i.value; }).join("")
        : (pw ? pw.value : "");
      var expected = root.getAttribute("data-demo-password") || "";
      setTimeout(function () {
        var ok = entered === expected;
        setState(ok ? "success" : "error");
        var sp2 = submitBtn && submitBtn.querySelector(".jk-la-spinner");
        if (sp2) sp2.remove();
        if (label) label.textContent = ok ? "✓" : oldLabel;
        if (submitBtn) submitBtn.disabled = ok;
      }, reduced ? 0 : 650);
    });
  });
})();
