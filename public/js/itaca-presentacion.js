// Modo presentación genérico de los laboratorios Ítaca (src/pages/itaca/docente/[lab].astro).
// Una diapositiva por paso. Regla de Leo: cada paso cabe entero en la pantalla (se reduce la letra hasta que entra,
// sin scroll); la barra de arriba aparece solo con el mouse cerca del borde; F pantalla completa.
// Teclas: → espacio PageDown avanzar · ← PageUp retroceder · Inicio/Fin · I índice · N notas · F pantalla completa · Esc cierra.
(function () {
  'use strict';
  var raiz = document.querySelector('[data-presentacion]');
  if (!raiz) return;
  var diapos = Array.prototype.slice.call(raiz.querySelectorAll('[data-diapo]'));
  if (!diapos.length) return;
  var indice = raiz.querySelector('.il-pres__indice');
  var botonesIndice = Array.prototype.slice.call(raiz.querySelectorAll('[data-ir]'));
  var contador = raiz.querySelector('[data-actual]');
  var clave = 'itaca-pres-' + location.pathname;
  var actual = 0;
  var notas = false;
  try { actual = Math.min(diapos.length - 1, Math.max(0, parseInt(sessionStorage.getItem(clave), 10) || 0)); } catch (e) {}

  var MAX = 30, MIN = 12;
  function ajustar(diapo) {
    var caja = diapo.querySelector('.il-pres__ajuste');
    if (!caja) return;
    var fs = Math.min(MAX, Math.max(MIN, Math.round(window.innerHeight / 30)));
    caja.style.setProperty('--pres-fs', fs + 'px');
    while (fs > MIN && (caja.scrollHeight > caja.clientHeight + 1 || caja.scrollWidth > caja.clientWidth + 1)) {
      fs -= 1;
      caja.style.setProperty('--pres-fs', fs + 'px');
    }
  }

  function mostrar(n) {
    actual = Math.min(diapos.length - 1, Math.max(0, n));
    diapos.forEach(function (d, k) {
      d.hidden = k !== actual;
      var aside = d.querySelector('.il-pres__notas');
      if (aside) aside.hidden = !notas;
    });
    botonesIndice.forEach(function (b, k) {
      if (k === actual) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current');
    });
    if (contador) contador.textContent = String(actual + 1);
    try { sessionStorage.setItem(clave, String(actual)); } catch (e) {}
    ajustar(diapos[actual]);
  }

  function alternarIndice(abrir) {
    indice.hidden = typeof abrir === 'boolean' ? !abrir : !indice.hidden;
    if (!indice.hidden && botonesIndice[actual]) botonesIndice[actual].focus();
  }
  function alternarNotas() { notas = !notas; mostrar(actual); }
  function pantallaCompleta() {
    if (document.fullscreenElement) { document.exitFullscreen(); return; }
    if (document.documentElement.requestFullscreen) document.documentElement.requestFullscreen();
  }

  raiz.addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (!b) return;
    var accion = b.getAttribute('data-accion');
    if (accion === 'indice') alternarIndice();
    else if (accion === 'notas') alternarNotas();
    else if (accion === 'completa') pantallaCompleta();
    else if (b.hasAttribute('data-ir')) { mostrar(parseInt(b.getAttribute('data-ir'), 10)); alternarIndice(false); }
  });

  document.addEventListener('keydown', function (e) {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    var k = e.key;
    if (k === 'ArrowRight' || k === ' ' || k === 'PageDown' || k === 'Enter' && !e.target.closest('button,a')) { e.preventDefault(); mostrar(actual + 1); }
    else if (k === 'ArrowLeft' || k === 'PageUp') { e.preventDefault(); mostrar(actual - 1); }
    else if (k === 'Home') mostrar(0);
    else if (k === 'End') mostrar(diapos.length - 1);
    else if (k === 'i' || k === 'I') alternarIndice();
    else if (k === 'n' || k === 'N') alternarNotas();
    else if (k === 'f' || k === 'F') pantallaCompleta();
    else if (k === 'Escape') alternarIndice(false);
  });

  // Barra superior: aparece con el mouse cerca del borde de arriba y se oculta al alejarse.
  document.addEventListener('mousemove', function (e) {
    var cerca = e.clientY < 70 || (raiz.querySelector('.il-pres__barra').contains(e.target));
    raiz.classList.toggle('is-barra', cerca);
  });

  // Al salir el mouse de la ventana, o al avanzar con el teclado o el control remoto, la barra se esconde.
  document.documentElement.addEventListener('mouseleave', function () { raiz.classList.remove('is-barra'); });
  document.addEventListener('keydown', function () { raiz.classList.remove('is-barra'); }, true);

  var espera;
  window.addEventListener('resize', function () { clearTimeout(espera); espera = setTimeout(function () { ajustar(diapos[actual]); }, 120); });
  document.addEventListener('fullscreenchange', function () { setTimeout(function () { ajustar(diapos[actual]); }, 80); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { ajustar(diapos[actual]); });
  mostrar(actual);
})();
