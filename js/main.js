/* Lucky Aiguokun — portfolio interactions
   Mobile nav · scroll reveal (IntersectionObserver) · number counters ·
   case-study sub-nav highlighting. All progressively enhanced. */

(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ----- Mobile navigation ----- */
  var toggle = document.querySelector(".nav-toggle");
  var links = document.querySelector(".nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", function () {
      var open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.textContent = open ? "Close" : "Menu";
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && links.classList.contains("open")) {
        links.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.textContent = "Menu";
        toggle.focus();
      }
    });
  }

  /* ----- Scroll reveal ----- */
  var revealables = document.querySelectorAll(".reveal, .reveal-stagger");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealables.forEach(function (el) { el.classList.add("in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -8% 0px" });
    revealables.forEach(function (el) { io.observe(el); });
  }

  /* ----- Number counters (data-count="3500", optional data-prefix / data-suffix) ----- */
  var counters = document.querySelectorAll("[data-count]");
  function animateCount(el) {
    var target = parseFloat(el.getAttribute("data-count"));
    var prefix = el.getAttribute("data-prefix") || "";
    var suffix = el.getAttribute("data-suffix") || "";
    var dur = 1400;
    var start = null;
    function fmt(v) { return prefix + Math.round(v).toLocaleString("en-GB") + suffix; }
    if (reduceMotion) { el.textContent = fmt(target); return; }
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = fmt(target * eased);
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  if (counters.length) {
    if (!("IntersectionObserver" in window)) {
      counters.forEach(animateCount);
    } else {
      var cio = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) { animateCount(entry.target); cio.unobserve(entry.target); }
        });
      }, { threshold: 0.4 });
      counters.forEach(function (el) { cio.observe(el); });
    }
  }

  /* ----- Case-study sub-nav active state ----- */
  var subnav = document.querySelector(".cs-subnav");
  if (subnav && "IntersectionObserver" in window) {
    var navLinks = subnav.querySelectorAll("a[href^='#']");
    var map = {};
    navLinks.forEach(function (a) {
      var id = a.getAttribute("href").slice(1);
      var sec = document.getElementById(id);
      if (sec) map[id] = a;
    });
    var sio = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        var link = map[entry.target.id];
        if (!link) return;
        if (entry.isIntersecting) {
          navLinks.forEach(function (a) { a.classList.remove("active"); });
          link.classList.add("active");
        }
      });
    }, { rootMargin: "-30% 0px -60% 0px" });
    Object.keys(map).forEach(function (id) { sio.observe(document.getElementById(id)); });
  }

  /* ----- Media slots -----
     Any element with data-media="key" (or "key1 key2") looks for
     assets/media/<key>.png|.jpg|.jpeg|.webp. Images found are shown as
     styled figures; an .evidence placeholder hides once ALL its keys exist.
     So adding media = dropping a correctly named file into assets/media/. */
  var slots = document.querySelectorAll("[data-media]");
  var exts = ["png", "jpg", "jpeg", "webp"];
  slots.forEach(function (slot) {
    var keys = slot.getAttribute("data-media").trim().split(/\s+/);
    var found = 0;
    keys.forEach(function (key) {
      (function tryExt(i) {
        if (i >= exts.length) return;
        var img = new Image();
        img.onload = function () {
          var fig = document.createElement("figure");
          fig.className = "media-figure";
          img.alt = slot.getAttribute("data-alt") || key.replace(/-/g, " ");
          img.loading = "lazy";
          fig.appendChild(img);
          var cap = slot.getAttribute("data-caption");
          if (cap) {
            var fc = document.createElement("figcaption");
            fc.textContent = cap;
            fig.appendChild(fc);
          }
          if (slot.classList.contains("evidence")) {
            slot.parentNode.insertBefore(fig, slot);
            found += 1;
            if (found >= keys.length) slot.style.display = "none";
          } else {
            slot.appendChild(fig);
          }
        };
        img.onerror = function () { tryExt(i + 1); };
        img.src = "assets/media/" + key + "." + exts[i];
      })(0);
    });
  });

  /* ----- Footer year ----- */
  var yr = document.querySelector("[data-year]");
  if (yr) yr.textContent = new Date().getFullYear();
})();
