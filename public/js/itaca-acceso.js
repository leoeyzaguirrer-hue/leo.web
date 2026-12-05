// Página de acceso ITACA: muestra el aviso de clave incorrecta y recuerda a qué página volver.
(function () {
  'use strict';
  var params = new URLSearchParams(window.location.search);
  var error = document.querySelector('[data-itaca-error]');
  var volver = document.querySelector('[data-itaca-volver]');
  if (error && params.get('error') === '1') error.hidden = false;
  var destino = params.get('volver') || '';
  // El servidor vuelve a validar el destino; aquí solo se aceptan rutas de /itaca.
  if (volver && /^\/itaca(\/[\w\-./]*)?$/.test(destino)) volver.value = destino;
})();
