/* ==========================================================================
   main.js — Theme toggle, mobile nav, ambient aura parallax, reveal & lightbox
   Multipage-ready | Vanilla JS only
   ========================================================================== */

(function () {
  "use strict";

  /* ---------- Accessible Live Announcer ---------- */
  function announce(msg) {
    var el = document.getElementById("live-announcer");
    if (!el) return;
    el.textContent = "";
    setTimeout(function () { el.textContent = msg; }, 20);
  }
  window.SRBAnnounce = announce;

  /* ---------- Theme Toggle (Light / Dark) ---------- */
  var root = document.documentElement;
  var themeBtn = document.getElementById("theme-toggle");
  var sunSvg = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>';
  var moonSvg = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>';

  function getActiveTheme() {
    return root.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    if (themeBtn) {
      var isDark = theme === "dark";
      themeBtn.innerHTML = isDark ? sunSvg : moonSvg;
      themeBtn.setAttribute("aria-label", isDark ? "Switch to light theme" : "Switch to dark theme");
      themeBtn.setAttribute("title", isDark ? "Switch to light theme" : "Switch to dark theme");
    }
  }

  try {
    var saved = localStorage.getItem("srb-theme");
    if (saved === "dark" || saved === "light") {
      applyTheme(saved);
    }
  } catch (e) {
    // localStorage may be disabled
  }

  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var next = getActiveTheme() === "dark" ? "light" : "dark";
      applyTheme(next);
      try { localStorage.setItem("srb-theme", next); } catch (e) {}
      announce("Switched to " + next + " theme.");
    });
  }

  /* ---------- Mobile Navigation ---------- */
  var navToggle = document.getElementById("nav-toggle");
  var siteNav = document.getElementById("site-nav");

  function closeNav() {
    if (!siteNav || !navToggle) return;
    siteNav.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open navigation menu");
  }

  if (navToggle && siteNav) {
    navToggle.addEventListener("click", function () {
      var isOpen = siteNav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
      navToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
    });

    siteNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeNav);
    });

    document.addEventListener("click", function (ev) {
      if (!siteNav.classList.contains("open")) return;
      if (!siteNav.contains(ev.target) && !navToggle.contains(ev.target)) {
        closeNav();
      }
    });

    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape" && siteNav.classList.contains("open")) {
        closeNav();
        navToggle.focus();
      }
    });
  }

  /* ---------- Ambient AURA Bloom Mouse Parallax ---------- */
  var blooms = Array.prototype.slice.call(document.querySelectorAll(".aura-container .bloom"));
  var prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!prefersReduced && blooms.length) {
    document.addEventListener("mousemove", function (ev) {
      var xPct = ev.clientX / window.innerWidth;
      var yPct = ev.clientY / window.innerHeight;
      blooms.forEach(function (bloom, index) {
        var shift = (index + 1) * 30;
        var x = (xPct - 0.5) * shift;
        var y = (yPct - 0.5) * shift;
        bloom.style.transform = "translate(" + x.toFixed(1) + "px, " + y.toFixed(1) + "px)";
      });
    }, { passive: true });
  }

  /* ---------- Scroll Reveal ---------- */
  var revealEls = Array.prototype.slice.call(document.querySelectorAll(".reveal"));

  if (prefersReduced || !("IntersectionObserver" in window)) {
    revealEls.forEach(function (el) { el.classList.add("visible"); });
  } else {
    var revealObs = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.05, rootMargin: "0px 0px -20px 0px" });
    revealEls.forEach(function (el) { revealObs.observe(el); });
  }

  /* ---------- Accessible Image Lightbox (Projects Page) ---------- */
  var lightbox = document.getElementById("lightbox");
  var lbImg = document.getElementById("lightbox-img");
  var lbCaption = document.getElementById("lightbox-caption");
  var lbClose = document.getElementById("lightbox-close");
  var lbPrev = document.getElementById("lightbox-prev");
  var lbNext = document.getElementById("lightbox-next");
  var triggers = Array.prototype.slice.call(document.querySelectorAll("[data-lightbox]"));
  var currentIndex = -1;
  var lastFocused = null;

  function renderLightbox(index) {
    if (!triggers.length) return;
    currentIndex = (index + triggers.length) % triggers.length;
    var item = triggers[currentIndex];
    var img = item.querySelector("img") || item;
    lbImg.src = item.getAttribute("data-src") || img.getAttribute("src") || "";
    lbImg.alt = item.getAttribute("data-caption") || img.getAttribute("alt") || "Project visual";
    lbCaption.textContent = (currentIndex + 1) + " / " + triggers.length + " — " + (item.getAttribute("data-caption") || img.getAttribute("alt") || "");
  }

  function openLightbox(index, triggerEl) {
    if (!lightbox) return;
    lastFocused = triggerEl || document.activeElement;
    renderLightbox(index);
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    if (lbClose) lbClose.focus();
  }

  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.style.overflow = "";
    lbImg.src = "";
    if (lastFocused && typeof lastFocused.focus === "function") {
      lastFocused.focus();
    }
  }

  if (lightbox && triggers.length) {
    triggers.forEach(function (el, idx) {
      el.addEventListener("click", function () { openLightbox(idx, el); });
    });
    if (lbClose) lbClose.addEventListener("click", closeLightbox);
    if (lbPrev) lbPrev.addEventListener("click", function () { renderLightbox(currentIndex - 1); });
    if (lbNext) lbNext.addEventListener("click", function () { renderLightbox(currentIndex + 1); });

    lightbox.addEventListener("click", function (ev) {
      if (ev.target === lightbox) closeLightbox();
    });

    document.addEventListener("keydown", function (ev) {
      if (lightbox.hidden) return;
      if (ev.key === "Escape") closeLightbox();
      else if (ev.key === "ArrowLeft") renderLightbox(currentIndex - 1);
      else if (ev.key === "ArrowRight") renderLightbox(currentIndex + 1);
    });
  }
})();
