// Lab 05 · «Entender»: muestra en el cierre cuánta agua se te hizo la boca en cada tarea del experimento (versión del alumno).
// Lee lo que el experimento guardó solo en tu navegador (itaca-lab05-alumno-v1). Si faltan datos, no muestra nada.
(function () {
  'use strict';
  var fig = document.querySelector('[data-ie5-tus]');
  if (!fig) return;
  var datos;
  try { datos = JSON.parse(localStorage.getItem('itaca-lab05-alumno-v1')); } catch (e) { return; }
  if (!datos || !Array.isArray(datos.registro)) return;
  var niveles = {};
  datos.registro.forEach(function (r) {
    var n = r && parseInt(r.respuesta, 10);
    if (r && r.pregunta === 'boca' && typeof r.fase === 'string' && n >= 1 && n <= 5) niveles[r.fase] = n;
  });
  var fases = ['lista', 'describir', 'imaginar', 'opuesto'];
  if (!fases.every(function (f) { return niveles[f]; })) return;
  fig.hidden = false;
  var BASE = 150, ALTO = 24; // 5 × 24 = 120 como máximo
  var nombres = { lista: 'ROSKI en la lista', describir: 'ROSKI al describirlo', imaginar: 'ROSKI al imaginarlo', opuesto: 'TAMBE al imaginarlo' };
  var desc = fig.querySelector('[data-ie5-tus-desc]');
  if (desc) desc.textContent = 'Cuánta agua se te hizo la boca: ' + fases.map(function (f) { return nombres[f] + ', ' + niveles[f]; }).join('; ') + '.';
  function pintar() {
    fases.forEach(function (f) {
      var b = fig.querySelector('[data-fase="' + f + '"]');
      var n = fig.querySelector('[data-fase-n="' + f + '"]');
      var h = niveles[f] * ALTO;
      b.setAttribute('height', h);
      b.setAttribute('y', BASE - h);
      n.setAttribute('y', BASE - h - 8);
      n.textContent = niveles[f];
    });
  }
  setTimeout(pintar, 400);
})();
