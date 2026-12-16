# Proyecto Máster ITACA · Lista de tareas

Espacio privado de la web para los alumnos del Máster de ITACA Formación: 9 laboratorios RFT
con experimentos, teoría, videos y material para después de clase. Se entra con una clave compartida,
sin registro.

**Reglas del proyecto**

- **Diseño:** todo lo visual se diseña en **Claude Design**. Las sesiones de código solo implementan esos diseños.
- **Una sesión por tarea grande.** Cada sesión lee este archivo, hace su parte y marca su casilla.
- **Fuente de los laboratorios:** repo `leoeyzaguirrer-hue/RFT-Web-Leo`, carpeta `Laboratorio/`.
- **Seguridad:** la web tiene una política CSP estricta. No se permiten `onclick`, scripts en línea ni estilos en línea.
  Por eso los laboratorios se reescriben al migrarlos; no basta con copiarlos.

Leyenda: 🎨 Claude Design · 💻 código (sesión de Claude Code) · 🎥 Leo (grabar, decidir, revisar)

---

## Fase 0 · Bases (sesión actual)

- [x] 💻 Puerta con clave en el servidor (`middleware.js`, con Routing Middleware de Vercel)
- [x] 💻 Página de acceso `/itaca/acceso` y portada provisional `/itaca`, con la lista de los 9 labs
- [x] 💻 Tarjeta "Máster ITACA" en `/recursos`
- [x] 💻 Excluir `/itaca` de Google: `noindex` y fuera del sitemap
- [x] 💻 Probar la clave en local con `npm run seguro`
- [x] 💻 Crear en Vercel la variable de entorno `ITACA_CLAVE` (producción y vistas previas, tipo protegido)
- [x] 💻 Comprobar en la vista previa de Vercel que `/itaca` sin clave lleva a la página de acceso
- [ ] 🎥 Entrar con la clave en la vista previa y, después de fusionar, en la web publicada
- [x] 💻 Zona docente `/itaca/docente` con su propia clave (`ITACA_CLAVE_DOCENTE`): solo la ve Leo
- [x] 🎥 Crear en Vercel la variable `ITACA_CLAVE_DOCENTE` (producción y vistas previas, tipo protegido), con una clave
      distinta de la de alumnos, y volver a publicar. Sin ella, la zona docente queda cerrada

## Fase 1 · Diseño (Claude Design) 🎨

Sistema de diseño en Claude Design: "Ítaca · Laboratorios RFT" (tokens, componentes y vistas de ejemplo).

- [x] 🎨 Portada del espacio ITACA: bienvenida, mapa de los 9 labs y progreso del alumno
- [x] 🎨 Página de acceso con clave
- [x] 🎨 Plantilla de laboratorio: portada del lab y navegación entre sus páginas (ver estructura abajo)
- [x] 🎨 Emblema de cada laboratorio y Modo clase (tema oscuro para proyectar)
- [ ] 🎨 Componentes: bloque de teoría, video, glosario, pregunta de repaso o quiz, "en sesión clínica", referencias
- [ ] 🎨 Lenguaje visual de los experimentos: estímulos A/B/C, claves relacionales, redes y flechas (sin emojis)
- [ ] 🎨 Versión móvil de todo lo anterior

## Fase 2 · Plantilla en código 💻 (después de la Fase 1)

- [x] 💻 Layout `Itaca` (src/layouts/Itaca.astro) con navegación entre páginas (anterior/siguiente e índice del lab)
- [x] 💻 Componentes Astro a partir de los diseños de la Fase 1 (src/components/itaca/, estilos en src/styles/itaca.css)
- [x] 💻 Portada de cada lab (/itaca/<lab>) y sus 5 páginas (/itaca/<lab>/<pagina>), con el contenido interno pendiente
- [ ] 🎥 Revisar los textos de borrador de cada lab en src/data/itaca.ts (metas, conceptos, pregunta de apertura, "Se conecta con")
- [ ] 💻 Motor común de experimentos: fases, avance, retroalimentación y reinicio, en un solo JS compartido
- [x] 💻 Progreso del alumno guardado en el navegador (qué páginas vio y qué labs completó): public/js/itaca.js
- [ ] 💻 Videos: elegir plataforma y abrirla en la CSP solo para `/itaca` (ver decisiones pendientes)
- [ ] 💻 Laboratorio piloto completo (el 01) para validar la plantilla antes de hacer los demás

