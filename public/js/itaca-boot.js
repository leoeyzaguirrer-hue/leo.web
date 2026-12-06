// Espacio ITACA: aplica el Modo clase (tema oscuro "lab") antes de pintar, si el alumno lo dejó activado.
(function () {
  try {
    if (!document.documentElement.hasAttribute('data-tema-fijo') && localStorage.getItem('itaca-modo-clase') === '1') document.documentElement.setAttribute('data-theme', 'lab');
  } catch (e) { /* sin almacenamiento: tema claro */ }
})();
