// Escenario de los experimentos: cada paso se ve entero, sin bajar. Vale para el docente y para el alumno.
// Va DESPUÉS del motor del laboratorio y no cambia nada de su funcionamiento: solo acomoda lo que el motor ya dibujó.
//   · La barra de arriba (título, botones, pasos) queda escondida y baja al acercar el mouse al borde superior.
//   · El contenido de cada paso se achica solo lo necesario para caber entero en la escena.
//   · El pie (contador y Siguiente) queda chico y discreto.
// Docente (/itaca/docente/lab-NN): la escena ocupa toda la ventana y al avanzar por primera vez se pide pantalla completa.
// Alumno (/itaca/NN-slug/experimento): la escena mide el alto de la ventana dentro de la página y, al avanzar, se
// acomoda para verse entera. En celular (sin mouse o hasta 600 px) no se activa: ahí manda docs/itaca/movil.md.
// Patrón para los laboratorios siguientes: basta con cargar este archivo después del motor.
(function () {
  'use strict';
  var escena = document.querySelector('.il-body--docente .escena');
  var docente = !!escena;
  if (!escena) {
    escena = document.querySelector('.escena[data-modo="alumno"]');
    if (!escena || !window.matchMedia('(min-width: 601px) and (hover: hover)').matches) return;
  }

  function iniciar() {
    var barra = escena.querySelector('.esc-barra');
    var pasos = escena.querySelector('.esc-pasos');
    var lienzo = escena.querySelector('.esc-lienzo');
    var cuerpo = escena.querySelector('.esc-cuerpo');
    if (!barra || !lienzo || escena.querySelector('.esc-techo')) return;

    // Techo: la barra y los pasos pasan a un panel que se esconde arriba.
    var techo = document.createElement('div');
    techo.className = 'esc-techo';
    escena.insertBefore(techo, barra);
    techo.appendChild(barra);
    if (pasos) techo.appendChild(pasos);
    var acciones = barra.querySelector('.esc-acciones');
    if (acciones && docente) {
      var salir = document.createElement('a');
      salir.className = 'esc-btn';
      salir.href = '/itaca/docente';
      salir.textContent = 'Zona docente';
      acciones.appendChild(salir);
    }
    if (docente) document.body.classList.add('il-body--escenario');
    else escena.classList.add('escena--ajustada');

    function mostrar(v) { escena.classList.toggle('esc--techo', v); }
    escena.addEventListener('mousemove', function (e) {
      var y = e.clientY - escena.getBoundingClientRect().top;
      if (y < 28) mostrar(true);
      else if (!techo.contains(e.target) && y > techo.offsetHeight + 24) mostrar(false);
    });
    escena.addEventListener('mouseleave', function () { mostrar(false); });
    techo.addEventListener('focusin', function () { mostrar(true); });
    techo.addEventListener('focusout', function () { if (!techo.matches(':hover')) mostrar(false); });

    // Ajuste: si el paso no cabe, se reduce la letra del lienzo (todo el experimento se mide en em) hasta que quepa.
    // Se mide la caja del contenido (offsetHeight), no el desplazamiento, para que las animaciones de entrada no cuenten.
    function sobra(usarScroll) {
      var cs = getComputedStyle(lienzo);
      var altoLibre = lienzo.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
      var anchoLibre = lienzo.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      for (var i = 0; i < lienzo.children.length; i++) {
        var c = lienzo.children[i];
        if (c.offsetHeight > altoLibre + 1 || c.offsetWidth > anchoLibre + 1) return true;
      }
      return usarScroll && (lienzo.scrollHeight > lienzo.clientHeight + 1 || lienzo.scrollWidth > lienzo.clientWidth + 1);
    }
    function ajustar(usarScroll) {
      lienzo.style.fontSize = '';
      var base = parseFloat(getComputedStyle(lienzo).fontSize);
      var f = 1;
      while (f > 0.5 && sobra(usarScroll)) {
        f -= 0.03;
        lienzo.style.fontSize = (base * f).toFixed(2) + 'px';
      }
    }
    var pendiente = 0, reposo = 0;
    function programar() {
      if (!pendiente) pendiente = requestAnimationFrame(function () { pendiente = 0; ajustar(false); });
      clearTimeout(reposo);
      reposo = setTimeout(function () { ajustar(true); }, 900); // ya sin animaciones: comprobación final
    }
    new MutationObserver(programar).observe(lienzo, { childList: true, subtree: true });
    if (cuerpo) new MutationObserver(programar).observe(cuerpo, { attributes: true, attributeFilter: ['class'] });
    window.addEventListener('resize', programar);
    document.addEventListener('fullscreenchange', programar);
    programar();

    // Docente: pantalla completa al avanzar por primera vez (hace falta un gesto de quien presenta).
    // Alumno: al avanzar, si la escena no se ve entera en la ventana, la página se mueve hasta mostrarla.
    var pedida = false;
    function pedir() {
      if (!docente) { encuadrar(); return; }
      if (pedida) return;
      pedida = true;
      if (!document.fullscreenElement && escena.requestFullscreen) {
        var p = escena.requestFullscreen();
        if (p && p.catch) p.catch(function () { /* el navegador no la permitió: se sigue en la ventana */ });
      }
    }
    function encuadrar() {
      if (document.fullscreenElement) return;
      var r = escena.getBoundingClientRect();
      if (r.top < -1 || r.bottom > window.innerHeight + 1) {
        var abajo = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
        escena.scrollIntoView({ block: r.height > window.innerHeight ? 'start' : 'center', behavior: abajo });
      }
    }
    document.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') pedir();
    }, true);
    var siguiente = escena.querySelector('.esc-siguiente');
    if (siguiente) siguiente.addEventListener('click', pedir);
  }

  if (escena.querySelector('.esc-barra')) iniciar();
  else {
    var espera = new MutationObserver(function () {
      if (escena.querySelector('.esc-barra')) { espera.disconnect(); iniciar(); }
    });
    espera.observe(escena, { childList: true });
  }
})();