## Fase 3 · Los 9 laboratorios (una sesión por lab, en paralelo) 💻🎥

| # | Laboratorio | Archivos de origen |
|---|---|---|
| 01 | Equivalencia de estímulos | `pantalla-1-equivalencia` |
| 02 | La clave relacional "es" | `laboratorio-crel-es` |
| 03 | Formación de clases relacionales | `laboratorio-rft` |
| 04 | Transformación de funciones | `laboratorio-transformacion` + `transformacion-experimento` (unir) |
| 05 | Claves relacionales y funcionales | `laboratorio-contextos` |
| 06 | Coherencia | `laboratorio-coherencia` |
| 07 | Reglas: pliance, tracking, augmenting | `laboratorio-reglas` + `nivel2-clinico` |
| 08 | Valores y jerarquía | `valores` |
| 09 | La fábrica del yo | `fabrica-yo` + `fabrica-yo-fases2-6` |

Para cada laboratorio:

- [ ] 💻 Migrar el experimento a la plantilla y reescribir su JS (sin `onclick` ni scripts en línea)
- [ ] 💻 Revisar la lógica del experimento: fases, errores y retroalimentación
- [ ] 💻 Escribir la teoría: qué proceso se demuestra, qué acaba de vivir el alumno y términos clave
- [ ] 💻 Preguntas de repaso con su respuesta comentada
- [ ] 💻 Sección "En sesión clínica": cómo se ve este proceso con un consultante
- [ ] 💻 Lecturas y referencias (APA)
- [ ] 🎥 Guion del video (se puede pedir con la skill de guiones) y grabación
- [ ] 🎥 Revisión final de Leo

Estado por laboratorio:

- [ ] 01 · [ ] 02 · [ ] 03 · [ ] 04 · [ ] 05 · [ ] 06 · [ ] 07 · [ ] 08 · [ ] 09

Avance del lab 01 (piloto) · contenido en [`contenido/01-equivalencia.md`](contenido/01-equivalencia.md):

- [x] 💻 Revisar la lógica del experimento: fallos del original y rediseño en fases (notas para la sesión de código)
- [x] 💻 Escribir la teoría: qué acaba de pasar, de Sidman a la RFT, glosario
- [x] 💻 Preguntas de repaso con su respuesta comentada (8) y ejercicios aplicados (2)
- [x] 💻 Sección "En sesión clínica" (3 viñetas)
- [x] 💻 Lecturas y referencias (APA), con marcas [verificar]
- [x] 💻 Borrador del guion del video (4 min aprox.)
- [x] 💻 Lista de bloques de contenido para diseñar los componentes en Claude Design
- [x] 💻 Prototipo funcional sin diseño del experimento rediseñado en `/itaca/prototipo-01` (añade `?largo` para prácticas
      de 6 ensayos). Lógica en `public/js/itaca-lab01-prototipo.js`; base para el motor común de experimentos
- [x] 💻 Dos versiones con el mismo motor: el modo presentación de Leo en `/itaca/docente/lab-01` y la versión del
      alumno en `/itaca/prototipo-01`, para repetirlo después de clase a su ritmo, con otros estímulos (A y C sílabas,
      B y D figuras, todos distintos de los de la demostración)
- [x] 💻 Modo presentación del prototipo: 18 pasos para proyectar y conducir con teclado o control remoto (F pantalla
      completa, I índice, N notas, R reiniciar), carteles "Pregunta a la clase", revelación paso a paso, red con camino y
      clases, cierre "9 enseñadas → 27 sin enseñar"
- [ ] 🎥 Leo prueba el prototipo (idealmente con alumnos) y dice qué cambiar
- [ ] 🎥 Leo revisa el contenido y resuelve las marcas [verificar]
- [ ] 💻 Migrar el experimento rediseñado a la plantilla
- [ ] 🎥 Grabar el video

Avance del lab 02 · contenido en [`contenido/02-clave-es.md`](contenido/02-clave-es.md):

- [x] 💻 Revisar la lógica del experimento original (`laboratorio-crel-es`): 7 fallos, entre ellos que la "derivación"
      del árbol no deriva nada (nunca se enseña) y que el árbol sale antes como distractor
- [x] 💻 Rediseño en 16 pasos: animación del niño que aprende «es» (muchos ejemplos, dos direcciones; palabra nueva en
      una sola dirección y prueba al revés), un símbolo nuevo ◈ que la clase aprende como clave, prueba con palabras sin
      sentido (mutua, combinatoria, función), contraste con un símbolo no entrenado ⧉, «soy un fracaso» y adelanto del lab 03
