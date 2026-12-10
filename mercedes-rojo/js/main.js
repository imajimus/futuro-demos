// Mecanismos, todos sin librerías nuevas (igual que la referencia, pero en CSS/JS propio):
//   1 · la linea vertical crece cuando entra en pantalla
//   2 · el manifiesto se enciende palabra por palabra con el scroll
//   3 · el sello se abre: una foto circular crece a pantalla completa
//   4 · la carta: el rótulo "estamos aquí para ti" se enciende y los
//       recortes de producto se mueven con el scroll, como en la referencia
//   5 · botón subir, abajo a la derecha, visible solo tras el primer scroll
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
  }

  // 3b · los pilares: el rosetón rojo oscuro gira y entra, y el texto sube
  var pilares = [].slice.call(document.querySelectorAll('[data-pilar]'));
  if (reducido) {
    pilares.forEach(function (p) { p.classList.add('viva'); });
  } else if ('IntersectionObserver' in window) {
    var obPil = new IntersectionObserver(function (es) {
      es.forEach(function (e, i) {
        if (e.isIntersecting) {
          var idx = pilares.indexOf(e.target);
          setTimeout(function () { e.target.classList.add('viva'); }, idx * 140);
          obPil.unobserve(e.target);
        }
      });
    }, { threshold: 0.3 });
    pilares.forEach(function (p) { obPil.observe(p); });
  } else {
    pilares.forEach(function (p) { p.classList.add('viva'); });
  }

  // 4 · "estamos aquí para ti" se enciende al entrar la carta
  var carta = document.querySelector('[data-carta]');
  if (carta) {
    if (reducido) {
      carta.classList.add('viva');
    } else if ('IntersectionObserver' in window) {
      var obCarta = new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('viva'); obCarta.unobserve(e.target); } });
      }, { threshold: 0.3 });
      obCarta.observe(carta);
    } else {
      carta.classList.add('viva');
    }
  }

  // 5 · botón subir
  var subir = document.querySelector('[data-subir]');
  if (subir) {
    subir.addEventListener('click', function (ev) {
      ev.preventDefault();
      window.scrollTo({ top: 0, behavior: reducido ? 'auto' : 'smooth' });
    });
  }

  if (reducido) return;

  var circular = document.querySelector('[data-circular]');
  var circularImg = circular ? circular.querySelector('img') : null;
  var flotas = [].slice.call(document.querySelectorAll('.flota'));

  function pintar() {
    var alto = window.innerHeight;

    // 2b · revelado palabra por palabra
    bloques.forEach(function (b) {
      var r = b.getBoundingClientRect();
      var av = (alto * 0.88 - r.top) / (r.height + alto * 0.42);
      av = Math.max(0, Math.min(1, av));
      var spans = b.querySelectorAll('.rev');
      var corte = Math.round(av * spans.length);
      for (var i = 0; i < spans.length; i++) spans[i].classList.toggle('on', i < corte);
    });

    // 3 · el círculo crece a pantalla completa mientras se recorre su sección
    if (circular && circularImg) {
      var cr = circular.getBoundingClientRect();
      var progreso = -cr.top / Math.max(1, cr.height - alto);
      progreso = Math.max(0, Math.min(1, progreso));
      // de 18% (circulo chico) a 75% (cubre hasta las esquinas en pantallas anchas)
      var radio = 18 + progreso * 57;
      circularImg.style.setProperty('--circulo-r', radio + '%');
    }

    // 4b · los recortes de producto se mueven con el scroll dentro de la carta
    if (carta) {
      var kr = carta.getBoundingClientRect();
      var av2 = 1 - Math.max(0, Math.min(1, (kr.top + kr.height) / (alto + kr.height)));
      flotas.forEach(function (f) {
        var dir = parseFloat(f.dataset.flota || '1');
        var desplazamiento = (1 - av2) * 60 * dir;
        f.style.transform = 'translateX(' + desplazamiento + 'px)';
      });
    }

    // 5b · botón subir visible solo tras el primer tramo
    if (subir) subir.classList.toggle('visible', window.scrla referencia aprobada > alto * 0.6);
  }

  pintar();
  window.addEventListener('scroll', function () { window.requestAnimationFrame(pintar); }, { passive: true });
  window.addEventListener('resize', pintar);
})();

/* El retrato del fundador entra con la misma señal que la cita. */
(function(){
  const f=document.querySelector('.firma'); if(!f) return;
  new IntersectionObserver((e,o)=>{e.forEach(x=>{if(x.isIntersecting){f.classList.add('viva');o.disconnect();}})},{threshold:.25}).observe(f);
})();
