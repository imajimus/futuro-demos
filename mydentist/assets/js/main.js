/* My Dentist — interacciones. GSAP + ScrollTrigger autohospedados (assets/js/gsap.min.js). */
document.addEventListener('DOMContentLoaded', () => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Año del footer
  document.querySelectorAll('[data-footer-year]').forEach((el) => {
    el.textContent = new Date().getFullYear();
  });

  // Header: fondo sólido al hacer scroll
  const header = document.querySelector('.header');
  if (header) {
    const toggle = () => header.classList.toggle('is-scrolled', window.scrla referencia aprobada > 4);
    toggle();
    window.addEventListener('scroll', toggle, { passive: true });
  }

  // Marquee: pausa automática si el usuario pide menos movimiento
  if (reduced) {
    document.querySelectorAll('.band__track').forEach((t) => (t.style.animationPlayState = 'paused'));
  }

  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    /* ---- Revelado suave de encabezados y tarjetas (recipe consistente:
       opacity 0→1, y 40–60px→0, power3.out, stagger .08s, trigger 'top 85%') ---- */
    const reveal = (selector, opts = {}) => {
      gsap.utils.toArray(selector).forEach((el) => {
        gsap.set(el, { opacity: 0, y: opts.y ?? 40 });
        gsap.to(el, {
          opacity: 1,
          y: 0,
          duration: opts.duration ?? 0.9,
          ease: 'power3.out',
          stagger: opts.stagger ?? 0,
          scrollTrigger: { trigger: el, start: 'top 85%' },
        });
      });
    };

    if (!reduced) {
      reveal('[data-about="title"], [data-services="title"], [data-why-us="title"], [data-testimonials="title"], [data-team="title"]');
      reveal('[data-services="subtitle"], [data-why-us="subtitle"], [data-testimonials="subtitle"]', { y: 20, duration: 0.8 });
      reveal('.service-card', { y: 50, stagger: 0.08 });
      reveal('.testimonials-card', { y: 50, stagger: 0.08 });

      // Hero: entrada (idéntica en espíritu a la de Nova: fade+rise del heading y del CTA)
      const heroTitle = document.querySelector('[data-hero="title"]');
      const heroCtaText = document.querySelector('[data-hero="cta-text"]');
      const heroCtaBtn = document.querySelector('[data-hero="cta-btn"]');
      const heroBg = document.querySelector('[data-hero="bg"] img');
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
      if (heroBg) tl.fromTo(heroBg, { scale: 1.12 }, { scale: 1, duration: 1.6 }, 0);
      if (heroTitle) tl.to(heroTitle, { opacity: 1, duration: 1.1 }, 0.1);
      if (heroCtaText) tl.to(heroCtaText, { opacity: 1, y: 0, duration: 0.9 }, 0.35);
      if (heroCtaBtn) tl.to(heroCtaBtn, { opacity: 1, y: 0, duration: 0.9 }, 0.45);
    } else {
      document.querySelectorAll('[data-hero="title"], [data-hero="cta-text"], [data-hero="cta-btn"]').forEach((el) => {
        el.style.opacity = 1;
        el.style.transform = 'none';
      });
    }

    /* ---- WHY US: tarjetas apiladas al hacer scroll (misma mecánica que
       la referencia aprobada — gsap.matchMedia por orientación, timeline por índice,
       pin del contenedor via ScrollTrigger) ---- */
    (function whyUsStack() {
      // Pin nativo por CSS (.why-us__sticky{position:sticky}) — nunca JS pin.
      // GSAP solo coreografía: cada tarjeta 1..N sube desde 100% de su propio
      // alto (oculta debajo) hasta su sitio, en su propio tramo de scroll
      // dentro de la sección .why-us (que es alta A PROPÓSITO: 4 tarjetas en
      // flujo normal son el presupuesto de scroll del efecto).
      const section = document.querySelector('.why-us__scroll');
      const cards = gsap.utils.toArray('.why-us__card-wrap');
      const bgTexts = gsap.utils.toArray('.why-us-card__bg-text');
      const imgBoxes = gsap.utils.toArray('.why-us-card__img-box');
      if (!section || !cards.length) return;
      const total = cards.length;

      mm.add('(min-width: 768px)', () => {
        cards.forEach((card, i) => gsap.set(card, { y: i === 0 ? '0%' : '100%' }));

        cards.forEach((card, i) => {
          if (i === 0) return;
          const h = () => section.offsetHeight;
          const tlc = gsap.timeline({
            scrollTrigger: {
              trigger: section,
              start: () => `top+=${(i - 1) * (h() / total)} top`,
              end: () => `top+=${i * (h() / total)} top`,
              scrub: 1,
              invalidateOnRefresh: true,
            },
          });
          tlc.fromTo(card, { y: '100%' }, { y: '0%', duration: 1, ease: 'power1.out' }, 0);
          if (bgTexts[i]) tlc.fromTo(bgTexts[i], { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: 'power1.out' }, 0);
          if (imgBoxes[i]) tlc.fromTo(imgBoxes[i], { scale: 0.85 }, { scale: 1, duration: 1, ease: 'power1.out' }, 0);
        });
      });

      mm.add('(max-width: 767px)', () => {
        cards.forEach((card) => {
          gsap.set(card, { y: 0, clearProps: 'transform' });
          gsap.fromTo(card, { opacity: 0, y: 40 }, {
            opacity: 1, y: 0, duration: 0.8, ease: 'power3.out',
            scrollTrigger: { trigger: card, start: 'top 90%' },
          });
        });
      });
    })();
  }

  /* ---- Carruseles nativos (reemplazan Splide: misma forma — tarjetas,
     flechas, desplazamiento por tarjeta — sin una dependencia extra) ---- */
  document.querySelectorAll('[data-slider-wrap]').forEach((wrap) => {
    const track = wrap.querySelector('[data-slider-track]');
    const prev = wrap.querySelector('[data-slider-btn-prev]');
    const next = wrap.querySelector('[data-slider-btn-next]');
    if (!track) return;
    const step = () => (track.firstElementChild ? track.firstElementChild.getBoundingClientRect().width + 16 : 300);
    prev?.addEventListener('click', () => track.scrollBy({ left: -step(), behavior: 'smooth' }));
    next?.addEventListener('click', () => track.scrollBy({ left: step(), behavior: 'smooth' }));
  });
});
