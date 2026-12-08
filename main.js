(function () {
  "use strict";

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Apparition au défilement */
  var reveals = document.querySelectorAll(".reveal");
  if (!reduced && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        var d = parseInt(el.dataset.delay || "0", 10);
        el.style.transitionDelay = d + "ms";
        el.classList.add("is-in");
        setTimeout(function () {
          el.style.transitionDelay = "";
          el.classList.remove("reveal", "is-in");
        }, d + 800);
        io.unobserve(el);
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-in"); });
  }

  /* En-tête au défilement */
  var hdr = document.querySelector(".hdr");
  if (hdr) {
    var stuck = null;
    var onScroll = function () {
      var next = window.scrollY > 12;
      if (next === stuck) return;
      stuck = next;
      hdr.classList.toggle("is-stuck", next);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* Halo qui suit le curseur sur les panneaux de verre */
  if (!reduced && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    document.querySelectorAll(".wcard, .idcard").forEach(function (card) {
      var frame = null;
      card.addEventListener("pointermove", function (e) {
        if (frame) return;
        var x = e.clientX;
        var y = e.clientY;
        frame = requestAnimationFrame(function () {
          frame = null;
          var r = card.getBoundingClientRect();
          card.style.setProperty("--mx", (x - r.left) + "px");
          card.style.setProperty("--my", (y - r.top) + "px");
        });
      });
    });
  }

  /* Menu mobile */
  var burger = document.querySelector(".burger");
  var mobile = document.querySelector(".nav-mobile");
  if (burger && mobile) {
    burger.addEventListener("click", function () {
      var open = burger.getAttribute("aria-expanded") === "true";
      burger.setAttribute("aria-expanded", String(!open));
      mobile.classList.toggle("is-open", !open);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key !== "Escape" || burger.getAttribute("aria-expanded") !== "true") return;
      burger.setAttribute("aria-expanded", "false");
      mobile.classList.remove("is-open");
      burger.focus();
    });
    mobile.addEventListener("click", function (e) {
      if (e.target.tagName !== "A") return;
      burger.setAttribute("aria-expanded", "false");
      mobile.classList.remove("is-open");
    });
  }

  /* Année du pied de page */
  var year = document.querySelector("[data-year]");
  if (year) year.textContent = String(new Date().getFullYear());

  /* Agrandissement des captures */
  var shots = document.querySelectorAll(".shot__img, .case__cover-img");
  if (!shots.length) return;

  var box = null;
  var boxImg = null;
  var boxCap = null;
  var lastFocus = null;

  function build() {
    box = document.createElement("div");
    box.className = "lbox";
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-modal", "true");
    box.setAttribute("aria-label", "Capture agrandie");
    box.innerHTML =
      '<button class="lbox__close" type="button" aria-label="Fermer">' +
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6 18 18M18 6 6 18"/></svg>' +
      "</button>" +
      '<figure class="lbox__fig"><img class="lbox__img" alt=""><figcaption class="lbox__cap"></figcaption></figure>';
    document.body.appendChild(box);
    boxImg = box.querySelector(".lbox__img");
    boxCap = box.querySelector(".lbox__cap");
    box.addEventListener("click", function (e) {
      if (e.target === box || e.target.closest(".lbox__close")) close();
    });
    document.addEventListener("keydown", function (e) {
      if (!box.classList.contains("is-open")) return;
      if (e.key === "Escape") close();
      if (e.key === "Tab") e.preventDefault();
    });
  }

  function open(img) {
    if (!box) build();
    boxImg.src = img.src;
    boxImg.alt = img.alt || "";
    var fig = img.closest("figure");
    var cap = fig && fig.querySelector("figcaption");
    boxCap.textContent = cap ? cap.textContent : img.alt || "";
    boxCap.hidden = !boxCap.textContent;
    lastFocus = document.activeElement;
    document.body.classList.add("is-locked");
    box.classList.add("is-open");
    box.querySelector(".lbox__close").focus({ preventScroll: true });
  }

  function close() {
    if (!box) return;
    box.classList.remove("is-open");
    document.body.classList.remove("is-locked");
    if (lastFocus) lastFocus.focus({ preventScroll: true });
  }

  shots.forEach(function (img) {
    var holder = img.closest("figure");
    if (!holder) return;
    holder.classList.add("is-zoomable");
    holder.setAttribute("role", "button");
    holder.setAttribute("tabindex", "0");
    holder.addEventListener("click", function () { open(img); });
    holder.addEventListener("keydown", function (e) {
      if (e.key !== "Enter" && e.key !== " ") return;
      e.preventDefault();
      open(img);
    });
  });
})();
