# Ítaca en el celular (versión alumno)

Regla del molde de tres paradas desde el 10 dic 2026 (pedido de Leo: «en el celular se ve muy chiquito»).
Vale para los labs 01-04 y para cada lab que pase a tres paradas (05-09). La vista docente y el escritorio no cambian.

## Dónde está

- `src/styles/itaca-movil.css`: todo lo de celular, dentro de `@media (max-width: 600px)`. Se importa al final de
  `src/pages/itaca/[lab].astro` y `src/pages/itaca/[lab]/[pagina].astro`, así que corrige a las demás hojas.
- `public/js/itaca-entender.js`: la definición de un término se abre con el toque y solo el mouse real la cierra al
  salir (antes, en táctil, se cerraba sola).

## La regla

1. **Texto de lectura a 18 px** (Entender), 17 px en preguntas, opciones y diálogos. Nada que se lea por debajo de 15 px.
2. **Menos marcos dentro de marcos.** Sección con 12 px de margen lateral; tarjetas con 16 px de relleno.
3. **Dibujos de borde a borde de su tarjeta.** Un SVG de 520 de ancho se ve a ~350 px en un celular: sus rótulos
   se multiplican por ~0,67. Por eso en `itaca-movil.css` cada clase de rótulo tiene su tamaño de celular
   (por ejemplo `.ie-rotulo` 13→17 y `.ie-t-media` 16→19; `.ie-t-chica` solo 12→13 porque va en dibujos densos).
   Al hacer los dibujos de un lab nuevo:
   - Dar clase a todo `<text>` (nunca `font-size` en el SVG) y sumar esa clase a la lista de celular.
   - Dejar aire alrededor de los rótulos: deben aguantar un 30 % más de tamaño sin chocar.
   - Si un dibujo es muy ancho o denso (cuatro redes en fila, tablas), mejor dos filas que una: en celular no crecerá.
   - Revisar cada dibujo a 390 px antes de dar el lab por hecho.
   - Ojo con el orden de las hojas: al construir, `itaca-movil.css` queda **antes** que las hojas propias de cada lab
     (`itaca-tres-labNN.css`), así que un tamaño de celular para una clase de esa hoja no gana si se pone en
     `itaca-movil.css`. Ponerlo al final de la hoja del propio lab, en su `@media (max-width: 600px)` (así lo hace el
     lab 06). Con el lab 04 pasa esto: sus rótulos `ie4-` en celular siguen en el tamaño de escritorio.
4. **Todo lo que se toca mide al menos 44 px de alto** (opciones, fichas, índice de tramos, «Ver de nuevo»).
5. **«Ver de nuevo» va en su propia línea**, arriba a la derecha del dibujo, no encima.
6. **Definiciones de términos: hoja que sube desde abajo**, a todo el ancho, con letra de 17 px.
7. **Índice de tramos en una fila que se desliza de lado** (antes se cortaba).
8. **Experimento: la escena ocupa la pantalla.** Sin marco ni margen, letra de 17 px, cabecera de una línea con
   botones solo de ícono (Sonido, Pausa, Pantalla completa) y sin la línea de atajos de teclado.
   Para un motor nuevo: usar `.esc-barra`, `.esc-btn`, `.esc-lienzo`, `.esc-pie` como el lab 01 y medir en `em`.
9. **Navegación entre paradas fija abajo** (`.il-mbar`, ya existía).

## Cómo revisar

Construir (`npx astro build`), `npx astro preview` y mirar con Playwright a 390 × 844 (`isMobile`, `hasTouch`)
la portada, el experimento (avanzar 2-3 pasos), cada dibujo de Entender, una definición tocada y Aplicar.
Comprobar que `document.documentElement.scrollWidth` sea 390 (nada se sale de la pantalla).
