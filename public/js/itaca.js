// Espacio ITACA (/itaca): progreso del alumno guardado en su navegador y Modo clase.
// No se envía nada a ningún servidor. Sin JavaScript todo sigue funcionando, solo sin progreso.
(function () {
  'use strict';
  var CLAVE = 'itaca-progreso-v1';
  var TOTAL_PAGINAS = 5;

  function leer() {
    try { return JSON.parse(localStorage.getItem(CLAVE)) || { labs: {}, ultimo: '' }; } catch (e) { return { labs: {}, ultimo: '' }; }
  }
  function guardar(p) {
    try { localStorage.setItem(CLAVE, JSON.stringify(p)); } catch (e) { /* almacenamiento no disponible */ }
  }
  var progreso = leer();
  if (!progreso.labs) progreso.labs = {};

  // 1. Registrar la visita a esta página (portada del lab = 0, páginas = 1..5).
  var body = document.body;
  var lab = body.getAttribute('data-lab');
  var pagina = parseInt(body.getAttribute('data-pagina'), 10);
  if (lab) {
    var vistas = progreso.labs[lab] || [];
    if (pagina > 0 && vistas.indexOf(pagina) === -1) vistas.push(pagina);
    progreso.labs[lab] = vistas;
    progreso.ultimo = lab;
    guardar(progreso);
  }
  function vistasDe(slug) { return (progreso.labs[slug] || []).length; }
  function completo(slug) { return vistasDe(slug) >= TOTAL_PAGINAS; }

  // 2. Menú del lab: marcar páginas vistas.
  if (lab) {
    var vistasLab = progreso.labs[lab] || [];
    document.querySelectorAll('.il-menu__item[data-pag]').forEach(function (a) {
      var n = parseInt(a.getAttribute('data-pag'), 10);
      if (vistasLab.indexOf(n) !== -1 && a.getAttribute('aria-current') !== 'page') a.classList.add('is-seen');
    });
    document.querySelectorAll('.il-mbar__dots i[data-pag]').forEach(function (i) {
      var n = parseInt(i.getAttribute('data-pag'), 10);
      if (vistasLab.indexOf(n) !== -1 && !i.classList.contains('is-current')) i.classList.add('is-seen');
    });
  }

  // 3. Portada del espacio: tarjetas, mapa y medidor de progreso.
  var tarjetas = document.querySelectorAll('[data-lab-card]');
  if (tarjetas.length) {
    var hechos = 0;
    var actual = progreso.ultimo && !completo(progreso.ultimo) ? progreso.ultimo : '';
    tarjetas.forEach(function (card) {
      var slug = card.getAttribute('data-lab-card');
      var n = vistasDe(slug);
      var chip = card.querySelector('[data-chip]');
      var accion = card.querySelector('[data-accion]');
      var puntos = card.querySelectorAll('[data-dots] i');
      puntos.forEach(function (p, k) { if (k < n) p.classList.add('is-seen'); });
      var dots = card.querySelector('[data-dots]');
      if (dots) dots.setAttribute('aria-label', Math.min(n, TOTAL_PAGINAS) + ' de ' + TOTAL_PAGINAS + ' páginas vistas');
      if (completo(slug)) {
        hechos++;
        chip.className = 'il-chip il-chip--done'; chip.textContent = 'Completado'; accion.textContent = 'Repasar';
      } else if (slug === actual) {
        card.classList.add('il-lab--current');
        chip.className = 'il-chip il-chip--current'; chip.textContent = 'En curso'; accion.textContent = 'Continuar';
      } else if (n > 0) {
        chip.className = 'il-chip il-chip--open'; chip.textContent = 'Empezado'; accion.textContent = 'Continuar';
      }
    });

    // Mapa: nodos completados, lab en curso y aristas recorridas.
    tarjetas.forEach(function (card) {
      var slug = card.getAttribute('data-lab-card');
      var nodo = document.querySelector('[data-nodo="' + slug + '"]');
      var num = document.querySelector('[data-num="' + slug + '"]');
      var halo = document.querySelector('[data-halo="' + slug + '"]');
      var arista = document.querySelector('[data-arista="' + slug + '"]');
      if (completo(slug)) {
        if (nodo) nodo.classList.add('il-net__node--done');
        if (num) num.classList.add('il-net__num--done');
        if (arista) arista.classList.remove('il-net__edge--todo');
      } else if (slug === actual) {
        if (nodo) nodo.classList.add('il-net__node--current');
        if (halo) halo.removeAttribute('visibility');
      }
    });

    // Medidor de progreso y botón principal.
    var cuenta = document.querySelector('[data-prog-count]');
    if (cuenta) cuenta.textContent = hechos + ' de ' + tarjetas.length;
    var barra = document.querySelector('[data-prog-bar]');
    if (barra) {
      barra.setAttribute('aria-label', hechos + ' laboratorios completados de ' + tarjetas.length + (actual ? '; uno en curso' : ''));
      barra.querySelectorAll('[data-seg]').forEach(function (s) {
        var slug = s.getAttribute('data-seg');
        if (completo(slug)) s.classList.add('is-done');
        else if (slug === actual) s.classList.add('is-current');
      });
    }
    var cardActual = actual && document.querySelector('[data-lab-card="' + actual + '"]');
    var meta = document.querySelector('[data-prog-meta]');
    var boton = document.querySelector('[data-continuar]');
    if (cardActual) {
      var numero = cardActual.querySelector('.il-lab__num').textContent;
      var titulo = cardActual.querySelector('.il-lab__title').textContent;
      if (meta) meta.textContent = 'Vas por el ' + numero + ' · ' + titulo;
      if (boton) {
        boton.setAttribute('href', '/itaca/' + actual);
        boton.querySelector('[data-continuar-texto]').textContent = 'Continuar con el ' + numero;
      }
    } else if (hechos === tarjetas.length && meta) {
      meta.textContent = 'Completaste los nueve laboratorios.';
    }
  }

  // 4. Modo clase: tema oscuro y letra más grande para proyectar.
  var interruptor = document.querySelector('[data-modo-clase]');
  if (interruptor) {
    var raiz = document.documentElement;
    var activo = raiz.getAttribute('data-theme') === 'lab';
    interruptor.hidden = false;
    interruptor.setAttribute('aria-pressed', String(activo));
    interruptor.addEventListener('click', function () {
      activo = !activo;
      raiz.setAttribute('data-theme', activo ? 'lab' : 'light');
      interruptor.setAttribute('aria-pressed', String(activo));
      try { localStorage.setItem('itaca-modo-clase', activo ? '1' : '0'); } catch (e) { /* sin almacenamiento */ }
    });
  }
})();
