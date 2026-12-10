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


  // Repetir los dibujos: un botón en cada uno y, mientras se ven en pantalla, se reinician solos cada 10 s.
  // (Las figuras con data-ie-bucle ya se mueven sin parar: solo llevan el botón.)
  var CICLO = 10000;
  function reiniciar(fig) {
    var svg = fig.querySelector('svg');
    if (!svg) return;
    var copia = svg.cloneNode(true); // un nodo nuevo vuelve a correr sus animaciones CSS desde cero
    svg.replaceWith(copia);
  }
  var figs = raiz.querySelectorAll('.ie-fig');
  figs.forEach(function (fig) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'ie-repetir';
    b.setAttribute('aria-label', 'Ver la animación de nuevo');
    b.innerHTML = '<span aria-hidden="true">↻</span> Ver de nuevo';
    b.addEventListener('click', function () { reiniciar(fig); fig._ultimo = Date.now(); });
    fig.appendChild(b);
  });
  if (!reducido && 'IntersectionObserver' in window) {
    var visibles = new Set();
    var ioCiclo = new IntersectionObserver(function (ents) {
      ents.forEach(function (e) {
        if (e.isIntersecting) { visibles.add(e.target); e.target._ultimo = e.target._ultimo || Date.now(); }
        else visibles.delete(e.target);
      });
    }, { threshold: 0.5 });
    figs.forEach(function (f) { if (!f.hasAttribute('data-ie-bucle')) ioCiclo.observe(f); });
    setInterval(function () {
      if (document.hidden) return;
      var ahora = Date.now();
      visibles.forEach(function (f) {
        if (f.classList.contains('is-visto') && ahora - (f._ultimo || 0) >= CICLO) { reiniciar(f); f._ultimo = ahora; }
      });
    }, 1000);
  }

  // Palabras técnicas: definición al pasar el mouse, enfocar o tocar (una sola burbuja para toda la página).
  var tip = document.createElement('div');
  tip.className = 'ie-tip';
  tip.id = 'ie-tip';
  tip.setAttribute('role', 'tooltip');
  tip.hidden = true;
  document.body.appendChild(tip);
  var abierto = null;
  var cerrarTimer = null;
  var abiertoEn = 0;
  function mostrar(a) {
    clearTimeout(cerrarTimer);
    if (abierto !== a || tip.hidden) abiertoEn = Date.now();
    if (abierto && abierto !== a) abierto.classList.remove('is-abierto');
    abierto = a;
    a.classList.add('is-abierto');
    a.setAttribute('aria-describedby', 'ie-tip');
    tip.innerHTML = '';
    var t = document.createElement('strong'); t.className = 'ie-tip__t'; t.textContent = a.getAttribute('data-termino');
    var d = document.createElement('span'); d.textContent = a.getAttribute('data-def');
    var ir = document.createElement('a'); ir.className = 'ie-tip__ir'; ir.href = a.getAttribute('href'); ir.textContent = 'Ver en el glosario →';
    ir.addEventListener('click', function (e) { e.preventDefault(); irAlGlosario(a.getAttribute('href')); cerrar(); });
    tip.append(t, d, ir);
    tip.hidden = false;
    var r = a.getBoundingClientRect();
    var w = tip.offsetWidth, h = tip.offsetHeight;
    var x = Math.max(12, Math.min(window.innerWidth - w - 12, r.left + r.width / 2 - w / 2));
    var arriba = r.top - h - 12 > 8;
    var y = arriba ? r.top - h - 12 : r.bottom + 12;
    tip.style.left = x + 'px';
    tip.style.top = y + 'px';
    tip.style.setProperty('--flecha', Math.max(14, Math.min(w - 26, r.left + r.width / 2 - x - 6)) + 'px');
    tip.classList.toggle('ie-tip--arriba', arriba);
    tip.classList.toggle('ie-tip--abajo', !arriba);
  }
  function cerrar() {
    tip.hidden = true;
    if (abierto) { abierto.classList.remove('is-abierto'); abierto.removeAttribute('aria-describedby'); }
    abierto = null;
  }
  function cerrarLuego() { clearTimeout(cerrarTimer); cerrarTimer = setTimeout(cerrar, 250); }
  function irAlGlosario(hash) {
    var g = raiz.querySelector('[data-ie-glosario]');
    if (g) g.open = true;
    var card = document.querySelector(hash);
    if (!card) return;
    card.scrollIntoView({ behavior: reducido ? 'auto' : 'smooth', block: 'center' });
    card.classList.add('is-destacada');
    setTimeout(function () { card.classList.remove('is-destacada'); }, 2200);
  }
  raiz.querySelectorAll('.ie-term').forEach(function (a) {
    // Pasar el mouse abre y cierra; en pantallas táctiles solo cuenta el toque (el «mouse» que simula el
    // celular después de tocar cerraba la definición al instante).
    a.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') mostrar(a); });
    a.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') cerrarLuego(); });
    a.addEventListener('focus', function () { mostrar(a); });
    a.addEventListener('blur', cerrarLuego);
    a.addEventListener('click', function (e) {
      // Tocar o hacer clic abre la definición; el enlace al glosario está dentro de la burbuja.
      e.preventDefault();
      if (abierto === a && !tip.hidden && Date.now() - abiertoEn > 500) cerrar(); else mostrar(a);
    });
  });
  tip.addEventListener('pointerenter', function () { clearTimeout(cerrarTimer); });
  tip.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') cerrarLuego(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') cerrar(); });
  document.addEventListener('click', function (e) { if (abierto && !tip.contains(e.target) && !e.target.closest('.ie-term')) cerrar(); });
  window.addEventListener('scroll', function () { if (abierto) cerrar(); }, { passive: true });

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
