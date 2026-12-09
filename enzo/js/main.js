// Gimnasio Enzo — interacciones mínimas, sin dependencias.
(function () {
  "use strict";

  /* ---------- nav móvil ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var mobile = document.querySelector(".nav-mobile");
  if (toggle && mobile) {
    toggle.addEventListener("click", function () {
      mobile.classList.toggle("is-open");
    });
    mobile.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () { mobile.classList.remove("is-open"); });
    });
  }

  /* ---------- ticker: duplicar el contenido para loop continuo ---------- */
  document.querySelectorAll(".ticker-track").forEach(function (track) {
    track.insertAdjacentHTML("beforeend", track.innerHTML);
  });

  /* ---------- acordeón FAQ, "+" gira 45deg ---------- */
  document.querySelectorAll(".faq-item").forEach(function (item) {
    var q = item.querySelector(".faq-q");
    var a = item.querySelector(".faq-a");
    q.addEventListener("click", function () {
      var isOpen = item.classList.contains("is-open");
      document.querySelectorAll(".faq-item.is-open").forEach(function (open) {
        if (open !== item) { open.classList.remove("is-open"); open.querySelector(".faq-a").style.maxHeight = null; }
      });
      item.classList.toggle("is-open", !isOpen);
      a.style.maxHeight = !isOpen ? a.scrollHeight + "px" : null;
    });
  });

  /* ---------- contadores animados desde cero ---------- */
  // si el contador declara "desde qué año" (data-since), el objetivo se
  // recalcula con el año actual en vez de quedar fijo al año del build.
  document.querySelectorAll("[data-since]").forEach(function (el) {
    var since = parseInt(el.getAttribute("data-since"), 10);
    if (!isNaN(since)) el.setAttribute("data-target", new Date().getFullYear() - since);
  });

  var prefersReducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function animateCount(el) {
    var target = parseFloat(el.getAttribute("data-target"));
    if (isNaN(target)) return;
    if (prefersReducedMotion) { el.textContent = target; return; }
    var dur = 1400, start = null;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(eased * target);
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  /* ---------- reveal-on-scroll + disparo de contadores ---------- */
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      var counter = entry.target.querySelector("[data-target]");
      if (counter && !counter.dataset.done) {
        counter.dataset.done = "1";
        animateCount(counter);
      }
      io.unobserve(entry.target);
    });
  }, { threshold: 0.3 });

  document.querySelectorAll("[data-reveal], .stat").forEach(function (el) {
    io.observe(el);
  });
})();
