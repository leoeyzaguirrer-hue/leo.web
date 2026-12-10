// Escena clínica de Ítaca (src/components/itaca/EscenaClinica.astro). Aparece cuando el alumno termina las preguntas de
// «Aplicar» (o de entrada, si ya las terminó antes). «Observa»: el diálogo se muestra línea por línea y en el dibujo se
// ilumina quien habla. «Tu turno»: preguntas de a una; acierto = por qué + siguiente; error = pista + reintentar.
// Nada sale del navegador.
(function () {
  'use strict';
  var raiz = document.querySelector('[data-clinica]');
  if (!raiz) return;
  var slug = raiz.getAttribute('data-clinica');
  var reducido = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  raiz.classList.add('ic--js');

  // 1. Cuándo aparece: después de las preguntas.
  var aplicar = document.querySelector('[data-aplicar]');
  var yaHecho = false;
  try { yaHecho = !!((JSON.parse(localStorage.getItem('itaca-aplicar-v1')) || {})[slug] || {}).completo; } catch (e) { /* sin almacenamiento */ }
  function ir() {
    raiz.hidden = false;
    raiz.scrollIntoView({ behavior: reducido ? 'auto' : 'smooth', block: 'start' });
    raiz.focus({ preventScroll: true });
  }
  if (aplicar && !yaHecho) raiz.hidden = true;
  document.addEventListener('itaca:aplicar-fin', function () { raiz.hidden = false; });
  document.addEventListener('click', function (e) {
    if (e.target.closest && e.target.closest('[data-ia-escena]')) { e.preventDefault(); ir(); }
  });

  // 2. Observa.
  var lineas = Array.prototype.slice.call(raiz.querySelectorAll('[data-ic-linea]'));
  var personas = raiz.querySelectorAll('[data-ic-p]');
  var controles = raiz.querySelector('[data-ic-controles]');
  var play = raiz.querySelector('[data-ic-play]');
  var playTxt = raiz.querySelector('[data-ic-play-txt]');
  var todo = raiz.querySelector('[data-ic-todo]');
  var nota = raiz.querySelector('[data-ic-nota]');
  var turno = raiz.querySelector('[data-ic-turno]');
  var fin = raiz.querySelector('[data-ic-fin]');
  var qs = Array.prototype.slice.call(raiz.querySelectorAll('[data-ic-q]'));
  var mostradas = 0;
  var timer = null;
  var corriendo = false;

  controles.hidden = false;
  nota.hidden = true;
  if (turno) turno.hidden = true;
  fin.hidden = true;
  lineas.forEach(function (l) { l.hidden = true; });

  function habla(quien) {
    personas.forEach(function (p) { p.classList.toggle('is-habla', p.getAttribute('data-ic-p') === quien); });
  }
  function revelarResto() {
    nota.hidden = false;
    if (turno) { turno.hidden = false; mostrarQ(0); }
    else fin.hidden = false;
  }
  function mostrarLinea(n) {
    var l = lineas[n];
    l.hidden = false;
    l.classList.add('is-entra');
    habla(l.getAttribute('data-quien'));
    mostradas = n + 1;
  }
  function terminarDialogo() {
    corriendo = false;
    clearTimeout(timer);
    habla(null);
    playTxt.textContent = 'Ver de nuevo';
    revelarResto();
  }
  function paso() {
    if (mostradas >= lineas.length) { terminarDialogo(); return; }
    mostrarLinea(mostradas);
    var largo = lineas[mostradas - 1].textContent.length;
    timer = setTimeout(paso, Math.min(4200, 1400 + largo * 40));
  }
  play.addEventListener('click', function () {
    if (corriendo) { // pausa
      corriendo = false; clearTimeout(timer); playTxt.textContent = 'Seguir'; return;
    }
    if (mostradas >= lineas.length) { // ver de nuevo
      lineas.forEach(function (l) { l.hidden = true; l.classList.remove('is-entra'); });
      mostradas = 0;
    }
    corriendo = true;
    playTxt.textContent = 'Pausa';
    paso();
  });
  todo.addEventListener('click', function () {
    clearTimeout(timer);
    while (mostradas < lineas.length) mostrarLinea(mostradas);
    terminarDialogo();
  });

  // 3. Tu turno.
  var actual = 0;
  function mostrarQ(n) {
    qs.forEach(function (q, k) { q.hidden = k > n; if (k === n) q.classList.add('is-entra'); });
    actual = n;
  }
  qs.forEach(function (q, k) {
    q.querySelector('[data-ic-sol]').hidden = true;
    var mal = q.querySelector('[data-ic-mal]');
    var bien = q.querySelector('[data-ic-bien]');
    var hueco = q.querySelector('[data-ic-hueco]');
    q.querySelectorAll('.ia-op').forEach(function (b) {
      b.addEventListener('click', function () {
        if (q.classList.contains('is-resuelta')) return;
        if (b.hasAttribute('data-ok')) {
          b.classList.add('is-ok');
          q.classList.add('is-resuelta');
          q.querySelectorAll('.ia-op').forEach(function (o) { o.disabled = true; });
          mal.hidden = true;
          bien.hidden = false;
          if (hueco) { hueco.textContent = b.getAttribute('data-texto'); hueco.classList.add('is-lleno'); }
          var sig = bien.querySelector('[data-ic-sig]');
          if (sig) sig.focus({ preventScroll: true });
          if (k === qs.length - 1) fin.hidden = false;
        } else {
          b.classList.add('is-mal');
          b.disabled = true;
          mal.querySelector('[data-ic-pista]').textContent = b.getAttribute('data-pista') || '';
          mal.hidden = false;
          mal.classList.remove('is-sacude'); void mal.offsetWidth; mal.classList.add('is-sacude');
        }
      });
    });
    var sig = q.querySelector('[data-ic-sig]');
    if (sig) sig.addEventListener('click', function () {
      mostrarQ(k + 1);
      qs[k + 1].scrollIntoView({ behavior: reducido ? 'auto' : 'smooth', block: 'center' });
    });
  });
})();
