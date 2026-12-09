// Dos mecanismos, los mismos de la referencia:
//   1 · la linea vertical crece cuando entra en pantalla
//   2 · el manifiesto se enciende palabra por palabra con el scroll
(function () {
  var reducido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1 · lineas
  var lineas = document.querySelectorAll('[data-linea]');
  if (reducido) {
    lineas.forEach(function (l) { l.classList.add('viva'); });
  } else if ('IntersectionObserver' in window) {
    var ob = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('viva'); ob.unobserve(e.target); } });
    }, { threshold: 0.4 });
    lineas.forEach(function (l) { ob.observe(l); });
  } else {
    lineas.forEach(function (l) { l.classList.add('viva'); });
  }

  // 2 · revelado palabra por palabra
  var bloques = [].slice.call(document.querySelectorAll('[data-revelar]'));
  bloques.forEach(function (b) {
    var palabras = b.textContent.trim().split(/\s+/);
    b.textContent = '';
    palabras.forEach(function (p, i) {
      var s = document.createElement('span');
      s.className = 'rev';
      s.textContent = p + (i < palabras.length - 1 ? ' ' : '');
      b.appendChild(s);
    });
  });
  if (reducido) {
    document.querySelectorAll('.rev').forEach(function (s) { s.classList.add('on'); });
    return;
  }
  function pintar() {
    bloques.forEach(function (b) {
      var r = b.getBoundingClientRect();
      var alto = window.innerHeight;
      // avance: 0 cuando el bloque entra por abajo, 1 cuando llega al tercio superior
      var av = (alto * 0.88 - r.top) / (r.height + alto * 0.42);
      av = Math.max(0, Math.min(1, av));
      var spans = b.querySelectorAll('.rev');
      var corte = Math.round(av * spans.length);
      for (var i = 0; i < spans.length; i++) spans[i].classList.toggle('on', i < corte);
    });
  }
  pintar();
  window.addEventListener('scroll', function () { window.requestAnimationFrame(pintar); }, { passive: true });
  window.addEventListener('resize', pintar);
})();
