// Escena clínica de Ítaca (src/components/itaca/EscenaClinica.astro).
// 1. Entrada: al terminar las preguntas de «Aplicar», el cierre invita «¿Te gustaría practicarlo en sesión?». Si el
//    alumno acepta, la escena ocupa el lugar de las preguntas (no queda debajo). Si ya las respondió antes, arriba de
//    las preguntas aparece un atajo «Ir directo a la sesión».
// 2. Observa: cada frase aparece en un globo sobre quien habla, siempre en el mismo lugar (el alto del globo es el de la
//    frase más larga, así nada salta y nadie tiene que bajar). Se puede reproducir solo o avanzar frase por frase.
// 3. Al terminar el diálogo: la nota y «Bien, ahora te toca: con tu consultante, ¿qué hubieras dicho?». «Mi turno»
//    cambia la escena por las preguntas de «Tu turno», de a una; acierto = por qué + siguiente; error = pista.
// Nada sale del navegador.
(function () {
  'use strict';
  var raiz = document.querySelector('[data-clinica]');
  if (!raiz) return;
  var slug = raiz.getAttribute('data-clinica');
  var reducido = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  raiz.classList.add('ic--js');

  function alto(el, bloque) {
    el.scrollIntoView({ behavior: reducido ? 'auto' : 'smooth', block: bloque || 'start' });
  }

  // 1. Entrada.
  var aplicar = document.querySelector('[data-aplicar]');
  var volver = raiz.querySelector('[data-ic-volver]');
  var yaHecho = false;
  try { yaHecho = !!((JSON.parse(localStorage.getItem('itaca-aplicar-v1')) || {})[slug] || {}).completo; } catch (e) { /* sin almacenamiento */ }
  function entrar() {
    if (aplicar) { aplicar.hidden = true; volver.hidden = false; }
    raiz.hidden = false;
    alto(raiz);
    raiz.focus({ preventScroll: true });
  }
  function salir() {
    raiz.hidden = true;
    pausar();
    aplicar.hidden = false;
    alto(aplicar);
  }
  if (aplicar) {
    raiz.hidden = true;
    var atajo = aplicar.querySelector('[data-ia-atajo]');
    if (atajo && yaHecho) atajo.hidden = false;
    if (location.hash === '#escena') entrar();
  }
  volver.addEventListener('click', salir);
  document.addEventListener('click', function (e) {
    if (e.target.closest && e.target.closest('[data-ia-escena]')) { e.preventDefault(); entrar(); }
  });

  // 2. Observa.
  var observa = raiz.querySelector('.ic-observa');
  var inicio = raiz.querySelector('[data-ic-inicio]');
  var lineas = Array.prototype.slice.call(raiz.querySelectorAll('[data-ic-linea]'));
  var personas = raiz.querySelectorAll('[data-ic-p]');
  var controles = raiz.querySelector('[data-ic-controles]');
  var play = raiz.querySelector('[data-ic-play]');
  var playIco = raiz.querySelector('[data-ic-play-ico]');
  var playTxt = raiz.querySelector('[data-ic-play-txt]');
  var ant = raiz.querySelector('[data-ic-ant]');
  var sigL = raiz.querySelector('[data-ic-sig-l]');
  var cuenta = raiz.querySelector('[data-ic-cuenta]');
  var nota = raiz.querySelector('[data-ic-nota]');
  var paso = raiz.querySelector('[data-ic-paso]');
  var turno = raiz.querySelector('[data-ic-turno]');
  var rever = raiz.querySelector('[data-ic-rever]');
  var fin = raiz.querySelector('[data-ic-fin]');
  var qs = Array.prototype.slice.call(raiz.querySelectorAll('[data-ic-q]'));
  var actualL = -1; // frase a la vista (-1 = todavía no empieza)
  var timer = null;
  var corriendo = false;
  var terminado = false;

  controles.hidden = false;
  nota.hidden = true;
  if (turno) turno.hidden = true;
  fin.hidden = true;

  function habla(quien) {
    personas.forEach(function (p) { p.classList.toggle('is-habla', p.getAttribute('data-ic-p') === quien); });
  }
  function boton(ico, txt) { playIco.textContent = ico; playTxt.textContent = txt; }
  function mostrar(n) {
    actualL = n;
    inicio.classList.toggle('is-actual', n < 0);
    lineas.forEach(function (l, k) {
      l.classList.toggle('is-actual', k === n);
      l.classList.remove('is-entra');
      if (k === n) { void l.offsetWidth; l.classList.add('is-entra'); }
    });
    habla(n >= 0 ? lineas[n].getAttribute('data-quien') : null);
    ant.disabled = n <= 0;
    sigL.setAttribute('aria-label', n >= lineas.length - 1 ? 'Terminar la sesión' : 'Frase siguiente');
    cuenta.textContent = n >= 0 ? (n + 1) + ' de ' + lineas.length : '';
  }
  function pausar() {
    corriendo = false;
    clearTimeout(timer);
    if (!terminado) boton('▶', actualL < 0 ? 'Ver la sesión' : 'Seguir');
  }
  function terminar() {
    corriendo = false;
    clearTimeout(timer);
    terminado = true;
    habla(null);
    boton('↺', 'Ver de nuevo');
    nota.hidden = false;
    if (paso) paso.hidden = false; else fin.hidden = false;
    // Lo nuevo empieza en la nota: sube hasta ella solo si no se ve entera la invitación a «Mi turno».
    var ultimo = paso || fin;
    var abajo = window.innerWidth <= 600 ? 76 : 12;
    if (ultimo.getBoundingClientRect().bottom > window.innerHeight - abajo) alto(nota);
  }
  // Si los controles quedan fuera de la pantalla (celular, pantallas bajas), la sala sube una sola vez para quedar
  // entera a la vista; desde ahí todo pasa en el mismo lugar.
  function encuadrar() {
    var abajo = window.innerWidth <= 600 ? 76 : 12; // en celular, la barra de paradas fija abajo
    if (controles.getBoundingClientRect().bottom > window.innerHeight - abajo) alto(observa);
  }
  function avanzar() {
    if (actualL >= lineas.length - 1) { terminar(); return; }
    mostrar(actualL + 1);
  }
  function tic() {
    avanzar();
    if (!corriendo || terminado) return;
    var largo = lineas[actualL].textContent.length;
    timer = setTimeout(tic, Math.min(5200, 1800 + largo * 45));
  }
  play.addEventListener('click', function () {
    if (corriendo) { pausar(); return; }
    if (terminado) { terminado = false; mostrar(-1); }
    encuadrar();
    corriendo = true;
    boton('❚❚', 'Pausa');
    tic();
  });
  sigL.addEventListener('click', function () { pausar(); encuadrar(); avanzar(); });
  ant.addEventListener('click', function () { pausar(); if (actualL > 0) mostrar(actualL - 1); });
  mostrar(-1);

  // 3. Tu turno.
  function mostrarQ(n) {
    qs.forEach(function (q, k) { q.hidden = k !== n; q.classList.toggle('is-entra', k === n); });
  }
  if (turno) {
    raiz.querySelector('[data-ic-ami]').addEventListener('click', function () {
      observa.hidden = true;
      turno.hidden = false;
      rever.hidden = false;
      if (!qs.some(function (q) { return !q.hidden; })) mostrarQ(0);
      alto(turno);
    });
    rever.addEventListener('click', function () {
      turno.hidden = true;
      observa.hidden = false;
      alto(observa);
    });
  }
  qs.forEach(function (q, k) {
    q.hidden = true;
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
          if (k === qs.length - 1) { fin.hidden = false; alto(fin, 'nearest'); }
          else alto(bien, 'nearest');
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
      mostrarQ(k + 1); // de a una: la anterior sale y la nueva queda en el mismo lugar
      alto(turno);
    });
  });
})();
