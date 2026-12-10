// Espacio ITACA (/itaca): progreso del alumno guardado en su navegador y Modo clase.
// No se envía nada a ningún servidor. Sin JavaScript todo sigue funcionando, solo sin progreso.
(function () {
  'use strict';
  var CLAVE = 'itaca-progreso-v1';
  var TOTAL_PAGINAS = 5;
  // Labs que ya pasaron a 3 paradas (src/data/itaca.ts → labsTresParadas). Mantener igual en los dos lados.
  var TRES_PARADAS = ['01-equivalencia', '02-clave-es', '03-clases-relacionales', '04-transformacion', '05-contextos', '06-coherencia', '07-reglas', '08-valores', '09-fabrica-yo'];
  function totalDe(slug) { return TRES_PARADAS.indexOf(slug) !== -1 ? 3 : TOTAL_PAGINAS; }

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
  function completo(slug) { return vistasDe(slug) >= totalDe(slug); }

  // 2. Menú del lab: marcar páginas vistas.
  if (lab) {
    var vistasLab = progreso.labs[lab] || [];
    document.querySelectorAll('.il-menu__item[data-pag], .il-parada[data-pag], .il-pasosm a[data-pag]').forEach(function (a) {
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
      if (dots) dots.setAttribute('aria-label', Math.min(n, totalDe(slug)) + ' de ' + totalDe(slug) + ' paradas vistas');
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
    var tituloCont = document.querySelector('[data-cont-titulo]');
    var boton = document.querySelector('[data-continuar]');
    if (cardActual) {
      var numero = cardActual.getAttribute('data-numero');
      if (meta) meta.textContent = 'Vas por el laboratorio ' + numero;
      if (tituloCont) tituloCont.textContent = cardActual.getAttribute('data-titulo');
      document.querySelectorAll('[data-cont-emb]').forEach(function (e) { e.hidden = e.getAttribute('data-cont-emb') !== actual; });
      if (boton) {
        boton.setAttribute('href', '/itaca/' + actual);
        boton.querySelector('[data-continuar-texto]').textContent = 'Continuar';
      }
    } else if (hechos === tarjetas.length) {
      if (meta) meta.textContent = 'Recorrido completo';
      if (tituloCont) tituloCont.textContent = 'Completaste los nueve laboratorios.';
      if (boton) boton.querySelector('[data-continuar-texto]').textContent = 'Repasar desde el 01';
    }

    // Mapa: al pasar, enfocar o tocar un nodo se muestra la pregunta de ese laboratorio.
    // El primer toque solo muestra la pregunta; tocar de nuevo el mismo nodo (o «Abrir») lleva al laboratorio.
    var mapa = document.querySelector('[data-mapa]');
    if (mapa) {
      var nodos = mapa.querySelectorAll('[data-map-nodo]');
      var elegido = '';
      var elegir = function (a) {
        elegido = a.getAttribute('data-map-nodo');
        nodos.forEach(function (n) { n.classList.toggle('is-sel', n === a); });
        mapa.querySelector('[data-map-num]').textContent = a.getAttribute('data-numero');
        mapa.querySelector('[data-map-titulo]').textContent = a.getAttribute('data-titulo');
        mapa.querySelector('[data-map-pregunta]').textContent = a.getAttribute('data-pregunta');
        mapa.querySelector('[data-map-link]').setAttribute('href', a.getAttribute('href'));
      };
      var porToque = false;
      nodos.forEach(function (a) {
        a.addEventListener('pointerdown', function (e) { porToque = e.pointerType !== 'mouse'; });
        a.addEventListener('mouseenter', function () { if (!porToque) elegir(a); });
        a.addEventListener('focus', function () { if (!porToque) elegir(a); });
        a.addEventListener('click', function (e) {
          if (porToque && elegido !== a.getAttribute('data-map-nodo')) { e.preventDefault(); elegir(a); }
          porToque = false;
        });
      });
      var inicial = mapa.querySelector('[data-map-nodo="' + (actual || nodos[0].getAttribute('data-map-nodo')) + '"]');
      if (inicial) elegir(inicial);
    }
  }

  // 4. Portada de un laboratorio: la primera intuición del alumno, guardada solo en su navegador.
  var intu = document.querySelector('[data-intuicion]');
  if (intu) {
    var CLAVE_INTU = 'itaca-intuicion-v1';
    var leerIntu = function () { try { return JSON.parse(localStorage.getItem(CLAVE_INTU)) || {}; } catch (e) { return {}; } };
    var slugIntu = intu.getAttribute('data-intuicion');
    var form = intu.querySelector('[data-intu-form]');
    var campo = form.querySelector('textarea');
    var ok = intu.querySelector('[data-intu-ok]');
    var guardada = leerIntu()[slugIntu] || '';
    form.hidden = false;
    if (guardada) { campo.value = guardada; form.querySelector('label').textContent = 'Esto pensaste antes de empezar'; }
    campo.addEventListener('input', function () { ok.hidden = true; });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var todas = leerIntu();
      var texto = campo.value.trim();
      if (texto) todas[slugIntu] = texto; else delete todas[slugIntu];
      try { localStorage.setItem(CLAVE_INTU, JSON.stringify(todas)); ok.hidden = false; } catch (err) { /* almacenamiento no disponible */ }
    });
  }
})();
