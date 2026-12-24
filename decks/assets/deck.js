/* Tusk deck engine. Inlined into every deck by scripts/build_decks.py. */
(function () {
  "use strict";
  var root = document.documentElement;
  var $ = function (id) { return document.getElementById(id); };
  var stage = $("stage"), prev = $("prev"), next = $("next"), theme = $("theme"), full = $("full");
  var prep = /[?&]prep=1(&|$)/.test(location.search);
  root.classList.add("js");
  root.classList.toggle("prep", prep);

  var slides = Array.prototype.slice.call(document.querySelectorAll(".slide")).filter(function (s) {
    return prep || !s.hasAttribute("data-internal");
  });
  var at = -1;

  /* The hash is the slide's fixed number (1 to 12), so a link means the same slide in both modes. */
  function number(s) { return parseInt(s.getAttribute("data-n"), 10); }
  function fromHash() {
    var n = parseInt(location.hash.slice(1), 10);
    if (isNaN(n)) return 0;
    for (var i = 0; i < slides.length; i++) if (number(slides[i]) >= n) return i;
    return slides.length - 1;
  }

  function hint() {
    var s = slides[at];
    $("more").classList.toggle("show", s.scrollHeight - s.clientHeight - s.scrollTop > 24);
  }

  function show(i) {
    i = Math.max(0, Math.min(slides.length - 1, i));
    if (i === at) return;
    var s = slides[i];
    s.style.setProperty("--from", at < 0 ? "0" : i > at ? "1.5rem" : "-1.5rem");
    if (at >= 0) slides[at].classList.remove("on");
    s.classList.add("on");
    s.scrollTop = 0;
    at = i;
    $("count").textContent = (i + 1) + " / " + slides.length;
    $("fill").style.transform = "scaleX(" + (i + 1) / slides.length + ")";
    $("live").textContent = "Slide " + (i + 1) + " of " + slides.length + ": " + s.querySelector("h1,h2").textContent;
    /* Move focus off a button before disabling it, or the keyboard loses its place. */
    if (i === 0 && document.activeElement === prev) next.focus();
    if (i === slides.length - 1 && document.activeElement === next) prev.focus();
    prev.disabled = i === 0;
    next.disabled = i === slides.length - 1;
    var hash = "#" + number(s);
    if (location.hash !== hash) {
      try { history.replaceState(null, "", hash); } catch (e) { location.hash = hash; }
    }
    hint();
  }
  function go(step) { show(at + step); }

  prev.addEventListener("click", function () { go(-1); });
  next.addEventListener("click", function () { go(1); });
  window.addEventListener("hashchange", function () { show(fromHash()); });
  window.addEventListener("resize", hint);
  slides.forEach(function (s) { s.addEventListener("scroll", hint, { passive: true }); });

  document.addEventListener("keydown", function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    var onControl = e.target.closest && e.target.closest("button,a");
    switch (e.key) {
      case "ArrowRight": case "PageDown": go(1); break;
      case "ArrowLeft": case "PageUp": go(-1); break;
      case " ": if (onControl) return; go(e.shiftKey ? -1 : 1); break;
      case "Home": show(0); break;
      case "End": show(slides.length - 1); break;
      case "ArrowDown": slides[at].scrollTop += 80; break;
      case "ArrowUp": slides[at].scrollTop -= 80; break;
      default: return;
    }
    e.preventDefault();
  });

  /* Swipe: clearly sideways, one finger, not zoomed in, not from the edge iOS uses for "back". */
  var start = null;
  stage.addEventListener("touchstart", function (e) {
    var t = e.touches[0], zoomed = window.visualViewport && window.visualViewport.scale > 1.05;
    start = e.touches.length === 1 && !zoomed && t.clientX > 20 && t.clientX < window.innerWidth - 20
      ? { x: t.clientX, y: t.clientY, time: Date.now() } : null;
  }, { passive: true });
  stage.addEventListener("touchend", function (e) {
    if (!start) return;
    var t = e.changedTouches[0], dx = t.clientX - start.x, dy = t.clientY - start.y;
    var ok = Date.now() - start.time < 900 && Math.abs(dx) > 48 && Math.abs(dx) > 1.5 * Math.abs(dy);
    start = null;
    if (ok) go(dx < 0 ? 1 : -1);
  }, { passive: true });
  stage.addEventListener("touchcancel", function () { start = null; }, { passive: true });

  /* Theme */
  var system = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : { matches: false };
  function isDark() {
    var set = root.getAttribute("data-theme");
    return set ? set === "dark" : system.matches;
  }
  function label() { theme.setAttribute("aria-label", isDark() ? "Switch to light theme" : "Switch to dark theme"); }
  theme.addEventListener("click", function () {
    var to = isDark() ? "light" : "dark";
    root.setAttribute("data-theme", to);
    try { localStorage.setItem("tusk-theme", to); } catch (e) { /* private mode: the choice lasts for this visit */ }
    label();
  });
  if (system.addEventListener) system.addEventListener("change", label);
  label();

  /* Fullscreen: iPhone Safari has no API for pages, so the button stays hidden there. */
  var enter = root.requestFullscreen || root.webkitRequestFullscreen;
  var leave = document.exitFullscreen || document.webkitExitFullscreen;
  function isFull() { return !!(document.fullscreenElement || document.webkitFullscreenElement); }
  if (enter && leave && (document.fullscreenEnabled || document.webkitFullscreenEnabled)) {
    full.hidden = false;
    full.addEventListener("click", function () {
      var p = isFull() ? leave.call(document) : enter.call(root);
      if (p && p.catch) p.catch(function () {});
    });
    ["fullscreenchange", "webkitfullscreenchange"].forEach(function (n) {
      document.addEventListener(n, function () {
        full.setAttribute("aria-label", isFull() ? "Exit fullscreen" : "Enter fullscreen");
      });
    });
  }

  show(fromHash());
})();