- [x] 💻 Teoría (qué acaba de pasar, de la equivalencia a la clave, arbitrario y no arbitrario), glosario
- [x] 💻 Preguntas de repaso (8) y ejercicios aplicados (2)
- [x] 💻 Sección "En sesión clínica" (3 viñetas ilustrativas) y lecturas (APA), con marcas [verificar]
- [x] 💻 Guion del video (3,5 min aprox.), grabado sobre la animación de clase en pantalla dividida
- [ ] 🎥 Leo revisa el contenido y resuelve las marcas [verificar]
- [x] 💻 Prototipo (motor propio `itaca-lab02-experimento.js`): modo presentación en `/itaca/docente/lab-02` y versión del
      alumno dentro del lab, en `/itaca/02-clave-es/experimento` (otros estímulos: ⟐, ⧈, KORB, NAFI, TEBU)
- [ ] 🎥 Leo prueba el prototipo y dice qué cambiar
- [ ] 🎥 Grabar el video

Avance del lab 03 · contenido en [`contenido/03-clases-relacionales.md`](contenido/03-clases-relacionales.md):

- [x] 💻 Revisar la lógica del experimento original (`laboratorio-rft`): 7 fallos, entre ellos que el alumno no responde
      nada, que todas las claves dan la misma cadena A–B–C y que faltan la oposición y la distinción
- [x] 💻 Rediseño en 18 pasos con las mismas tres figuras bajo comparación, oposición y distinción; la pregunta de Leo
      "¿qué pasa con las relaciones de no equivalencia?" y la tabla de Sidman a la RFT (implicación mutua, implicación
      combinatoria, transformación de funciones)
- [x] 💻 Teoría (las tres propiedades, familias de marcos, arbitrario), glosario, guion del video (4 min aprox.)
- [x] 💻 Preguntas de repaso (8), ejercicios aplicados (2), 3 viñetas clínicas ilustrativas y lecturas (APA), con marcas
      [verificar]
- [ ] 🎥 Leo revisa el contenido y resuelve las marcas [verificar]
- [x] 💻 Prototipo con el motor del lab 02: modo presentación en `/itaca/docente/lab-03` y versión del alumno en
      `/itaca/03-clases-relacionales/experimento` (otros estímulos: JOSK, WIRB, DREL)
- [ ] 🎥 Leo prueba el prototipo y dice qué cambiar
- [ ] 🎥 Grabar el video

Avance del lab 04 · contenido en [`contenido/04-transformacion.md`](contenido/04-transformacion.md):

- [x] 💻 Revisar los dos experimentos originales (`laboratorio-transformacion` + `transformacion-experimento`): 7 fallos,
      el principal que la simulación de Dougher et al. (2007) cuenta el resultado al revés
- [x] 💻 Rediseño en 16 pasos con sonido real (decisión de Leo): seis figuras del mismo tamaño, solo una suena; la
      incomodidad se copia (igual), crece (más que), baja (menos que) o se invierte (opuesto), con una figura de control
- [x] 💻 Teoría (condicionamiento, generalización y transformación), glosario, guion del video (4 min aprox.)
- [x] 💻 Preguntas de repaso (8), ejercicios aplicados (2), 3 viñetas clínicas ilustrativas y lecturas (APA), con marcas
      [verificar]
- [ ] 🎥 Leo revisa el contenido y resuelve las marcas [verificar]
- [x] 💻 Prototipo (motor `itaca-lab04-experimento.js`, sonido con Web Audio y destello): modo presentación en
      `/itaca/docente/lab-04` (una pantalla, con `itaca-escenario.js`) y versión del alumno en
      `/itaca/04-transformacion/experimento` (otros estímulos: GROL, PISK, DUMA, LEFO, RANU, MIZE)
- [ ] 🎥 Leo prueba el prototipo y dice qué cambiar
- [ ] 🎥 Grabar el video

Avance del lab 05 · contenido en [`contenido/05-contextos.md`](contenido/05-contextos.md):

- [x] 💻 Revisar el experimento original (`laboratorio-contextos`): 7 fallos, el principal que no muestra el contexto
      funcional (repite los labs 02 a 04) y que llama coordinación a "un tipo de perro" (jerarquía)
