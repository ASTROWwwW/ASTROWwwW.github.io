(function() {
  "use strict";
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function split(el) {
    var text = el.textContent.trim().replace(/\s+/g, " ");
    var frag = document.createDocumentFragment();
    var sr = document.createElement("span");
    sr.className = "sr-only";
    sr.textContent = text;
    frag.appendChild(sr);
    var words = text.split(" ");
    var i = 0;
    words.forEach(function(word, w) {
      var wordEl = document.createElement("span");
      wordEl.className = "word";
      wordEl.setAttribute("aria-hidden", "true");
      for (var c = 0; c < word.length; c++) {
        var span = document.createElement("span");
        span.className = "ch";
        span.style.setProperty("--i", i++);
        span.textContent = word[c];
        wordEl.appendChild(span);
      }
      frag.appendChild(wordEl);
      if (w < words.length - 1) frag.appendChild(document.createTextNode(" "));
    });
    el.textContent = "";
    el.appendChild(frag);
  }
  var displays = document.querySelectorAll("[data-split]");
  var deferred = [];
  displays.forEach(function(el) {
    if (reduced) return;
    split(el);
    if (el.dataset.split === "scroll") {
      deferred.push(el);
    } else {
      el.classList.add("is-live");
    }
  });
  var reveals = document.querySelectorAll(".reveal");
  if (!reduced && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function(entries) {
        entries.forEach(function(entry) {
          if (!entry.isIntersecting) return;
          var el = entry.target;
          if (el.hasAttribute("data-split")) {
            el.classList.add("is-live");
          } else {
            var d = parseInt(el.dataset.delay || "0", 10);
            el.style.transitionDelay = d + "ms";
            el.classList.add("is-in");
            setTimeout(function() {
              el.style.transitionDelay = "";
              el.classList.remove("reveal", "is-in");
            }, d + 700);
          }
          io.unobserve(el);
        });
      },
      { threshold: 0.25, rootMargin: "0px 0px -40px 0px" }
    );
    deferred.forEach(function(el) {
      io.observe(el);
    });
    reveals.forEach(function(el) {
      io.observe(el);
    });
  } else {
    reveals.forEach(function(el) {
      el.classList.add("is-in");
    });
    deferred.forEach(function(el) {
      el.classList.add("is-live");
    });
  }
  var hdr = document.querySelector(".hdr");
  if (hdr) {
    var stuck = null;
    var onScroll = function() {
      var next = window.scrollY > 12;
      if (next === stuck) return;
      stuck = next;
      hdr.classList.toggle("is-stuck", next);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }
  var burger = document.querySelector(".burger");
  var mobile = document.querySelector(".nav-mobile");
  if (burger && mobile) {
    burger.addEventListener("click", function() {
      var open = burger.getAttribute("aria-expanded") === "true";
      burger.setAttribute("aria-expanded", String(!open));
      mobile.classList.toggle("is-open", !open);
    });
    mobile.addEventListener("click", function(e) {
      if (e.target.tagName === "A") {
        burger.setAttribute("aria-expanded", "false");
        mobile.classList.remove("is-open");
      }
    });
  }
  var tip = document.querySelector(".tip__text");
  if (tip && !reduced) {
    var lines = [];
    try {
      lines = JSON.parse(tip.dataset.lines || "[]");
    } catch (e) {
      lines = [];
    }
    if (lines.length > 1) {
      var idx = 0;
      var timer = null;
      var tick = function() {
        tip.classList.add("is-out");
        setTimeout(function() {
          idx = (idx + 1) % lines.length;
          tip.textContent = lines[idx];
          tip.classList.remove("is-out");
          tip.classList.add("is-pre");
          requestAnimationFrame(function() {
            requestAnimationFrame(function() {
              tip.classList.remove("is-pre");
            });
          });
        }, 400);
      };
      var startRotator = function() {
        if (!timer) timer = setInterval(tick, 4500);
      };
      var stopRotator = function() {
        if (timer) {
          clearInterval(timer);
          timer = null;
        }
      };
      document.addEventListener("visibilitychange", function() {
        if (document.hidden) stopRotator();
        else startRotator();
      });
      if (!document.hidden) startRotator();
    }
  }
  var faqItems = document.querySelectorAll(".faq__item");
  faqItems.forEach(function(item) {
    var btn = item.querySelector(".faq__q");
    if (!btn) return;
    btn.addEventListener("click", function() {
      var open = item.classList.contains("is-open");
      faqItems.forEach(function(other) {
        other.classList.remove("is-open");
        var b = other.querySelector(".faq__q");
        if (b) b.setAttribute("aria-expanded", "false");
      });
      if (!open) {
        item.classList.add("is-open");
        btn.setAttribute("aria-expanded", "true");
      }
    });
  });
  var ctas = document.querySelectorAll(".cta");
  if (ctas.length && "IntersectionObserver" in window) {
    var idleObserver = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        entry.target.classList.toggle("is-idle", !entry.isIntersecting);
      });
    }, { rootMargin: "120px" });
    ctas.forEach(function(el) {
      el.classList.add("is-idle");
      idleObserver.observe(el);
    });
  }
  var year = document.querySelector("[data-year]");
  if (year) year.textContent = (new Date()).getFullYear();
  var openers = document.querySelectorAll("[data-project]");
  if (openers.length) {
    let fill = function(name, value) {
      var node = slots[name];
      node.textContent = value || "";
      node.hidden = !value;
    }, open = function(trigger) {
      var d = trigger.dataset;
      fill("title", d.project);
      fill("kind", d.kind);
      fill("desc", d.desc);
      fill("note", d.note);
      fill("tag", d.tag);
      var points = [];
      try {
        points = JSON.parse(d.points || "[]");
      } catch (e) {
        points = [];
      }
      slots.points.innerHTML = "";
      points.forEach(function(p) {
        var li = document.createElement("li");
        li.textContent = p;
        slots.points.appendChild(li);
      });
      slots.points.hidden = points.length === 0;
      lastFocus = document.activeElement;
      card.scrollTop = 0;
      var gutter = window.innerWidth - document.documentElement.clientWidth;
      if (gutter > 0) document.body.style.paddingRight = gutter + "px";
      document.body.classList.add("is-locked");
      modal.classList.add("is-open");
      closeBtn.focus({ preventScroll: true });
    }, close = function() {
      if (!modal.classList.contains("is-open")) return;
      modal.classList.remove("is-open");
      document.body.classList.remove("is-locked");
      document.body.style.paddingRight = "";
      if (lastFocus) lastFocus.focus({ preventScroll: true });
    };
    var modal = document.createElement("div");
    modal.className = "modal";
    modal.innerHTML = '<div class="modal__backdrop" data-close></div><div class="modal__card" role="dialog" aria-modal="true" aria-labelledby="tz-modal-title"><button class="modal__close" type="button" data-close aria-label="Fermer"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6 18 18M18 6 6 18"/></svg></button><span class="eyebrow" data-slot="tag"></span><span class="modal__kind" data-slot="kind"></span><h2 class="modal__title" id="tz-modal-title" data-slot="title"></h2><p class="micro modal__desc" data-slot="desc"></p><p class="micro modal__note" data-slot="note"></p><ul class="modal__points" data-slot="points"></ul><div class="modal__actions"><a class="btn btn--primary btn--lg" href="https://discord.gg/6gHV4xZyB" target="_blank" rel="noopener">En parler sur le Discord</a><button class="btn btn--outline btn--lg" type="button" data-close>Fermer</button></div></div>';
    document.body.appendChild(modal);
    var slots = {};
    modal.querySelectorAll("[data-slot]").forEach(function(n) {
      slots[n.dataset.slot] = n;
    });
    var card = modal.querySelector(".modal__card");
    var closeBtn = modal.querySelector(".modal__close");
    var lastFocus = null;
    openers.forEach(function(trigger) {
      trigger.addEventListener("click", function() {
        open(trigger);
      });
      trigger.addEventListener("keydown", function(e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open(trigger);
        }
      });
    });
    modal.addEventListener("click", function(e) {
      if (e.target.closest("[data-close]")) close();
    });
    document.addEventListener("keydown", function(e) {
      if (!modal.classList.contains("is-open")) return;
      if (e.key === "Escape") {
        close();
        return;
      }
      if (e.key !== "Tab") return;
      var focusables = modal.querySelectorAll(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (!focusables.length) return;
      var first = focusables[0];
      var last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    });
  }
})();
