// Parada «Aplicar» de Ítaca: preguntas autocorregibles, una por una (src/components/itaca/Aplicar.astro).
// Acierto: frase de por qué + botón para seguir. Error: pista breve y se puede reintentar. Nada sale del navegador.
(function () {
  'use strict';
  var raiz = document.querySelector('[data-aplicar]');
  if (!raiz) return;
  var slug = raiz.getAttribute('data-aplicar');
  var qs = Array.prototype.slice.call(raiz.querySelectorAll('[data-ia-q]'));
  var segs = raiz.querySelectorAll('.ia-prog__seg i');
  var cont = raiz.querySelector('[data-ia-cont]');
  var fin = raiz.querySelector('[data-ia-fin]');
  var actual = 0;
  var errores = [];
  var reducido = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  raiz.classList.add('ia--js');
  raiz.querySelector('[data-ia-prog]').hidden = false;
  qs.forEach(function (q) {
    q.querySelector('[data-ia-sol]').hidden = true;
    var c = q.querySelector('[data-ia-comprobar]');
    if (c) { c.hidden = false; c.disabled = true; }
  });

  function sacudir(el) {
    el.classList.remove('is-sacude');
    void el.offsetWidth; // reinicia la animación
    el.classList.add('is-sacude');
  }
  function mal(q, pista) {
    errores[actual] = (errores[actual] || 0) + 1;
    var caja = q.querySelector('[data-ia-mal]');
    caja.querySelector('[data-ia-pista]').textContent = pista || '';
    caja.hidden = false;
    sacudir(caja);
  }
  function bien(q) {
    q.querySelector('[data-ia-mal]').hidden = true;
    var caja = q.querySelector('[data-ia-bien]');
    caja.hidden = false;
    q.classList.add('is-resuelta');
    if (segs[actual]) segs[actual].classList.add('is-ok');
    var b = caja.querySelector('[data-ia-sig]');
    if (b) b.focus({ preventScroll: true });
  }

  function mostrar(n) {
    qs.forEach(function (q, k) { q.hidden = k !== n; q.classList.toggle('is-entra', k === n); });
    segs.forEach(function (s, k) { s.classList.toggle('is-actual', k === n); });
    if (cont) cont.textContent = (n + 1) + ' de ' + qs.length;
    actual = n;
  }
  function arriba() { raiz.scrollIntoView({ behavior: reducido ? 'auto' : 'smooth', block: 'start' }); }

  function terminar() {
    qs.forEach(function (q) { q.hidden = true; });
    var primeras = qs.filter(function (_, k) { return !errores[k]; }).length;
    var txt = primeras === qs.length
      ? 'Todas al primer intento. Impecable.'
      : primeras + ' de ' + qs.length + ' al primer intento. Las demás las resolviste con ayuda de las pistas: eso también es aprender.';
    fin.querySelector('[data-ia-resumen]').textContent = txt;
    fin.hidden = false;
    raiz.querySelector('[data-ia-prog]').classList.add('is-completo');
    if (cont) cont.textContent = 'Completado';
    arriba();
    fin.focus({ preventScroll: true });
    document.dispatchEvent(new CustomEvent('itaca:aplicar-fin', { detail: { slug: slug } }));
    try {
      var guardado = JSON.parse(localStorage.getItem('itaca-aplicar-v1')) || {};
      guardado[slug] = { completo: true, primerIntento: primeras, total: qs.length };
      localStorage.setItem('itaca-aplicar-v1', JSON.stringify(guardado));
    } catch (e) { /* sin almacenamiento */ }
  }

  qs.forEach(function (q) {
    var tipo = q.getAttribute('data-tipo');

    if (tipo === 'opcion') {
      q.querySelectorAll('.ia-op').forEach(function (b) {
        b.addEventListener('click', function () {
          if (q.classList.contains('is-resuelta')) return;
          if (b.hasAttribute('data-ok')) {
            b.classList.add('is-ok');
            q.querySelectorAll('.ia-op').forEach(function (o) { o.disabled = true; });
            bien(q);
          } else {
            b.classList.add('is-mal');
            b.disabled = true;
            sacudir(b);
            mal(q, b.getAttribute('data-pista'));
          }
        });
      });
    }

    if (tipo === 'clasificar') {
      var clas = q.querySelector('.ia-clas');
      q.querySelectorAll('.ia-fila').forEach(function (fila) {
        var correcta = fila.getAttribute('data-correcta');
        fila.querySelectorAll('.ia-chip').forEach(function (c) {
          c.addEventListener('click', function () {
            if (fila.classList.contains('is-ok')) return;
            if (c.getAttribute('data-valor') === correcta) {
              c.classList.add('is-ok');
              fila.classList.add('is-ok');
              fila.querySelectorAll('.ia-chip').forEach(function (o) { o.disabled = true; });
              q.querySelector('[data-ia-mal]').hidden = true;
              if (q.querySelectorAll('.ia-fila:not(.is-ok)').length === 0) bien(q);
            } else {
              c.classList.add('is-mal');
              c.disabled = true;
              sacudir(fila);
              mal(q, clas.getAttribute('data-pista'));
            }
          });
        });
      });
    }

    if (tipo === 'completar') {
      var comp = q.querySelector('.ia-comp');
      var sels = q.querySelectorAll('.ia-hueco');
      var boton = q.querySelector('[data-ia-comprobar]');
      sels.forEach(function (s) {
        s.addEventListener('change', function () {
          s.classList.remove('is-mal');
          boton.disabled = Array.prototype.some.call(sels, function (x) { return !x.value; });
        });
      });
      boton.addEventListener('click', function () {
        var todo = true;
        sels.forEach(function (s) {
          var ok = s.value === s.getAttribute('data-correcta');
          s.classList.toggle('is-ok', ok);
          s.classList.toggle('is-mal', !ok);
          if (!ok) todo = false;
        });
        if (todo) {
          sels.forEach(function (s) { s.disabled = true; });
          boton.hidden = true;
          bien(q);
        } else {
          sacudir(comp);
          mal(q, comp.getAttribute('data-pista'));
        }
      });
    }

    q.querySelector('[data-ia-sig]').addEventListener('click', function () {
      if (actual + 1 < qs.length) { mostrar(actual + 1); arriba(); }
      else terminar();
    });
  });

  raiz.querySelector('[data-ia-repetir]').addEventListener('click', function () {
    errores = [];
    fin.hidden = true;
    raiz.querySelector('[data-ia-prog]').classList.remove('is-completo');
    segs.forEach(function (s) { s.classList.remove('is-ok'); });
    qs.forEach(function (q) {
      q.classList.remove('is-resuelta');
      q.querySelector('[data-ia-mal]').hidden = true;
      q.querySelector('[data-ia-bien]').hidden = true;
      q.querySelectorAll('button.ia-op, button.ia-chip').forEach(function (b) { b.disabled = false; b.classList.remove('is-ok', 'is-mal'); });
      q.querySelectorAll('.ia-fila').forEach(function (f) { f.classList.remove('is-ok'); });
      q.querySelectorAll('.ia-hueco').forEach(function (s) { s.disabled = false; s.value = ''; s.classList.remove('is-ok', 'is-mal'); });
      var c = q.querySelector('[data-ia-comprobar]');
      if (c) { c.hidden = false; c.disabled = true; }
    });
    mostrar(0);
    arriba();
  });

  mostrar(0);
})();