- [x] 💻 Rediseño en 16 pasos: "Un KIBO es un limón" fija en tres contextos (lista, descripción, imaginar que se muerde);
      el mismo contexto con otra relación (DUFE, lo opuesto); "Mi jefe es un león" en una reunión y en una fiesta;
      tabla Crel × Cfunc; contenido o contexto en consulta y la defusión
- [x] 💻 Teoría, glosario, guion del video (3,5 min aprox.), preguntas (8), ejercicios (2), 3 viñetas clínicas ilustrativas
      y lecturas (APA), con marcas [verificar]
- [ ] 🎥 Leo revisa el contenido y resuelve las marcas [verificar]
- [ ] 💻 Prototipo con el motor del lab 02: modo presentación en `/itaca/docente/lab-05` y versión del alumno en
      `/itaca/05-contextos/experimento` (otros estímulos: ROSKI, TAMBE, "Mi tía es un huracán")
- [ ] 🎥 Leo prueba el prototipo y dice qué cambiar
- [ ] 🎥 Grabar el video

Avance del lab 06 · contenido en [`contenido/06-coherencia.md`](contenido/06-coherencia.md):

- [x] 💻 Revisar el experimento original (`laboratorio-coherencia`): 7 fallos, el principal que el alumno no vive la
      coherencia (solo pulsa "enviar a la red") y que la coherencia aparece como algo que hace la red, no la persona
- [x] 💻 Rediseño en 17 pasos sobre el original (decisión de Leo: mejorar su laboratorio): tarea ambigua sin
      retroalimentación (dibujos en cajas, como Bordieri et al., 2016); TAVO > MIRK > SEPA sin corrección; ¿sentido o
      puntos? (Wray et al., 2012); la red original "soy inútil · siempre fallo · nadie me quiere" con sus experiencias,
      ahora con dos caminos (le cambia el sentido o deja que cuente); la experiencia ambigua y la regla como puente al
      lab 07
- [x] 💻 Revisión de fuentes (15 dic, pedido de Leo): se quitan descartar, reinterpretar y reorganizar como tres
      estrategias (ningún texto las propone) y se corrigen los datos de Bordieri, Wray y Pilgrim en el experimento,
      Entender, Aplicar, la escena clínica y el glosario
- [x] 💻 Teoría con la evidencia (biblioteca de Leo: Bordieri et al., Törneke), glosario, guion del video (3,5 min
      aprox.), preguntas (8), ejercicios (2), 3 viñetas clínicas ilustrativas y lecturas (APA), con marcas [verificar]
- [x] 💻 Cruzar con las diapositivas de coherencia (págs. 179 a 197): paso nuevo "rambután y yaca", ciclo de la pág. 183,
      viñeta de Luciano y Valdivia-Salas, y ajustes sugeridos en `diapositivas-ajustes.md` (bloque 7)
- [ ] 🎥 Leo revisa el contenido y resuelve las marcas [verificar]
- [ ] 💻 Prototipo con el motor del lab 02: modo presentación en `/itaca/docente/lab-06` y versión del alumno en
      `/itaca/06-coherencia/experimento` (otros estímulos: BOLU, KRESA, FINDO, Renata)
- [ ] 🎥 Leo prueba el prototipo y dice qué cambiar
- [ ] 🎥 Grabar el video

Avance del lab 07 · contenido en [`contenido/07-reglas.md`](contenido/07-reglas.md):

- [x] 💻 Revisar los experimentos originales (`laboratorio-reglas` + `nivel2-clinico`): 7 fallos, entre ellos tres modos
      separados (como si fueran tres tipos de reglas), un pliance sin consecuencia social real, la función decidida por
      autoinforme y la falta de la insensibilidad a las contingencias
- [x] 💻 Tres diseños propuestos; Leo eligió "Tres razones para la misma puerta" (9 dic). Rediseño en 18 pasos con el
      botón rojo de las diapositivas (143 a 146): la misma regla en tres rondas; cambia el mundo (tracking), quién mira
      (pliance, con Leo mirando y con los ojos cerrados) o solo las palabras (augmenting, segundos reales de pausa)
- [x] 💻 Teoría (la regla como red, del pliance al tracking, problemas clínicos), glosario, guion del video (4 min aprox.)
- [x] 💻 Preguntas de repaso (8), ejercicios aplicados (2, uno con el paraguas de tres personas), 3 viñetas clínicas
      ilustrativas y lecturas (APA), con marcas [verificar]
