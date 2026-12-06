// Página de acceso ITACA: muestra el aviso de clave incorrecta y recuerda a qué página volver.
(function () {
  'use strict';
  var params = new URLSearchParams(window.location.search);
  var error = document.querySelector('[data-itaca-error]');
  var volver = document.querySelector('[data-itaca-volver]');
  if (error && params.get('error') === '1') error.hidden = false;
  var errorDocente = document.querySelector('[data-itaca-error-docente]');
  if (errorDocente && params.get('error') === 'docente') errorDocente.hidden = false;
  var destino = params.get('volver') || '';
  // Si se viene de la zona docente, se avisa que hace falta la clave docente.
  var avisoDocente = document.querySelector('[data-itaca-docente]');
  if (avisoDocente && /^\/itaca\/docente(\/|$)/.test(destino)) avisoDocente.hidden = false;
  // El servidor vuelve a validar el destino; aquí solo se aceptan rutas de /itaca.
  if (volver && /^\/itaca(\/[\w\-./]*)?$/.test(destino)) volver.value = destino;

  // Botón de ojo: muestra u oculta la clave escrita.
  var clave = document.querySelector('[data-itaca-clave]');
  var ojo = document.querySelector('[data-itaca-ojo]');
  if (clave && ojo) {
    ojo.hidden = false;
    ojo.addEventListener('click', function () {
      var mostrar = clave.type === 'password';
      clave.type = mostrar ? 'text' : 'password';
      ojo.setAttribute('aria-pressed', String(mostrar));
      ojo.setAttribute('aria-label', mostrar ? 'Ocultar la clave' : 'Mostrar la clave');
      clave.focus();
    });
    // Al enviar, vuelve a ocultarla para que el navegador no la guarde como texto.
    clave.form.addEventListener('submit', function () {
      clave.type = 'password';
    });
  }
})();
