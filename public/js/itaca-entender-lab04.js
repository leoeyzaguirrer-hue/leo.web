// Lab 04 · «Entender»: muestra tus barras de incomodidad del experimento (versión del alumno) en el cierre.
// Lee lo que el experimento guardó solo en tu navegador (itaca-lab04-alumno-v1). Si no hay datos, no muestra nada.
(function () {
  'use strict';
  var fig = document.querySelector('[data-ie4-tus]');
  if (!fig) return;
  var datos;
  try { datos = JSON.parse(localStorage.getItem('itaca-lab04-alumno-v1')); } catch (e) { return; }
  if (!datos || !Array.isArray(datos.registro)) return;
  var niveles = {};
  datos.registro.forEach(function (r) {
    if (r && r.fase === 'prueba' && typeof r.rol === 'string' && [1, 2, 3, 4, 5].indexOf(r.nivel) !== -1) niveles[r.rol] = r.nivel;
  });
  var roles = ['opuesta', 'control', 'menos', 'suena', 'igual', 'mas'];
  if (!roles.every(function (r) { return niveles[r]; })) return;
  fig.hidden = false;
  var BASE = 150, ALTO = 24; // 5 × 24 = 120 px como máximo
  var nombres = { opuesta: 'RANU', control: 'MIZE', menos: 'DUMA', suena: 'GROL', igual: 'LEFO', mas: 'PISK' };
  var desc = fig.querySelector('[data-ie4-tus-desc]');
  if (desc) desc.textContent = 'Tu incomodidad: ' + roles.map(function (r) { return nombres[r] + ' ' + niveles[r]; }).join(', ') + '.';
  function pintar() {
    roles.forEach(function (rol) {
      var b = fig.querySelector('[data-rol="' + rol + '"]');
      var n = fig.querySelector('[data-rol-n="' + rol + '"]');
      var h = niveles[rol] * ALTO;
      b.setAttribute('height', h);
      b.setAttribute('y', BASE - h);
      n.setAttribute('y', BASE - h - 8);
      n.textContent = niveles[rol];
    });
  }
  setTimeout(pintar, 400);
})();
