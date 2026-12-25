/* ==========================================================================
   learning.js — Copy-to-clipboard code buttons for learning module pages
   (Module switching now uses true multipage HTML navigation.)
   ========================================================================== */

(function () {
  "use strict";

  function fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.top = "-9999px";
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (e) {
      ok = false;
    }
    document.body.removeChild(ta);
    return ok;
  }

  document.querySelectorAll(".copy-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var box = btn.closest(".code-box");
      if (!box) return;
      var codeEl = box.querySelector("pre code");
      if (!codeEl) return;
      var text = codeEl.textContent || "";

      function markCopied() {
        var orig = btn.getAttribute("data-label") || "Copy";
        btn.classList.add("copied");
        btn.textContent = "Copied!";
        if (window.SRBAnnounce) window.SRBAnnounce("Code copied to clipboard.");
        clearTimeout(btn._copyTimer);
        btn._copyTimer = setTimeout(function () {
          btn.classList.remove("copied");
          btn.textContent = orig;
        }, 1800);
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(markCopied).catch(function () {
          if (fallbackCopy(text)) markCopied();
        });
      } else if (fallbackCopy(text)) {
        markCopied();
      }
    });
  });
})();