- [x] 💻 Rediseño (15 dic, pedido de Leo): un solo experimento (el botón que cambia en secreto) y tres estaciones
      (tracking, pliance, augmenting) con escenas de la vida real y de consultorio. Quedan fuera las rondas 2 y 3 (y con
      ellas los segundos de pausa). Textos: `src/data/itaca-lab07-estaciones.ts`; dibujos: `lab07/Dibujo7.astro`
- [ ] 🎥 Leo revisa el contenido y resuelve las marcas [verificar]
- [ ] 💻 Prototipo con el motor del lab 02: modo presentación en `/itaca/docente/lab-07` y versión del alumno en
      `/itaca/07-reglas/experimento` (botones azul y amarillo)
- [ ] 🎥 Leo prueba el prototipo y dice qué cambiar
- [ ] 🎥 Grabar el video

Avance del lab 08 · contenido en [`contenido/08-valores.md`](contenido/08-valores.md):

- [x] 💻 Revisar el experimento original (`valores`): 7 fallos, el principal que el alumno no deriva nada (solo elige
      de listas) y que dice que hay augmenting sin mostrarlo
- [x] 🎥 Leo elige el diseño (9 dic): opción A, "Un «es» que solo baja"
- [x] 💻 Rediseño en 16 pasos: "Toby es Pancho" y "Toby es un perro"; jerarquía con palabras sin sentido (ZIMA, VORK,
      PELT, LUSO, NIRA), propiedades que bajan y no suben; la pirámide del original ("Contribuir al bienestar de otros")
      como prueba de augmenting de 1 a 5; una acción nueva que se ubica sola; lo que no sube ("no fui → soy un
      desastre"), meta y valor, y "si nadie fuera a enterarse nunca"
- [x] 💻 Teoría (cruzada con las diapositivas 121 a 139), glosario, guion del video (4 min aprox.), preguntas (8),
      ejercicios (2), 3 viñetas clínicas ilustrativas y lecturas (APA), con marcas [verificar]
- [ ] 🎥 Leo revisa el contenido y resuelve las marcas [verificar]
- [ ] 💻 Prototipo con el motor del lab 02: modo presentación en `/itaca/docente/lab-08` y versión del alumno en
      `/itaca/08-valores/experimento` (otros estímulos: FASU, NOLK, DIRP, WEMA, YOTI; valor "Vivir con honestidad")
- [ ] 🎥 Leo prueba el prototipo y dice qué cambiar
- [ ] 🎥 Grabar el video

Avance del lab 09 · contenido en [`contenido/09-fabrica-yo.md`](contenido/09-fabrica-yo.md):

- [x] 💻 Revisar el experimento original (`fabrica-yo` + `fabrica-yo-fases2-6`): 9 fallos, entre ellos que las preguntas
      deícticas no tienen inversiones, que "yo soy mi pensamiento" se marca como error y el medidor inventado de
      "claridad del yo"
- [x] 🎥 Leo eligió el diseño (9 dic): opción C en tres actos
- [x] 💻 Rediseño en 17 pasos: la palabra que cambia de dueño (juego de perspectiva simple, invertida y doble, McHugh et
      al. 2004); tres maneras de decir yo (la tercera columna que no se llena); el alfiler "usted está aquí", "soy
      inútil" en coordinación y en jerarquía (Ignacio, lab 06), la misma frase desde tres lugares y el puente al paso 2
- [x] 💻 Cruzado con las diapositivas del selfing (págs. 161 a 178 y 101 a 110)
- [x] 💻 Teoría, glosario, guion del video (4 min aprox.), preguntas (8), ejercicios (2), 3 viñetas clínicas ilustrativas
      y lecturas (APA), con marcas [verificar]
- [ ] 🎥 Leo revisa el contenido y resuelve las marcas [verificar]
- [ ] 💻 Prototipo con el motor del lab 02: modo presentación en `/itaca/docente/lab-09` y versión del alumno en
      `/itaca/09-fabrica-yo/experimento` (otros estímulos: triángulo verde y estrella naranja, bancos, Renata)
- [ ] 🎥 Leo prueba el prototipo y dice qué cambiar
- [ ] 🎥 Grabar el video

## Fase 4 · Cierre

- [ ] 💻 Prueba en móvil, con teclado y de contraste en todo el espacio
- [ ] 🎥 Prueba piloto con uno o dos alumnos
- [ ] 🎥 Enviar la clave a los alumnos
- [ ] 🎥 Cambiar la clave en cada nueva promoción del máster (solo cambia la variable en Vercel)
- [ ] 🎥 **Al terminar los 9 labs: ajustar las diapositivas de RFT** al orden de los laboratorios, con sus correcciones
      y diapositivas nuevas. Guía paso a paso en [`diapositivas-ajustes.md`](diapositivas-ajustes.md) (decisión del
      9 de diciembre de 2026)

---

## Estructura propuesta de cada laboratorio (por páginas)

La idea: en clase se ve una parte y el alumno vuelve después a ver el resto.

| Página | Cuándo | Qué tiene |
|---|---|---|
| Portada del lab | — | Qué vas a aprender, cuánto dura y el mapa de páginas |
| 1 · El experimento | En clase | El laboratorio interactivo |
| 2 · Qué acaba de pasar | En clase | Explicación de lo que vivió el alumno en el experimento |
| 3 · Teoría y video | Después de clase | Teoría ampliada, video de Leo y glosario |
| 4 · Practica | Después de clase | Preguntas de repaso y ejercicios |
| 5 · En sesión clínica | Después de clase | Ejemplos clínicos, lecturas y referencias |

Esta estructura se confirma al diseñar la plantilla en Claude Design.

## Decisiones pendientes

- [ ] 🎥 ¿Dónde se suben los videos? YouTube "no listado" (gratis, pero con enlace público) o Vimeo (permite restringirlos a tu dominio)
- [ ] 🎥 ¿Qué partes se ven en clase y cuáles quedan para después? (la estructura de arriba es una propuesta)
- [ ] 🎥 ¿Se agregan más adelante otros módulos del repo (`contextualismo/`, `lenguaje-conducta/`, `conducta-privada/`)?

---

## Cómo funciona la clave

- Todo lo que está bajo `/itaca` pasa primero por `middleware.js`, que corre en Vercel antes de entregar la página.
- Sin la cookie de acceso, el visitante va a `/itaca/acceso`. Al escribir la clave correcta, el servidor guarda una
  cookie firmada por 120 días y lo deja pasar.
- La clave **no está en el código**: vive en la variable de entorno `ITACA_CLAVE` de Vercel. No distingue mayúsculas
  ni espacios al inicio o al final.
- Al cambiar la clave en Vercel (y volver a publicar), todas las sesiones anteriores dejan de valer.
- Sin la variable configurada, el espacio queda cerrado: no se abre con ninguna clave.
- **Zona docente:** todo lo que está bajo `/itaca/docente` pide otra clave, la de la variable `ITACA_CLAVE_DOCENTE`.
  La clave de alumnos no la abre (la página de acceso lo avisa). La clave docente abre la zona docente y también todo lo
  de los alumnos. Usa otra cookie (`itaca_docente`), también de 120 días. Sin la variable, la zona docente queda
  cerrada aunque el resto de `/itaca` funcione.
- Para salir: `/itaca/salir` (borra las dos cookies).
- En `npm run dev` la puerta **no** funciona (Astro no ejecuta el middleware de Vercel). Para probarla en local:
  `npm run build` y después `npm run seguro`. En local, la clave es `prueba-local` y la docente `prueba-docente`, salvo que definas `ITACA_CLAVE` o
  `ITACA_CLAVE_DOCENTE`.
- Nota: los archivos CSS y JS compilados (`/_astro/...`) no quedan protegidos. Los textos y la teoría van en el
  HTML, que sí lo está.

## Rediseño «red viva» (9 dic 2026)

- Estilos nuevos en `src/styles/itaca-vivo.css` (se carga después de `itaca.css` e `itaca-marca.css`; no cambia colores ni tipografías).
- Portada: tarjeta «Continuar», mapa que muestra la pregunta de cada lab, tres etapas (`etapasItaca` en `src/data/itaca.ts`, nombres en borrador) y cinco paradas.
- Estado real de cada lab: añadir el slug a `labsConExperimento` en `src/data/itaca.ts` cuando se publique su experimento (pasa de «Próximamente» a «Disponible» y su parada 1 a «Lista»).
- Portada de lab: «primera intuición» (texto libre, guardado solo en el navegador) y ruta de cinco paradas.
- Presentación docente en una sola pantalla: cargar `/js/itaca-escenario.js` DESPUÉS del motor en cada `docente/lab-NN.astro`. Esconde la barra de arriba (baja al acercar el mouse), simplifica el pie, ajusta la letra para que cada paso quepa sin bajar y pide pantalla completa al avanzar. No toca el motor: es el patrón para los labs siguientes.
- Movimiento en los experimentos: las entradas son iguales para todas las opciones y ocurren antes de responder (no dan pistas). Con «reducir movimiento» todo queda quieto.
- Pendiente (necesita tocar los motores, no se hizo): red que se dibuja en vivo durante todo el experimento y contador «enseñadas · aparecieron solas».

## Tres paradas (10 dic 2026, decisión de Leo)

La versión alumno pasa de 5 paradas a 3: **Experimento**, **Entender** (qué acaba de pasar + teoría con dibujos animados,
de la biblioteca de Leo) y **Aplicar** (preguntas autocorregibles de a una; escena clínica solo si el lab la pide).
Se migra lab por lab. Regla de escalera: cada lab profundiza solo en lo suyo y abre al siguiente.

- Lab 01: hecho. Entender en `src/components/itaca/lab01/Entender.astro`; preguntas en `src/data/itaca-aplicar.ts`;
  motor de preguntas `public/js/itaca-aplicar.js`; animaciones `public/js/itaca-entender.js`; estilos `src/styles/itaca-tres.css`.
- Lab 02: hecho. Entender en `src/components/itaca/lab02/Entender.astro` (cinco tramos: qué es una clave, cómo se
  aprende, parecido o clave, marco de coordinación, lo que viene). Escena clínica solo «Observa» (Tomás, «soy») en
  `src/data/itaca-clinica.ts`. Portada: `HeroRed` acepta `lab` con sus propios estímulos. Plan en la carpeta del
  proyecto `itaca/tres-paradas/lab02-plan.md`.
- Lab 03: hecho. Entender en `src/components/itaca/lab03/Entender.astro` (seis tramos; dibujos con prefijo `ie3-` en
  itaca-tres.css); nueve preguntas en `itaca-aplicar.ts`; escena clínica (Martín: comparación y oposición) en
  `src/data/itaca-clinica.ts`. Plan aprobado: /mnt/project-files/itaca/tres-paradas/lab03-plan.md.
- Lab 04: hecho. Entender en `src/components/itaca/lab04/Entender.astro` (seis tramos; dibujos con prefijo `ie4-` en
  `src/styles/itaca-tres-lab04.css`; en el cierre, tus barras del experimento con `public/js/itaca-entender-lab04.js`);
  nueve preguntas en `itaca-aplicar.ts`; escena clínica (Sofía y el avión: Observa + Tu turno) en `itaca-clinica.ts`.
  La escena clínica común (`EscenaClinica.astro`, `itaca-clinica.js`, `itaca-clinica.css`) nació en este lab.
  Plan aprobado: /mnt/project-files/itaca/tres-paradas/lab04-plan.md.
- Lab 05: hecho. Entender en `src/components/itaca/lab05/Entender.astro` (cinco tramos y un cierre que abre: no viaja
  todo, Crel y Cfunc, qué hace de Cfunc, clases funcionales, contenido y contexto; dibujos con prefijo `ie5-` en
  `src/styles/itaca-tres-lab05.css`; en el cierre, tus barras de salivación con `public/js/itaca-entender-lab05.js`);
  nueve preguntas en `itaca-aplicar.ts`; escena clínica (Andrea, «soy una inútil»: Observa + Tu turno con Julián) en
  `itaca-clinica.ts`. Quedan fuera las viñetas largas, la línea de tiempo y el video. Plan aprobado:
  /mnt/project-files/itaca/tres-paradas/lab05-plan.md.
- Lab 06: hecho. Entender en `src/components/itaca/lab06/Entender.astro` (cinco tramos: sin que nadie corrija, de
  dónde sale, sentido o puntos, lo que no encaja, las dos caras; dibujos con prefijo `ie6-` en
  `src/styles/itaca-tres-lab06.css`); nueve preguntas en `itaca-aplicar.ts`; escena clínica (Ignacio, «fue suerte»:
  Observa + Tu turno) en `itaca-clinica.ts`. Usa los estímulos y la persona de la versión del alumno (BOLU, KRESA,
  FINDO; Renata). Plan aprobado: /mnt/project-files/itaca/tres-paradas/lab06-plan.md.
- Lab 07: hecho; rediseñado el 15 dic. Entender en `src/components/itaca/lab07/Entender.astro` (seis tramos: qué es una
  regla, dejar de mirar, tracking, pliance, augmenting y la misma regla con tres razones; las estaciones salen de
  `src/data/itaca-lab07-estaciones.ts`, que también usa la versión docente; dibujos en `lab07/Dibujo7.astro` con
  `src/styles/itaca-lab07-dibujos.css`, todos en bucle); nueve preguntas en `itaca-aplicar.ts`; escena clínica (Andrés,
  «si no voy, estoy tranquilo»: Observa + Tu turno con «tengo que ir a la cena del domingo») en `itaca-clinica.ts`.
  Plan aprobado: /mnt/project-files/itaca/tres-paradas/lab07-plan.md.
- Lab 08: hecho. Entender en `src/components/itaca/lab08/Entender.astro` (cinco tramos: un «es» que solo baja, cómo se
  estudia la jerarquía, qué es un valor, tres rasgos de un valor, cuando en la cima hay un «debo»; dibujos con prefijo
  `ie8-` en `src/styles/itaca-tres-lab08.css`; usa los nombres de la versión alumno: FASU, NOLK, WEMA, YOTI y «vivir con
  honestidad»); nueve preguntas en `itaca-aplicar.ts`; escena clínica (Andrés, «no fui, soy un desastre de padre»:
  Observa + Tu turno con Tomás, meta vs valor) en `itaca-clinica.ts`. Plan aprobado:
  /mnt/project-files/itaca/tres-paradas/lab08-plan.md.
- Lab 09: hecho. Entender en `src/components/itaca/lab09/Entender.astro` (cinco tramos: «yo» cambia de dueño, simple /
  invertida / doble, tres maneras de decir yo, el yo como contexto no es un observador, y una retoma breve de los labs
  05, 06 y 08; dibujos con prefijo `ie9-` en `src/styles/itaca-tres-lab09.css`); diez preguntas en `itaca-aplicar.ts`;
  escena clínica (Tomás, «yo soy así»: Observa + Tu turno con la pregunta deíctica) en `itaca-clinica.ts`. Usa los
  estímulos y la persona de la versión del alumno (triángulo verde, estrella naranja; Renata, «soy aburrida»).
  Plan aprobado: /mnt/project-files/itaca/tres-paradas/lab09-plan.md.
- Para migrar otro lab: sumar su slug a `labsTresParadas` (src/data/itaca.ts) y a `TRES_PARADAS` (public/js/itaca.js),
  crear su `Entender.astro`, sus preguntas en `itaca-aplicar.ts` y las redirecciones de sus páginas viejas en vercel.json.
- La versión docente y la guía docente (`docs/itaca/contenido/NN-*.md`) no cambian.
- Escena clínica (Leo, 12 y 15 dic, todos los labs que la tienen): no va debajo de las preguntas. Al terminarlas, el
  cierre invita «¿Te gustaría practicarlo en sesión?» y, si el alumno acepta, la escena ocupa el lugar de las preguntas
  (con «Volver a las preguntas»; si ya las respondió antes, arriba aparece «Ir directo a la sesión»). El diálogo se ve
  frase por frase en un globo sobre quien habla, siempre en el mismo lugar (alto fijo = frase más larga; ▶ / ‹ ›): el
  alumno no tiene que bajar. Al terminar: la nota y «Bien, ahora te toca. Con tu consultante, ¿qué hubieras dicho?» →
  «Mi turno» cambia la sala por las preguntas de Tu turno, de a una.
- Criterios del molde (Leo, 10 dic, tras ver el lab 01): redacción para alguien que empieza (sumar oraciones si hace falta,
  no dar términos por supuestos); cada término técnico del texto va con `<T id="...">` (src/components/itaca/Termino.astro)
  y muestra su definición al pasar el mouse o tocar; el glosario sale de la misma lista (`src/data/itaca-glosario.ts`) y
  se ve en tarjetas; los dibujos se repiten solos cada 10 s mientras se ven y tienen botón «Ver de nuevo».
- Celular (Leo, 10 dic): cada lab de tres paradas cumple la regla de `docs/itaca/movil.md` (texto de 18 px, dibujos
  de borde a borde con rótulos más grandes, botones de 44 px, definiciones como hoja inferior, experimento a pantalla
  completa). Los estilos están en `src/styles/itaca-movil.css`: al hacer los dibujos de un lab nuevo, sumar ahí sus clases
  de rótulo y revisar cada dibujo a 390 px.
