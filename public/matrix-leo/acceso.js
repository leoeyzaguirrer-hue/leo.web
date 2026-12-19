// Muestra el aviso de código incorrecto.
if (new URLSearchParams(location.search).get('error')) document.querySelector('.puerta__error').hidden = false;
