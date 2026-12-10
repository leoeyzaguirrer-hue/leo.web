// Parada «Entender» de Ítaca: anima dibujos y subrayados cuando entran en pantalla, cuenta las cifras
// y recuerda la primera intuición que el alumno escribió en la portada (solo en su navegador).
(function () {
  'use strict';
  var raiz = document.querySelector('[data-entender]');
  if (!raiz) return;
  var reducido = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  raiz.classList.add('ie--js');

  function contar(el) {
    var meta = parseInt(el.getAttribute('data-ie-cuenta'), 10);
    if (reducido || !meta) { el.textContent = meta; return; }
    var t0 = null;
    function paso(t) {
      if (!t0) t0 = t;
      var p = Math.min(1, (t - t0) / 1400);
      el.textContent = Math.round(meta * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(paso);
    }
    el.textContent = '0';
    requestAnimationFrame(paso);
  }
  function ver(el) {
    el.classList.add('is-visto');
    el.querySelectorAll('[data-ie-cuenta]').forEach(contar);
  }

  var objetivos = raiz.querySelectorAll('.ie-anim, .ie-m');
  if (reducido || !('IntersectionObserver' in window)) {
    objetivos.forEach(ver);
  } else {
    var io = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (e) {
        if (e.isIntersecting) { ver(e.target); io.unobserve(e.target); }
      });
    }, { threshold: 0.35 });
    objetivos.forEach(function (el) { io.observe(el); });
  }

  // Primera intuición (guardada por /js/itaca.js en la portada del laboratorio).
  try {
    var intu = (JSON.parse(localStorage.getItem('itaca-intuicion-v1')) || {})[raiz.getAttribute('data-entender')];
    var caja = raiz.querySelector('[data-ie-intu]');
    if (intu && caja) {
      caja.querySelector('[data-ie-intu-texto]').textContent = '«' + intu + '»';
      caja.hidden = false;
    }
  } catch (e) { /* sin almacenamiento */ }
})();
