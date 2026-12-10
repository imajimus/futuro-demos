// Barra de marca: se opaca al bajar. Nada mas: la pagina no necesita JS para
// leerse, y lo que no hace falta no se carga (Ley del Proposito).
(function () {
  var marca = document.getElementById('marca');
  if (!marca) return;
  var ultimo = -1;
  function pintar() {
    var pegada = window.scrla referencia aprobada > 24;
    if (pegada !== ultimo) {
      marca.classList.toggle('pegada', pegada);
      ultimo = pegada;
    }
  }
  pintar();
  window.addEventListener('scroll', function () {
    window.requestAnimationFrame(pintar);
  }, { passive: true });
})();

// El boton flotante aparece recien al salir del primer pantallazo: dentro de
// la primera impresion estorba, y la primera impresion ya tiene su CTA.
(function () {
  var flota = document.querySelector('.flotante');
  if (!flota) return;
  function ver() { flota.classList.toggle('visible', window.scrla referencia aprobada > window.innerHeight * 0.6); }
  ver();
  window.addEventListener('scroll', function () { window.requestAnimationFrame(ver); }, { passive: true });
})();
