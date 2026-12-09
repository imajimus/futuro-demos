/* Mercedes Pastelería Café — animaciones (GSAP + ScrollTrigger + split-type)
   Calco del motion grammar de theolly.it: scroll-scrub en el titular,
   máscara circular que se expande, paneles pineados con escala.
   Mejora sobre el original: respeta prefers-reduced-motion en TODO. */
(function () {
  'use strict';

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
  }

  /* ---------- 1 · Barra de progreso ---------- */
  var progressBar = document.getElementById('progressBar');
  function updateProgress() {
    var h = document.documentElement;
    var scrolled = h.scrollTop;
    var max = h.scrollHeight - h.clientHeight;
    var pct = max > 0 ? (scrolled / max) * 100 : 0;
    if (progressBar) progressBar.style.width = pct + '%';
  }
  document.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();

  /* ---------- 2 · Reveal genérico (fade+up) para bloques sin pin ---------- */
  var revealEls = document.querySelectorAll('.reveal');
  if (reduced || !('IntersectionObserver' in window)) {
    revealEls.forEach(function (el) { el.classList.add('is-in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    revealEls.forEach(function (el) { io.observe(el); });
  }

  if (reduced || !window.gsap || !window.ScrollTrigger) {
    // Sin motion: dejamos todo en su estado final, legible y estático.
    document.querySelectorAll('.headline__text .char').forEach(function (c) {
      c.classList.add('is-revealed');
    });
    var circle = document.querySelector('.hero-mask__circle');
    if (circle) circle.style.clipPath = 'circle(75% at 50% 50%)';
    return;
  }

  /* ---------- 3 · Máscara circular que se expande con el scroll ---------- */
  var heroCircle = document.querySelector('.hero-mask__circle');
  if (heroCircle) {
    gsap.fromTo(heroCircle,
      { clipPath: 'circle(22% at 50% 50%)' },
      {
        clipPath: 'circle(75% at 50% 50%)',
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero-mask',
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.4
        }
      }
    );
  }

  /* ---------- 4 · Titular con reveal letra por letra (split-type) ---------- */
  var headlineText = document.querySelector('.headline__text');
  if (headlineText && window.SplitType) {
    var split = new SplitType(headlineText, { types: 'chars', tagName: 'span' });
    split.chars.forEach(function (ch) { ch.classList.add('char'); });
    /* Fix 8-dic: trigger movido de "el texto" (una línea, se cruza en un
       parpadeo) a ".headline" (el carril de 220vh ya pineado, ver CSS).
       Mismo patrón que .hero-mask. Así el reveal dura todo el tiempo que el
       texto está fijo en pantalla y nunca se corta a medias. */
    gsap.to(split.chars, {
      color: 'var(--color-primary)',
      stagger: 0.02,
      ease: 'none',
      scrollTrigger: {
        trigger: '.headline',
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.3
      }
    });
  }

  /* ---------- 5 · Paneles pineados (pan / close / tortas) con escala ---------- */
  var panels = gsap.utils.toArray('.panel');
  if (panels.length) {
    var tl = gsap.timeline({
      scrollTrigger: {
        trigger: '.panels-wrap',
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.5,
        pin: '.panels-stage'
      }
    });
    panels.forEach(function (panel, i) {
      gsap.set(panel, { zIndex: i + 1 });
      if (i === 0) {
        gsap.set(panel, { scale: 1, opacity: 1 });
      } else {
        gsap.set(panel, { scale: 0.92, opacity: 0, pointerEvents: 'none' });
      }
    });
    panels.forEach(function (panel, i) {
      if (i === panels.length - 1) return;
      var next = panels[i + 1];
      tl.to(panel, { scale: 0.88, opacity: 0, duration: 1 }, i + 0.15)
        .set(panel, { pointerEvents: 'none' }, i + 0.9)
        .to(next, { scale: 1, opacity: 1, duration: 1, pointerEvents: 'auto' }, i + 0.15);
    });
  }

  /* ---------- 6 · Acordeón de la historia del fundador ---------- */
  document.querySelectorAll('.accordion__trigger').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item = btn.closest('.accordion__item');
      var panel = item.querySelector('.accordion__panel');
      var isOpen = item.classList.contains('is-open');
      document.querySelectorAll('.accordion__item.is-open').forEach(function (openItem) {
        openItem.classList.remove('is-open');
        openItem.querySelector('.accordion__panel').style.maxHeight = null;
      });
      if (!isOpen) {
        item.classList.add('is-open');
        panel.style.maxHeight = panel.scrollHeight + 'px';
      }
    });
  });

  /* ---------- 7 · Galería: slider arrastrable (fix 8-dic) ----------
     Diagnóstico real (no la primera sospecha): el original (theolly.it)
     usa un Swiper con arrastre de mouse/touch + snap por slide. Esta
     copia solo tenía el redirect de rueda — click-arrastrar (el gesto
     que cualquiera intenta primero en una galería horizontal) no hacía
     NADA. Por eso "no funcionaba bien a nivel de lectura humana": sin
     snap, además, quedaba a medio ítem en vez de calzar uno por uno.
     Se agregan Pointer Events (cubren mouse Y touch con la misma API)
     + el redirect de rueda se conserva para mouse con scroll vertical. */
  var track = document.querySelector('.gallery__track');
  if (track) {
    track.addEventListener('wheel', function (e) {
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        track.scrollLeft += e.deltaY;
        e.preventDefault();
      }
    }, { passive: false });

    var isDown = false, startX = 0, startScroll = 0, moved = false;
    track.addEventListener('pointerdown', function (e) {
      isDown = true; moved = false;
      startX = e.clientX;
      startScroll = track.scrollLeft;
      track.classList.add('is-dragging');
      track.setPointerCapture(e.pointerId);
    });
    track.addEventListener('pointermove', function (e) {
      if (!isDown) return;
      var dx = e.clientX - startX;
      if (Math.abs(dx) > 4) moved = true;
      track.scrollLeft = startScroll - dx;
    });
    function endDrag(e) {
      if (!isDown) return;
      isDown = false;
      track.classList.remove('is-dragging');
      if (e && e.pointerId !== undefined) {
        try { track.releasePointerCapture(e.pointerId); } catch (err) {}
      }
    }
    track.addEventListener('pointerup', endDrag);
    track.addEventListener('pointercancel', endDrag);
    track.addEventListener('pointerleave', endDrag);
    // Si hubo arrastre real, no dejar que el click suelto dispare nada
    // debajo (ninguna imagen de la galería es link, pero es buena forma).
    track.addEventListener('click', function (e) {
      if (moved) { e.preventDefault(); e.stopPropagation(); }
    }, true);
  }
})();
