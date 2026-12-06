# Laboratorio 01 · Equivalencia de estímulos

> **Estado:** borrador de contenido para revisión de Leo. Laboratorio piloto: este archivo sirve para diseñar en
> Claude Design la plantilla de laboratorio con contenido real. Después se repite el mismo formato en los labs 02 a 09.
>
> **Fuente del experimento:** `RFT-Web-Leo/Laboratorio/pantalla-1-equivalencia.html` (+ su JS y su CSS).
> El experimento se **rediseña**; los cambios y los fallos del original están en las notas de desarrollo de la página 1.
>
> Las marcas **[verificar]** señalan datos que Leo debe comprobar antes de publicar.

---

## Bloques de contenido usados

Cada bloque del texto va dentro de un contenedor con esta forma:

```
:::tipo Título opcional
contenido
:::
```

Esta es la lista de tipos que aparecen en el laboratorio. Claude Design necesita un componente para cada uno.

| Bloque | Para qué sirve | Dónde aparece |
|---|---|---|
| `ficha` | Datos del lab: duración, cuándo se ve cada parte, requisitos | Portada |
| `objetivos` | Lista de objetivos de aprendizaje | Portada |
| `conceptos` | Conceptos clave en forma de etiquetas cortas | Portada |
| `mapa-paginas` | Las páginas del lab, marcando cuáles se ven en clase y cuáles después | Portada |
| `fase` | Tarjeta de una fase del experimento: nombre, qué se hace y cuántos ensayos | Página 1 |
| `consigna` | Texto exacto que el alumno ve en pantalla durante el experimento | Página 1 |
| `red` | Descripción de la red de estímulos que se dibuja y crece (nodos, líneas entrenadas y derivadas) | Páginas 1 y 2 |
| `cifra` | Número destacado con su explicación (por ejemplo, "6 entrenadas → 27 derivadas") | Páginas 1, 2 y 3 |
| `nota-desarrollo` | Notas para la sesión de código. **No se publican** | Página 1 |
| `resultado` | Texto que cambia según cómo le fue a la clase en el experimento (Leo elige cuál mostrar) | Página 2 |
| `teoria` | Explicación de fondo, en párrafos | Páginas 2 y 3 |
| `definicion` | Término y su definición técnica | Páginas 2 y 3 |
| `ejemplo` | Ejemplo cotidiano o de laboratorio que aterriza un concepto | Páginas 2 y 3 |
| `idea-clave` | Una sola idea destacada para recordar | Páginas 2, 3 y 5 |
| `reflexion` | Pregunta abierta para pensar, sin respuesta correcta | Páginas 2 y 5 |
| `linea-tiempo` | Hitos históricos en orden | Página 3 |
| `comparacion` | Dos o tres posturas lado a lado | Página 3 |
| `video` | Reproductor del video de Leo, con su duración y un resumen | Página 3 |
| `guion` | Guion del video, por segmentos y con tiempos. **No se publica**: es para que Leo grabe | Página 3 |
| `glosario` | Lista de términos con su definición breve | Página 3 |
| `pregunta` | Pregunta de repaso con opciones y respuesta comentada que se despliega | Página 4 |
| `ejercicio` | Ejercicio aplicado, con su solución desplegable | Página 4 |
| `vineta-clinica` | Caso breve de consulta con su análisis | Página 5 |
| `advertencia` | Precaución o límite del modelo | Página 5 |
| `puente` | Enlace a otro laboratorio que retoma el tema | Páginas 2 y 5 |
| `referencias` | Lecturas en formato APA, separadas en "para empezar" y "para profundizar" | Página 5 |

---

## Portada del laboratorio

# Equivalencia de estímulos

**Aprendes unas pocas relaciones. Aparecen muchas que nadie te enseñó.**

:::ficha
- **Duración en clase:** 35 minutos aprox. (experimento: 15 a 20 min · "Qué acaba de pasar": 15 min)
- **Duración después de clase:** 60 a 75 minutos aprox. (teoría y video: 25 min · práctica: 20 min · sesión clínica y lecturas: 20 a 30 min)
- **Regla:** estas duraciones son solo de planificación. No se muestran a los alumnos en ninguna pantalla (pueden resultar aversivas a quien tarda más).
- **Requisitos:** ninguno. Es el primer laboratorio del máster.
- **Necesitas:** un computador o un teléfono. Conviene hacer el experimento sin ayuda y sin tomar notas.
:::

:::objetivos
Al terminar este laboratorio podrás:

1. Describir el procedimiento de igualación a la muestra y distinguir una relación **entrenada** de una **derivada**.
2. Definir reflexividad, simetría, transitividad y equivalencia, y reconocer cada una en un ensayo concreto.
3. Calcular cuántas relaciones derivadas produce una red de equivalencia a partir de las que se entrenaron.
4. Explicar por qué la equivalencia de estímulos fue un punto de partida para el estudio conductual del lenguaje y la cognición, y cómo la RFT la reinterpreta.
5. Identificar en el habla de un consultante relaciones que no se aprendieron por experiencia directa.
:::

:::conceptos
Igualación a la muestra · Discriminación condicional · Relación entrenada · Relación derivada · Reflexividad ·
Simetría · Transitividad · Equivalencia · Clase de equivalencia · Marco de coordinación
:::

:::mapa-paginas
| Página | Cuándo |
|---|---|
| 1 · El experimento | En clase |
| 2 · Qué acaba de pasar | En clase |
| 3 · Teoría y video | Después de clase |
| 4 · Práctica | Después de clase |
| 5 · En sesión clínica y lecturas | Después de clase |
:::

---

## 1 · El experimento (en clase)

:::teoria Antes de empezar
Leo proyecta el experimento y lo conduce. La clase participa en voz alta: primero ve qué figuras van juntas, después
practica con ellas (una figura arriba, tres abajo, y la clase dice cuál es igual a la de arriba) y Leo marca la
respuesta que dice la mayoría.

Las combinaciones son arbitrarias: las decidimos nosotros.
:::

### Estímulos

El experimento usa **tres clases** de cuatro miembros cada una, repartidos en cuatro grupos (A, B, C y D). Los
estímulos son arbitrarios a propósito: figuras abstractas y sílabas sin significado, para que no tengan relaciones
previas entre sí (ni forma, ni color, ni orden, ni significado).

| Clase | Grupo A (figura) | Grupo B (sílaba) | Grupo C (figura) | Grupo D (sílaba) |
|---|---|---|---|---|
| 1 | A1 (espiral) | VEK | C1 (asterisco) | PIM |
| 2 | A2 (onda) | ZOF | C2 (rombo con línea) | TUK |
| 3 | A3 (reloj de arena) | DAJ | C3 (arco) | NOF |

Las figuras del prototipo son provisionales: las definitivas se definen en Claude Design (ver "Lenguaje visual de
los experimentos" en TAREAS.md). No deben parecerse entre sí ni a letras, números o emojis conocidos. Las sílabas
pueden cambiarse, pero no deben ser palabras del español.

En el texto de abajo, "A → B" significa: **arriba una figura del grupo A, elegir la sílaba del grupo B**.

### Cómo funciona: mostrar, practicar, al revés y equivalencia

El experimento sigue la estructura del laboratorio original de Leo, que es la más clara para clase. Cada grupo nuevo
pasa por el mismo ciclo:

1. **Mostrar:** se ven las tres combinaciones del grupo nuevo, "esto es igual a esto", una por clic.
2. **Practicar:** se responde en esa misma dirección, con retroalimentación, hasta acertar una ronda completa.
3. **Pregunta a la clase:** un cartel con un diagrama de lo enseñado (flechas sólidas) y de lo que se va a preguntar
   (flecha punteada con "?"). Leo hace la pregunta en voz alta; no hay botones de predicción.
4. **Al revés o equivalencia:** se pregunta algo que nunca se mostró ni se practicó. No se dice si la respuesta es
   correcta hasta terminar la ronda.
5. **Revelación paso a paso:** cada clic de Leo enciende una parte de la red, sube el contador y al final aparece el
   nombre del concepto.

### Dos versiones: la de clase y la del alumno

El mismo experimento, con el mismo motor, tiene dos versiones:

- **Modo presentación** (`/itaca/docente/lab-01`, zona docente con su propia clave): Leo lo proyecta y lo conduce.
  Es lo que se describe en esta página.
- **Versión del alumno** (`/itaca/prototipo-01`, con la clave de alumnos): después de la demostración, cada alumno
  vuelve a entrar y lo repite a su ritmo. Los pasos son los mismos, pero con **otros estímulos**, para que no repita
  de memoria lo que vio en clase: los grupos A y C son sílabas y los grupos B y D son figuras.

| Clase | Grupo A (sílaba) | Grupo B (figura) | Grupo C (sílaba) | Grupo D (figura) |
|---|---|---|---|---|
| 1 | TAV | B1 (tres círculos) | NUZ | D1 (hexágono) |
| 2 | MUB | B2 (escalera) | BEX | D2 (lazo) |
| 3 | KEF | B3 (cuadrado abierto) | YAF | D3 (cúpula) |

Cambios de la versión del alumno: los textos están en segunda persona del singular ("¿Qué crees que pasará?"), el cartel de pregunta se
llama "Antes de seguir, piénsalo", no tiene índice ni notas, se avanza con el botón **Siguiente** (o el teclado), y al
final tiene un botón para empezar de nuevo. Está pensada también para el teléfono.

### Modo presentación

Está pensado para proyectarlo en clase, como una diapositiva 16:9, y conducirlo con el teclado o con un control remoto
de presentaciones:

| Tecla | Qué hace |
|---|---|
| → · espacio · Av Pág · Enter | Avanzar (siguiente combinación, siguiente flecha, siguiente paso) |
| ← · Re Pág | Volver al paso anterior (se olvidan sus respuestas) |
| 1 · 2 · 3 | Elegir la opción que dice la clase |
| F | Pantalla completa |
| I | Índice: saltar a cualquiera de los 18 pasos |
| N | Notas para Leo del paso actual (no las ve la clase si se abren solo un momento) |
| R | Empezar de nuevo |
| Esc | Cerrar el índice o las notas |

- Por defecto las prácticas son cortas (cada combinación una vez: 3 ensayos). Con `?largo` en la dirección, cada
  combinación sale dos veces (6 ensayos).
- Al saltar hacia adelante con el índice, las rondas que nadie respondió cuentan como acertadas, para que la red se vea
  completa si se retoma la clase a mitad de camino.

### Los 18 pasos

| # | Parte | Paso |
|---|---|---|
| 1 | Inicio | Portada |
| 2 | Tres grupos | Mostrar A = B |
| 3 | Tres grupos | Practicar A → B |
| 4 | Tres grupos | Pregunta: ¿y al revés? |
| 5 | Tres grupos | Ronda al revés B → A |
| 6 | Tres grupos | Mostrar B = C |
| 7 | Tres grupos | Practicar B → C |
| 8 | Tres grupos | Pregunta: ¿al revés otra vez? |
| 9 | Tres grupos | Ronda al revés C → B |
| 10 | Tres grupos | Pregunta: ¿A con C? |
| 11 | Tres grupos | Ronda de la equivalencia |
| 12 | La red crece | ¿Un grupo más? |
| 13 | La red crece | Mostrar C = D |
| 14 | La red crece | Practicar C → D |
| 15 | La red crece | Pregunta: ¿D con todos? |
| 16 | La red crece | Ronda final |
| 17 | Cierre | Enseñamos poco, apareció mucho |
| 18 | Cierre | Adelanto: la función viaja |

### Parte 1 · Tres grupos

:::fase Paso 1 · Portada
**Qué se ve:** el título y cuatro estímulos de muestra.
**Nota para Leo:** presentar el experimento y pedir a la clase que no tome notas: que lo vivan.
:::

:::consigna
**Equivalencia de estímulos**

Vamos a aprender algunas combinaciones entre figuras y sílabas. Después veremos qué pasa con combinaciones que
**nadie enseñó**.
:::

:::fase Paso 2 · Mostrar A = B
**Qué se ve:** las tres combinaciones aparecen una por clic: espiral = VEK, onda = ZOF, reloj de arena = DAJ.
**Nota para Leo:** nombrarlas en voz alta ("la espiral es igual a VEK") e insistir en que son arbitrarias.
:::

:::consigna
**Grupo A = grupo B**

Cada figura del grupo A es igual a una sílaba del grupo B. Mírenlas bien.
:::

:::fase Paso 3 · Practicar A → B
**Qué se hace:** arriba una figura del grupo A; abajo, las tres sílabas del grupo B. La clase dice el número y Leo
presiona 1, 2 o 3.
**Ensayos:** una ronda de 3 (6 con `?largo`), en orden aleatorio, sin repetir la misma muestra dos veces seguidas. La
posición de la respuesta correcta cambia.
**Retroalimentación:** "¡Correcto!" con una línea verde de la muestra a la opción elegida, o "No. Era esta.": la opción
elegida se sacude, la correcta late y una línea la une con la muestra. No se reintenta. Arriba, unos puntos marcan el
avance de la ronda.
**Para avanzar:** acertar una ronda completa. Si hay errores, se repite la ronda.
**Al terminar:** "Ronda completa": la red con las flechas recién enseñadas dibujándose.
:::

:::fase Paso 4 · Pregunta a la clase: ¿y al revés?
**Qué se ve:** un cartel con el diagrama A → B (enseñada) y B → A (punteada, con "?").
**Nota para Leo:** preguntar qué creen que pasará y pedir que levanten la mano quienes creen que responderán al azar.
:::

:::consigna
**¿Y si lo preguntamos al revés?**

Enseñamos **A → B**. Ahora mostraremos la sílaba y pediremos la figura: **B → A**. Esto nunca lo enseñamos. ¿Qué creen
que pasará?
:::

:::fase Paso 5 · Ronda al revés B → A (simetría)
**Qué se hace:** arriba una sílaba del grupo B; abajo, las tres figuras del grupo A. Esta dirección nunca se mostró ni
se practicó.
**Ensayos:** 3, sin retroalimentación: la opción elegida solo se marca un momento.
**Revelación:** la lista de respuestas con ✓ o ✗ y la red. Cada clic enciende una flecha nueva; después el contador
sube y aparece el concepto.
:::

:::consigna
**Nunca enseñamos esta dirección**

Esto se llama **simetría**: si A = B, entonces B = A. Nadie lo enseñó.
:::

:::fase Pasos 6 y 7 · Mostrar y practicar B = C
**Qué se ve:** VEK = asterisco, ZOF = rombo con línea, DAJ = arco. Luego, igual que el paso 3, con el grupo B arriba y el
grupo C abajo.
**Nota para Leo:** solo se conecta B con C. A y C nunca aparecerán juntos.
:::

:::fase Paso 8 · Pregunta a la clase: ¿al revés otra vez?
**Qué se ve:** el diagrama A → B → C y, punteada, C → B.
**Nota para Leo:** preguntar si alguien cambió de idea respecto a la primera vez.
:::

:::fase Paso 9 · Ronda al revés C → B (simetría)
**Igual que el paso 5:** arriba una figura del grupo C, elegir la sílaba del grupo B. 3 ensayos.
:::

:::consigna
**Otra vez al revés, sin enseñarlo**

Otra vez **simetría**: si B = C, entonces C = B.
:::

:::fase Paso 10 · Pregunta a la clase: ¿A con C?
**Qué se ve:** el diagrama A → B → C y, punteada en las dos direcciones, A ↔ C.
**Nota para Leo:** el momento clave. A y C nunca estuvieron en la misma pantalla: "¿cómo podrían saber cuál va con
cuál?".
:::

:::consigna
**A y C nunca estuvieron juntos**

Enseñamos **A → B** y **B → C**. ¿Podremos responder **A → C**, y también **C → A**?
:::

:::fase Paso 11 · La ronda de la equivalencia: A → C y C → A
**Qué se hace:** se combinan los grupos A y C, que nunca estuvieron juntos, en las dos direcciones.
**Ensayos:** 6 (3 de A → C, transitividad; 3 de C → A, equivalencia), mezclados y sin retroalimentación.
**Revelación, un clic por clase:** se resalta el camino A → B → C y aparece el atajo A ↔ C ("lo sacaron pasando por
B"). Después el contador sube a 12 y aparecen los nombres **transitividad** y **equivalencia**. Con un último clic, cada
fila se rodea de una banda de color: cada clase es una **clase de equivalencia**.
:::

:::consigna
**A y C nunca estuvieron juntos**

Como A es igual a B, y B es igual a C, respondieron que A es igual a C (**transitividad**), y también al revés, que C es
igual a A (**equivalencia**). Los tres grupos ya funcionan como uno solo.
:::

:::cifra
**6 combinaciones enseñadas → 12 que salen sin enseñarlas**

Por cada clase de tres miembros se enseñaron 2 combinaciones y aparecieron 4 que nadie enseñó: B → A, C → B, A → C y
C → A.
:::

### Parte 2 · La red crece

:::fase Paso 12 · ¿Un grupo más?
**Qué se ve:** la red tal como va.
**Nota para Leo:** pedir que adivinen cuántas combinaciones aparecerán sin enseñarlas.
:::

:::consigna
**¿Y si agregamos un grupo más?**

Enseñaremos solo **tres combinaciones nuevas**. ¿Cuántas creen que aparecerán sin enseñarlas?
:::

:::fase Pasos 13 y 14 · Mostrar y practicar C = D
**Qué se hace:** igual que los pasos 2 y 3, con el grupo D: asterisco = PIM, rombo con línea = TUK, arco = NOF.
:::

:::fase Paso 15 · Pregunta a la clase: ¿D con todos?
**Qué se ve:** el diagrama con una sola flecha enseñada hacia D y las preguntas punteadas de D con todos los grupos.
:::

:::consigna
**¿D con todos los demás?**

Solo enseñamos **C → D**. Ahora preguntaremos D con todos los grupos, en las dos direcciones.
:::

:::fase Paso 16 · La ronda final
**Qué se hace:** todo lo que une al grupo D con los demás, en todas las direcciones, mezclado y sin retroalimentación.
**Ensayos (15):** D → C (simetría), B → D y A → D (transitividad), D → B y D → A (equivalencia), 3 de cada uno.
**Revelación:** un clic enciende toda la red en cascada y el contador sube de 12 a 27. Otro clic junta las clases, ahora
con cuatro miembros cada una.
:::

:::consigna
**Solo enseñamos C → D**

Con **3 combinaciones nuevas** aparecieron **15** que nadie enseñó. Cada clase ahora tiene 4 miembros.
:::

:::red Cómo crece la red (por cada clase)
| Grupos | Te enseñamos | Salen sin enseñar |
|---|---|---|
| 3 | 2 | 4 |
| 4 | 3 | 9 |
| 5 | 4 | 16 |
| 10 | 9 | 81 |

Lo que se enseña crece de uno en uno. Lo que sale sin enseñar crece al cuadrado: con *n* grupos, (*n* − 1)².
:::

:::red La red en pantalla
Se muestra al final de cada práctica y de cada ronda nueva, nunca durante las rondas, para que no dé pistas. Un nodo
por estímulo: una fila por clase y una columna por grupo.

- Flecha sólida azul: combinación que se enseñó (A → B, B → C, C → D).
- Flecha naranja: combinación que nunca se enseñó y la clase acertó.
- Flecha gris punteada: combinación que nunca se enseñó y no salió.
- Las combinaciones que saltan un grupo se dibujan como curvas.
- Bandas de color: cada fila es una clase de equivalencia.
:::

### Cierre

:::fase Paso 17 · Enseñamos poco, apareció mucho
**Qué se ve:** "9 enseñadas → 27 salen sin enseñar", con los números contando hacia arriba, la red completa con sus
bandas y un gráfico de barras de cómo crece la red con 3, 4, 5 y 10 grupos.
**Nota para Leo:** lo enseñado crece de uno en uno; lo que aparece sin enseñar, al cuadrado. Conectar con el lenguaje.
Desde aquí se puede volver a las diapositivas.
:::

:::cifra
**9 combinaciones enseñadas → 27 que salen sin enseñarlas**

Con el cuarto grupo se enseñaron 3 combinaciones nuevas y aparecieron 15 nuevas sin enseñarlas.
:::

:::fase Paso 18 · Adelanto: la función viaja por la red
**Qué se hace:** se informa que PIM "hace perder 10 puntos". Luego la clase elige cuál de las tres figuras del grupo A
evitaría, y Leo marca la que diga la mayoría. Suele ser la espiral, que nunca se asoció con perder puntos: solo está en
la misma clase que PIM.
**Para qué:** un gancho breve hacia el laboratorio 04 (transformación de funciones). No se explica aquí.
:::

:::consigna
**La función viaja por la red**

Mucha gente evita esta figura, aunque nunca se relacionó con perder puntos: solo está en la misma clase que PIM.
Esto se llama transformación de funciones, y lo veremos en el laboratorio 04.
:::

:::nota-desarrollo Fallos del experimento original (para la sesión de código)
Revisión de `pantalla-1-equivalencia.html` y `js/pantalla-1-equivalencia.js` en el repo `RFT-Web-Leo`. Se conserva su
estructura (mostrar, practicar, al revés, equivalencia) y se corrigen estos fallos:

1. **Fase 8: estímulos que no existen en la red.** Las muestras `🟥` y `🟩` no pertenecen al conjunto D (que es 🔺 🟧 🟪). El alumno acierta 🟥→🔴 y 🟩→🟢 por **semejanza de color**, no por equivalencia. Justo lo contrario de lo que se quiere demostrar. Según el entrenamiento, deberían ser 🟧→🔴 y 🟪→🟢.
2. **Las rondas nuevas dan retroalimentación y permiten reintentar.** Todas las fases muestran "✅ Correcto / ❌ Incorrecto" y el ensayo no avanza hasta acertar. Así una relación que nunca se enseñó se puede aprender por descarte, y no se puede medir el acierto al primer intento. En el rediseño, las rondas nuevas se responden una sola vez y los resultados se ven al final de la ronda.
3. **Las fases no prueban lo que dicen sus títulos.**
   - "Fase 2 · Simetría A–B y B–A": la mitad de los ensayos son A→B, la relación ya enseñada (es práctica, no simetría).
   - "Fase 4 · Simetría B–C y C–B": igual, los tres primeros ensayos son B→C, la relación enseñada.
   - "Fase 5 · Transitividad A–C y C–A": 3 ensayos A→C y uno solo C→A (que en rigor es una prueba de equivalencia).
   - "Fase 7 · Simetría C–D y D–C": solo hay ensayos C→D, que es la relación enseñada. No hay ninguno D→C.
   - "Fase 8 · Derivación D–A y A–D" y "Fase 9 · D–B y B–D": solo hay ensayos en una dirección.
   En el rediseño, la práctica y las rondas al revés son pasos separados, y cada ronda prueba exactamente lo que dice.
4. **Los resultados finales están fijos en el código.** `mostrarResultadosFinales()` siempre escribe 12 simetrías y 6 transitividades. "Combinaciones aprendidas" muestra el total de clics, errores incluidos.
5. **La predicción del alumno se pierde.** `iniciarEnsayosF5()` solo la escribe en la consola. En el rediseño ya no hay botones de predicción: Leo hace la pregunta en voz alta con un cartel.
6. **Estímulos con relaciones previas.** UNO, DOS y TRES tienen orden; ⭐, ❤️ y 🌙 tienen significado; 🔴 y 🟧 se parecen en color. Todo eso compite con la red arbitraria. Usar figuras abstractas y sílabas sin sentido (TAREAS.md ya pide "sin emojis").
7. **Código duplicado y transiciones confusas.** Hay seis copias casi idénticas de `cargarEnsayo`/`verificar`. `pasarAFase3()` carga los ensayos de la fase 4 mientras la fase 3 sigue en pantalla, y `irAFase4()` y `pasarAFase4()` hacen lo mismo. Usa `onclick`, que la CSP de la web no permite.
8. **Textos con errores.** "Transitivididades"; el mensaje final de la fase 2 dice "esto es SIMETRÍA" después de ensayos que en su mayoría no lo son.
:::

:::nota-desarrollo Especificaciones (ya aplicadas en el prototipo)
- **Lógica en `public/js/itaca-lab01-prototipo.js`**, configurada por datos: cada paso declara qué grupos se ven, qué combinaciones se enseñaron, sus notas para Leo y qué hace. Es la base del "motor común de experimentos" de la Fase 2 de TAREAS.md.
- **Modo presentación:** escena 16:9 que escala con la pantalla completa; teclado y control remoto; índice de pasos; notas para el presentador; revelación paso a paso. Al volver atrás se olvidan las respuestas de ese paso y los siguientes; al saltar hacia adelante, las rondas no respondidas cuentan como acertadas.
- **Orden aleatorio** de los ensayos dentro de cada ronda, sin repetir la misma muestra dos veces seguidas. **Posición de la respuesta correcta** repartida entre las tres posiciones.
- **Práctica:** retroalimentación tras cada respuesta, sin reintento; si hay un error se marca la correcta. Para avanzar hay que acertar una ronda completa; si no, se repite.
- **Rondas nuevas (al revés, equivalencia, final):** sin retroalimentación ni reintento durante la ronda. Al terminar, lista de respuestas con ✓ o ✗, cifras que cuentan hacia arriba y red.
- **Registro por ensayo:** paso, tipo (enseñada, simetría, transitividad, equivalencia), muestra, elección, acierto y tiempo de respuesta en milisegundos. Las listas de respuestas y los colores de la red salen de estos datos; las cifras (6, 12, 9, 27) son las de la estructura del experimento.
- **Red:** 12 nodos (3 clases × 4 grupos); se muestra al final de cada práctica y de cada ronda nueva, nunca durante las rondas, para que no dé pistas.
- **Accesibilidad:** las opciones son botones accesibles con teclado (teclas 1, 2 y 3); las figuras tienen un nombre accesible que no revela su clase. Las animaciones se apagan con `prefers-reduced-motion`.
- **Sin** `onclick`, scripts en línea ni estilos en línea (CSP).
- **Docente: no se guarda nada** en el navegador (las respuestas son de la clase). **Alumno: se guarda el paso y las respuestas** solo en su navegador (localStorage), para poder pausar y retomar.
- **Pendiente:** la reflexividad (A → A) no se prueba, para mantener el experimento simple; se explica en la página 2. La fase "cuando no emerge" queda para más adelante, porque con tres opciones se podría acertar por descarte. La versión del alumno todavía no guarda sus resultados ni muestra un resumen personal (aciertos por tipo, tiempos): queda para después del diseño.
:::

---

## 2 · Qué acaba de pasar (en clase)

:::resultado Si la clase acertó la mayoría de las relaciones nuevas
Respondieron bien a relaciones que nadie les enseñó. Les mostramos que la onda es igual a ZOF, y que ZOF es igual al rombo. Nunca dijimos nada del rombo y la onda juntos. Y sin embargo, cuando apareció el rombo, eligieron la onda. Eso que acaban de hacer tiene nombre: **equivalencia de estímulos**.
:::

:::resultado Si la clase falló varias
Que fallaran algunas no significa que "no tengan la capacidad". Las relaciones derivadas dependen de que las entrenadas estén bien establecidas: si un par entrenado era inestable, todo lo que se derivaba de él también lo fue. En los estudios de equivalencia esto pasa, y lo primero que se revisa es la historia de entrenamiento. Piensen en la práctica: ¿necesitaron muchas rondas en algún grupo?
:::

### Lo que hiciste: igualación a la muestra

:::definicion Igualación a la muestra (*matching-to-sample*)
Procedimiento en el que se presenta un estímulo **muestra** y varios estímulos de **comparación**. Se refuerza elegir una comparación determinada según cuál sea la muestra.
:::

:::definicion Discriminación condicional
Responder a un estímulo dependiendo de otro. Elegir VEK no era correcto en sí mismo: era correcto **solo si** la muestra era A1. Cada par que entrenaste es una discriminación condicional del tipo "si A1, entonces VEK".
:::

En los pasos de "mostrar" y "practicar" aprendiste nueve discriminaciones condicionales: primero las viste y después las practicaste con retroalimentación hasta acertarlas todas. Ese es el único aprendizaje directo que hubo en todo el experimento.

### Lo que apareció sin entrenamiento

En las rondas al revés, en la ronda de la equivalencia y en la ronda final respondiste a relaciones que nunca se mostraron ni se practicaron, y sin saber si acertabas hasta el final de la ronda. A esas las llamamos **relaciones derivadas** (o emergentes). Murray Sidman describió cuatro tipos, tomando prestadas las propiedades de las relaciones de equivalencia en matemáticas:

:::definicion Reflexividad
Cada estímulo se relaciona consigo mismo: si la muestra es A1, eliges A1. Es la propiedad más básica; en este experimento no se probó para mantenerlo simple.
:::

:::definicion Simetría
Si aprendiste "si A, entonces B", respondes también "si B, entonces A". En el experimento: las rondas al revés (B → A, C → B) y D → C en la ronda final.
:::

:::definicion Transitividad
Si aprendiste "si A, entonces B" y "si B, entonces C", respondes "si A, entonces C". En el experimento: A → C en la ronda de la equivalencia, y B → D y A → D en la ronda final.
:::

:::definicion Equivalencia (prueba combinada)
La transitividad en dirección inversa: "si C, entonces A". Para responderla hacen falta a la vez la simetría y la transitividad. Por eso se considera la prueba más exigente. En el experimento: C → A en la ronda de la equivalencia, y D → B y D → A en la ronda final.
:::

:::red Tu red, explicada
La red de la clase 1 al final del experimento:

- Flechas que te enseñamos (azules): espiral → VEK, VEK → asterisco, asterisco → PIM.
- Flechas que nunca te enseñamos (naranjas, si se acertaron): VEK → espiral, asterisco → VEK, PIM → asterisco (simetría) · espiral → asterisco, VEK → PIM, espiral → PIM (transitividad) · asterisco → espiral, PIM → VEK, PIM → espiral (equivalencia).
- Cada nodo, además, consigo mismo (reflexividad), aunque eso no se probó.

Cuando se cumplen las cuatro propiedades, los cuatro estímulos forman una **clase de equivalencia**: cualquiera puede ocupar el lugar de cualquier otro en el procedimiento.
:::

### Por qué esto es sorprendente

:::teoria
Desde un análisis de conducta clásico, esperaríamos que una persona responda bien solo a lo que fue reforzado. Si nunca se reforzó elegir A1 ante C1, no hay una historia directa que explique esa respuesta. Pero los seres humanos con lenguaje la dan de forma consistente.

Lo segundo sorprendente es la proporción. Te enseñamos 9 combinaciones y aparecieron 27 que nadie enseñó (más 12 de reflexividad, que no probamos). Si agregáramos un quinto miembro a cada clase, con 3 entrenamientos más aparecerían 21 derivadas nuevas. La red no crece sumando: **crece multiplicando**.
:::

:::cifra
**Con *n* miembros por clase entrenados en serie: *n* − 1 relaciones entrenadas → (*n* − 1)² derivadas.**
:::

:::ejemplo En la vida cotidiana
Un niño aprende que el perro de la casa se llama "Toby" (objeto → palabra). Luego aprende que "Toby" se escribe *T-O-B-Y* (palabra hablada → palabra escrita). Sin más enseñanza, cuando ve escrito *TOBY* busca al perro con la mirada. Nadie le enseñó a relacionar la palabra escrita con el perro: lo derivó.
:::

### Y si la red no se forma

:::teoria
Si en el experimento hubiéramos omitido una combinación (por ejemplo, ZOF = rombo), no habría nada que derivar entre la onda y el rombo: la respuesta sería al azar. Esto es importante: la equivalencia no es un "poder mental" que funciona en el vacío. Depende de una historia concreta de entrenamiento y de que las discriminaciones condicionales estén bien establecidas. Si alguien no deriva una relación, lo primero que se analiza es esa historia, no un supuesto déficit interno.
:::

:::reflexion
Antes de la primera ronda al revés, Leo preguntó qué creían que pasaría. ¿Qué pensaste tú? ¿Coincidió con lo que pasó? Si pensaste "responderemos al azar", ¿qué te hizo pensarlo? ¿Qué tendría que pasar en una persona para que realmente respondiera al azar?
:::

:::idea-clave
Nadie te enseñó que el asterisco es igual a la espiral. Lo derivaste. La mayor parte de lo que sabemos a través del lenguaje funciona así: no lo aprendimos directamente, lo derivamos de unas pocas relaciones aprendidas.
:::

:::puente
En el **laboratorio 04 · Transformación de funciones** verás qué pasa cuando uno de los estímulos de la red adquiere una función, como provocar miedo o ser agradable: esa función se extiende a los demás miembros de la clase.
:::

---

## 3 · Teoría y video (después de clase)

### De Sidman a la RFT

:::linea-tiempo
- **1971 · Sidman, la lectura con comprensión.** Murray Sidman trabaja con un joven con discapacidad intelectual severa que ya sabía emparejar palabras habladas con dibujos y nombrar los dibujos. Le enseña a emparejar palabras habladas con palabras escritas. Sin más entrenamiento, el joven empieza a emparejar palabras escritas con dibujos: lee con comprensión palabras que nunca practicó de esa forma. [verificar detalles del participante y número de palabras en Sidman, 1971]
- **1982 · Sidman y Tailby, la definición formal.** Proponen que una clase de equivalencia existe solo si se demuestran reflexividad, simetría y transitividad, y ordenan las pruebas necesarias para comprobarlo. Desde entonces es el paradigma estándar de investigación.
- **1986 · Devany, Hayes y Nelson, el vínculo con el lenguaje.** Niños con desarrollo típico y niños con retraso del desarrollo que tenían lenguaje formaron clases de equivalencia; niños con retraso del desarrollo sin lenguaje funcional no lo hicieron. La equivalencia parecía ir de la mano del lenguaje.
- **1990 en adelante · Tres explicaciones.** Sidman propone que la equivalencia es un resultado básico de la contingencia de reforzamiento. Horne y Lowe (1996) la explican por la conducta de nombrar. Hayes y colaboradores proponen la Teoría del Marco Relacional (RFT).
- **2001 · Hayes, Barnes-Holmes y Roche publican *Relational Frame Theory*.** La equivalencia pasa a ser un caso particular de una familia más amplia de respuestas relacionales aprendidas.
:::

:::comparacion Tres maneras de explicar la equivalencia
| | Sidman | Teoría del nombrar (Horne y Lowe) | RFT (Hayes y colaboradores) |
|---|---|---|---|
| **¿Qué es la equivalencia?** | Un resultado básico de la contingencia de reforzamiento; no se reduce a otros procesos | Un producto de nombrar: los estímulos se agrupan porque se les da el mismo nombre | Una conducta operante generalizada: responder relacionalmente, aprendida con múltiples ejemplos |
| **¿De dónde sale?** | Viene dada con la contingencia de reforzamiento | De aprender a escuchar y a hablar a la vez (el "nombre") | De una historia de entrenamiento con múltiples ejemplares en la comunidad verbal |
| **¿Qué otras relaciones explica?** | Principalmente la equivalencia | Principalmente la equivalencia | Muchas: coordinación, oposición, distinción, comparación, jerarquía, relaciones deícticas… |
:::

:::teoria La reinterpretación de la RFT
La RFT conserva el fenómeno que describió Sidman, pero le cambia el nombre a sus piezas y amplía su alcance:

- La **simetría** pasa a ser un caso de **implicación mutua** (*mutual entailment*): si A se relaciona con B de cierta forma, B se relaciona con A de una forma que se deriva de la primera. En la equivalencia la relación es la misma en las dos direcciones, pero no siempre es así: si A es *mayor que* B, B es *menor que* A.
- La **transitividad** y la **equivalencia** pasan a ser casos de **implicación combinatoria** (*combinatorial entailment*): dos relaciones se combinan para producir una tercera.
- Lo que Sidman llamó equivalencia es, para la RFT, un **marco de coordinación**: responder a estímulos como "lo mismo que" o "igual a".
- La RFT agrega un tercer elemento: la **transformación de funciones**. Las funciones de un estímulo (por ejemplo, provocar miedo) cambian las de los otros estímulos relacionados, según el tipo de relación.

La consecuencia más importante es que, para la RFT, responder relacionalmente es una **conducta aprendida**. Se aprende desde la infancia, en miles de interacciones en las que la comunidad verbal refuerza responder en las dos direcciones ("¿dónde está la pelota?" / "¿cómo se llama esto?"). Por eso se puede evaluar, entrenar y modificar.
:::

### Por qué la equivalencia importa para el lenguaje

:::teoria
La equivalencia de estímulos ofreció por primera vez un modelo experimental, medible y sin mentalismo, de algo que parecía exclusivamente "cognitivo": el **significado**. Que la palabra "perro" signifique algo es, desde este punto de vista, que la palabra participa en una clase de equivalencia con perros reales, con imágenes de perros, con la palabra escrita y con los sonidos que hacen los perros.

Esto explica tres rasgos del lenguaje humano:

1. **Es generativo.** Con pocas relaciones aprendidas se obtienen muchas. Un niño no necesita que le enseñen todas las combinaciones posibles entre palabras, objetos e imágenes.
2. **Es bidireccional.** Si aprendes a decir "manzana" ante una manzana, también buscas una manzana cuando oyes "manzana". En otras especies esta bidireccionalidad no aparece de forma consistente en el laboratorio. [verificar: hay estudios con leones marinos y otras especies con resultados discutidos]
3. **Lleva funciones de un estímulo a otro.** Si un miembro de la clase adquiere una función, los demás pueden adquirirla también. Por eso una palabra puede asustar, consolar o avergonzar sin que la persona haya tenido contacto directo con aquello a lo que la palabra se refiere.

Este último punto es el que hace que la equivalencia importe en la clínica: explica cómo el sufrimiento humano puede extenderse a lugares, palabras y recuerdos que nunca estuvieron asociados directamente con un evento doloroso.
:::

:::idea-clave
Para el análisis de conducta, la equivalencia fue la puerta de entrada al lenguaje: un fenómeno que se podía producir en el laboratorio, medir y explicar sin recurrir a entidades mentales.
:::

### Video

:::video Equivalencia de estímulos: cómo aprendemos más de lo que nos enseñan
**Duración:** 4 minutos aprox.
**Resumen:** qué es la equivalencia, por qué sorprendió a los analistas de conducta, cómo la reinterpreta la RFT y por qué importa en consulta.
:::

:::guion Guion para que Leo grabe (no se publica)
**Duración total:** 3:45 a 4:15. Tono: cercano y preciso. Leo a cámara, con apoyos visuales de la red del experimento.

**0:00 – 0:25 · Gancho**
"En el experimento que acabas de hacer te enseñamos nueve combinaciones. Nueve. Y al final tu red tenía veintisiete relaciones que nadie te enseñó. ¿De dónde salieron? Esa pregunta, hecha en un laboratorio a principios de los setenta, terminó cambiando la forma en que el análisis de conducta entiende el lenguaje."
*Visual: la red del experimento, primero con 9 líneas sólidas y luego con todas las derivadas encendidas.*

**0:25 – 1:15 · Lo que vio Sidman**
"Murray Sidman trabajaba con un joven que no sabía leer. Le enseñó una sola cosa: a emparejar palabras habladas con palabras escritas. Ya sabía emparejar palabras habladas con dibujos. Y de pronto, sin que nadie se lo enseñara, empezó a emparejar palabras escritas con dibujos. Estaba leyendo con comprensión. Ninguna teoría del aprendizaje de la época predecía eso: si algo no se reforzó, no debería aparecer."
*Visual: triángulo palabra hablada – dibujo – palabra escrita, con dos lados entrenados y uno que aparece.*

**1:15 – 2:00 · Las cuatro propiedades**
"Sidman y Tailby le pusieron nombre a lo que aparecía. Reflexividad: cada cosa va consigo misma. Simetría: si aprendo de A a B, respondo de B a A. Transitividad: si A va con B y B con C, A va con C. Y equivalencia, la más exigente: de C vuelvo a A. Cuando se cumplen las cuatro, los estímulos forman una clase: cualquiera puede ocupar el lugar de los otros."
*Visual: las cuatro relaciones animadas sobre la red A–B–C.*

**2:00 – 2:40 · Crece multiplicando**
"Fíjate en los números. Con tres miembros por clase, entrenas dos relaciones y aparecen cuatro. Con cuatro, entrenas tres y aparecen nueve. Con diez, entrenas nueve y aparecen ochenta y uno. Lo aprendido crece de uno en uno; lo derivado, al cuadrado. Así es como un niño aprende un idioma sin que nadie le enseñe cada combinación."
*Visual: la tabla de crecimiento o una curva.*

**2:40 – 3:20 · De la equivalencia a la RFT**
"La Teoría del Marco Relacional toma este hallazgo y dice dos cosas. Primero: la equivalencia es solo un tipo de relación, la de coordinación, 'esto es lo mismo que esto'. También derivamos relaciones de oposición, de comparación, de jerarquía. Segundo: derivar relaciones no es un don, es una conducta aprendida en miles de interacciones con quienes nos enseñaron a hablar. Y lo que se aprende se puede analizar e influir."

**3:20 – 4:00 · Por qué importa en consulta**
"Ahora piensa en un consultante que tuvo una crisis de pánico en el metro. Meses después tiene miedo de subir a un ascensor, de entrar en un cine, incluso de la palabra 'encierro'. Nunca tuvo una crisis en un ascensor. Pero el ascensor, el metro y 'encierro' quedaron en la misma red. Eso que viste en tu pantalla, con figuras y sílabas sin sentido, es lo que pasa en la vida de las personas con palabras que sí importan."
*Visual: red clínica (metro – encierro – ascensor – cine) con el miedo extendiéndose.*

**4:00 – 4:15 · Cierre**
"En la próxima página tienes preguntas para repasar y, después, algunos casos clínicos para pensar. Nos vemos en el laboratorio dos."
:::

### Glosario

:::glosario
- **Igualación a la muestra:** procedimiento en el que se elige, entre varios estímulos de comparación, el que corresponde a un estímulo muestra.
- **Estímulo muestra:** el estímulo que se presenta primero y que indica qué comparación es correcta.
- **Estímulos de comparación:** las opciones entre las que se elige.
- **Discriminación condicional:** responder a un estímulo dependiendo de la presencia de otro ("si A1, elegir VEK").
- **Relación entrenada (línea de base):** relación aprendida directamente, con retroalimentación.
- **Relación derivada (emergente):** relación a la que se responde de forma consistente sin haber sido entrenada.
- **Reflexividad:** relación de un estímulo consigo mismo (A–A).
- **Simetría:** inversión de una relación entrenada (si A–B, entonces B–A).
- **Transitividad:** combinación de dos relaciones entrenadas (si A–B y B–C, entonces A–C).
- **Equivalencia (prueba combinada):** la transitividad invertida (C–A); exige simetría y transitividad a la vez.
- **Clase de equivalencia:** conjunto de estímulos que cumplen las tres propiedades entre sí; cualquiera puede sustituir a los demás.
- **Nodo:** estímulo que conecta a otros dos en una red entrenada (en A–B–C, B es el nodo).
- **Distancia nodal:** número de nodos entre dos estímulos. Las relaciones con más distancia nodal suelen ser más lentas y menos fuertes. [verificar: Fields et al., 1984 y trabajos posteriores]
- **Criterio de dominio:** nivel de acierto que se exige para pasar a la siguiente fase.
- **Prueba sin retroalimentación:** ensayos en los que no se informa si la respuesta fue correcta, para no entrenar lo que se quiere evaluar.
- **Implicación mutua (*mutual entailment*):** término de la RFT para la derivación en dirección inversa; incluye la simetría.
- **Implicación combinatoria (*combinatorial entailment*):** término de la RFT para la derivación que combina dos o más relaciones; incluye la transitividad y la equivalencia.
- **Marco de coordinación:** en la RFT, el patrón relacional "es igual a" o "es lo mismo que". La equivalencia es un caso de este marco.
- **Transformación de funciones:** cambio en las funciones de un estímulo debido a su relación con otro estímulo que tiene esas funciones.
- **Entrenamiento con múltiples ejemplares:** historia de aprendizaje con muchos casos distintos de una misma relación, que según la RFT da origen a la respuesta relacional generalizada.
:::

---

## 4 · Práctica (después de clase)

### Preguntas de repaso

:::pregunta 1
Se entrena A1–B1 y B1–C1. En la prueba, ante la muestra B1, la persona elige A1. ¿Qué relación se está evaluando?

- a) Reflexividad
- b) Simetría
- c) Transitividad
- d) Equivalencia

**Respuesta: b) Simetría.**
Se entrenó "si A1, entonces B1" y se evalúa la dirección inversa: "si B1, entonces A1". Es la inversión de una sola relación entrenada. Si la prueba combinara dos relaciones (A1–C1 o C1–A1), sería transitividad o equivalencia.
:::

:::pregunta 2
¿Por qué en las rondas al revés y en la ronda de la equivalencia no se dice si la respuesta es correcta hasta terminar la ronda?

- a) Para que el experimento sea más corto.
- b) Porque la retroalimentación pondría nervioso al alumno.
- c) Porque si se refuerza la respuesta, la relación pasa a estar entrenada y ya no se puede afirmar que sea derivada.
- d) Porque en las pruebas no hay respuestas correctas.

**Respuesta: c).**
Lo que define a una relación derivada es que aparece **sin** reforzamiento directo. Si se diera retroalimentación en la prueba, la persona podría aprender la relación por ensayo y error y no sabríamos si la derivó. Por eso en los estudios de equivalencia las pruebas se hacen sin consecuencias, y en el experimento los resultados se muestran recién al final de cada ronda. La opción d) es falsa: sí hay respuestas consistentes con la red, aunque no se refuercen.
:::

:::pregunta 3
Se entrena A–B, B–C y C–D en una clase. ¿Cuántas relaciones derivadas hay, sin contar la reflexividad?

- a) 3
- b) 6
- c) 9
- d) 12

**Respuesta: c) 9.**
Con 4 miembros hay 4 × 3 = 12 relaciones posibles entre estímulos distintos. Se entrenaron 3, así que quedan 12 − 3 = 9 derivadas. Coincide con la fórmula (*n* − 1)² = 3² = 9. Son: B–A, C–B, D–C (simetría); A–C, B–D, A–D (transitividad); C–A, D–B, D–A (equivalencia).
:::

:::pregunta 4
¿Por qué se usan figuras abstractas y sílabas sin sentido, y no palabras o imágenes conocidas?

**Respuesta comentada:**
Porque los estímulos conocidos ya tienen relaciones entre sí. Si se usaran "uno", "dos" y "tres", o un círculo rojo y un cuadrado rojo, la persona podría elegir por orden, por significado o por parecido físico, y no por la red entrenada. Con estímulos arbitrarios, la única forma de responder de manera consistente en la prueba es derivar las relaciones a partir del entrenamiento. El experimento original de este laboratorio tenía justamente ese problema: en una fase se acertaba por el color.
:::

:::pregunta 5
Una persona acierta todas las pruebas de simetría, pero responde al azar en las de transitividad. ¿Qué conclusión es la más adecuada desde el análisis de conducta?

- a) La persona no tiene capacidad de razonamiento abstracto.
- b) No se formó una clase de equivalencia; hay que revisar la historia de entrenamiento y la fuerza de las relaciones entrenadas.
- c) Se formó una clase de equivalencia incompleta, que es igual de válida.
- d) La prueba de transitividad estaba mal hecha.

**Respuesta: b).**
Para hablar de clase de equivalencia deben cumplirse todas las propiedades. Si falla la transitividad, la clase no se demostró. La explicación no se busca en una capacidad interna (opción a), sino en variables que se pueden observar y cambiar: cuánto entrenamiento hubo, si las discriminaciones condicionales eran estables, en qué orden se entrenaron, cuántos nodos separan los estímulos. La opción d) podría ser cierta, pero no es la primera hipótesis.
:::

:::pregunta 6
¿Cuál es la diferencia principal entre la explicación de Sidman y la de la RFT?

**Respuesta comentada:**
Para Sidman, la equivalencia es un resultado básico de las contingencias de reforzamiento: no se aprende como tal, sino que viene dada con ellas. Para la RFT, la equivalencia es un caso de **respuesta relacional aprendida**: una conducta operante generalizada que se adquiere con una larga historia de entrenamiento con múltiples ejemplares en la comunidad verbal. Esto tiene una consecuencia práctica: si es una conducta aprendida, se puede evaluar, entrenar y modificar. Además, la RFT amplía el análisis a muchas otras relaciones (oposición, comparación, jerarquía…), no solo a la de "igual a".
:::

:::pregunta 7
En el experimento, las cifras pasaron de "6 enseñadas, 12 sin enseñar" a "9 enseñadas, 27 sin enseñar" al agregar solo el grupo D. ¿Qué idea sobre el lenguaje ilustra este salto?

**Respuesta comentada:**
Que el lenguaje es **generativo**: un aprendizaje pequeño produce una cantidad desproporcionada de relaciones nuevas, porque cada relación nueva se combina con todas las que ya existían. Por eso los niños aprenden a una velocidad que no se explicaría si cada relación se tuviera que enseñar de forma directa. La misma propiedad tiene un costo clínico: una sola experiencia dolorosa puede conectarse con una red amplia ya existente.
:::

:::pregunta 8
Verdadero o falso: "Si se deja de reforzar una relación entrenada, las relaciones derivadas desaparecen de inmediato".

**Respuesta: falso, o por lo menos no es tan simple.**
Las redes relacionales no se "borran" fácilmente al cambiar una relación. Hay estudios que muestran que las clases de equivalencia pueden mantenerse incluso cuando se modifica parte del entrenamiento [verificar: literatura sobre reorganización de clases de equivalencia]. En la RFT esto se resume en una idea con mucha importancia clínica: es más fácil **agregar** relaciones a una red que eliminarlas.
:::

### Ejercicios aplicados

:::ejercicio 1 · Dibuja la red
Se entrena a una persona en tres relaciones de una sola clase, con estímulos arbitrarios:

- X–Y (muestra X, elegir Y)
- Z–Y (muestra Z, elegir Y)
- Z–W (muestra Z, elegir W)

Ojo: no es una serie lineal. Y y Z actúan como nodos de formas distintas.

1. Dibuja la red con líneas sólidas para las relaciones entrenadas.
2. Escribe todas las relaciones derivadas entre estímulos distintos y clasifícalas como simetría, transitividad o equivalencia.
3. ¿Cuál de las relaciones derivadas tiene más distancia nodal? ¿Qué esperarías encontrar en su tiempo de respuesta?

**Solución:**
1. X → Y ← Z → W.
2. Hay 4 × 3 = 12 relaciones posibles y 3 entrenadas: quedan **9 derivadas**.
   - **Simetría** (inversión de una entrenada): Y–X, Y–Z, W–Z.
   - **Combinando dos o más relaciones:** X–Z, Z–X, Y–W, W–Y, X–W, W–X.
   En una red que no es lineal, la distinción entre transitividad y equivalencia depende de cuántas inversiones exige la derivación. Por ejemplo, X–Z exige combinar X–Y con la inversa de Z–Y. Lo importante del ejercicio es ver que todas se derivan de solo tres relaciones entrenadas.
3. X–W y W–X: hay dos nodos entre ellos (Y y Z). Es esperable que sean las relaciones con respuestas más lentas y, si la red es débil, con más errores. [verificar: efecto de distancia nodal]
:::

:::ejercicio 2 · Escucha la red en consulta
Lee este fragmento de una primera sesión.

> "Desde que me despidieron no puedo ni pasar por esa avenida. Ahí está la oficina. Pero también me pasa con otras cosas: cuando mi hermano habla de 'reestructuración' en su empresa, me da un nudo en el estómago. Y el otro día vi un correo con el asunto 'Reunión urgente' y tuve que salir a tomar aire. Ni siquiera era para mí. Es absurdo, a mí nunca me despidieron por correo."

1. ¿Cuál fue la experiencia directa? ¿Qué estímulos estaban presentes en ella?
2. ¿Qué estímulos provocan malestar sin haber estado presentes en el despido?
3. Propón una red posible de relaciones (puede ser de coordinación y también de otros tipos) que explique por qué esos estímulos provocan malestar.
4. ¿Qué diría la frase "es absurdo" desde este análisis?

**Solución comentada:**
1. La experiencia directa es el despido, en la oficina. Estímulos presentes: la oficina y probablemente la avenida, las personas, la conversación del despido.
2. La palabra "reestructuración" y el correo "Reunión urgente". La persona aclara que nunca la despidieron por correo.
3. Una red posible: *despido* se coordina con *reestructuración* (palabra que suele acompañar a los despidos en el habla cotidiana) y con *reunión urgente* (forma habitual en que se anuncian malas noticias en el trabajo). Ninguna de estas relaciones tuvo que vivirse directamente: se aprendieron a través del lenguaje. El malestar del despido se extiende por esa red. Esto es transformación de funciones a través de una clase, el tema del laboratorio 04.
4. Que la persona busca una relación directa ("nunca me despidieron por correo") y, al no encontrarla, concluye que su reacción no tiene sentido. Desde este análisis tiene sentido: es lo esperable en un ser humano con lenguaje. Validar esto puede ser parte de la intervención.
:::

---

## 5 · En sesión clínica y lecturas (después de clase)

:::teoria
En el laboratorio usamos figuras y sílabas sin sentido, justamente para que no tuvieran historia. Las palabras de los consultantes sí la tienen. Lo que viste en la pantalla (relaciones que aparecen sin entrenamiento y que crecen multiplicándose) es una de las razones por las que el sufrimiento humano llega a lugares que la persona nunca relacionó directamente con lo que le pasó.

Estas viñetas son ilustrativas: no corresponden a personas reales.
:::

:::vineta-clinica 1 · El miedo que llegó al ascensor
**Situación.** Marta, de 34 años, tuvo una crisis de pánico en un vagón de metro detenido entre dos estaciones. Desde entonces evita el metro. Consulta porque ahora también evita los ascensores, las salas de cine sin ventanas y los vuelos. "Nunca me pasó nada en un ascensor", dice, "pero solo pensar en la puerta cerrándose me acelera el corazón".

**Lo que se ve desde la equivalencia.** La experiencia directa fue una sola: el metro. Pero "metro detenido" participa, desde mucho antes, en una red de coordinación con "encierro", "no poder salir" y "atrapada". El ascensor, el cine y el avión también forman parte de esa red. Las funciones aversivas del episodio se extendieron a estímulos con los que Marta nunca tuvo una crisis. Este es el fenómeno que mostraron Dougher y colaboradores (1994) en el laboratorio: una función aprendida con un miembro de una clase de equivalencia aparece en los otros miembros sin entrenamiento directo.

**Implicaciones para la intervención.**
- Hacer el análisis funcional también de los estímulos relacionados verbalmente, no solo de los que estuvieron presentes en la crisis.
- La exposición tiene que tener en cuenta la red: exponerse solo al metro puede dejar intactas otras partes de ella.
- Validar: la reacción de Marta no es "irracional"; es lo esperable en un organismo verbal.
:::

:::vineta-clinica 2 · "Suspenso" es igual a "yo"
**Situación.** Andrés, estudiante de posgrado de 27 años, consulta por ansiedad intensa ante cualquier evaluación. Cuenta que en su casa un mal resultado escolar se recibía con frases como "otra vez lo mismo, no das para más". Hoy, un correo de su directora de tesis con el asunto "Comentarios al capítulo 2" le provoca vergüenza y le impide abrirlo durante días.

**Lo que se ve desde la equivalencia.** En la historia de Andrés, "nota baja", "no das para más" y "yo" quedaron coordinados. Con el tiempo se sumaron miembros que nunca fueron parte de esa historia: "comentarios", "correcciones", "revisión", la cara de su directora cuando lee. Un correo neutro participa de la misma clase y adquiere la función de "prueba de que no doy para más".

**Implicaciones para la intervención.**
- Discutir el contenido ("en realidad sí das para más") suele **agregar** relaciones a la red, no quitarlas: "no das para más" sigue presente, ahora como algo que hay que refutar.
- Desde ACT, se trabaja sobre el contexto que hace que esas relaciones controlen la conducta (por ejemplo, con defusión), y sobre la construcción de relaciones nuevas con lo que a Andrés le importa de su tesis.
- Este caso anticipa los laboratorios 08 (valores) y 09 (la fábrica del yo).
:::

:::vineta-clinica 3 · Usar la red a favor
**Situación.** Lucía, de 41 años, acaba de empezar a tratarse por un dolor crónico. En la tercera sesión, el terapeuta nota que Lucía usa la palabra "rendirse" para hablar de cualquier pausa ("si me siento, me rindo"). Pero cuando habla de su hija, usa otra palabra para lo mismo: "acompañarla" ("me siento con ella a hacer los deberes").

**Lo que se ve desde la equivalencia.** "Sentarse" participa en dos redes distintas: en una se coordina con "rendirse" y "debilidad"; en otra, con "acompañar" y "estar presente". El mismo acto tiene funciones opuestas según la red que esté activa en ese contexto.

**Implicaciones para la intervención.**
- El terapeuta no intenta eliminar la relación "sentarse = rendirse". En cambio, ayuda a que Lucía note que "sentarse" ya forma parte de otra red que le importa, y la amplía con preguntas y ejercicios: "¿qué más es sentarte, cuando lo haces por tu hija?".
- Es un ejemplo de cómo la misma propiedad generativa que extiende el sufrimiento también permite que se extiendan funciones apetitivas.
:::

:::advertencia Límites del modelo
- La equivalencia es un **modelo de laboratorio**. En consulta se usa para analizar funcionalmente, no para diagnosticar. No hay una "prueba de equivalencia" que deba aplicarse a los consultantes.
- Las redes de la vida real casi nunca son solo de coordinación: incluyen oposición, comparación, causalidad, jerarquía y relaciones deícticas. Eso lo verás en los próximos laboratorios.
- Las viñetas simplifican mucho. En la práctica, la red se va reconstruyendo a partir de lo que el consultante dice y hace, y se contrasta con su historia; no se adivina.
:::

:::reflexion
Piensa en una palabra que te provoque una reacción emocional fuerte (agrado, miedo, vergüenza) sin que hayas vivido directamente aquello a lo que se refiere. ¿Con qué otras palabras o imágenes crees que se coordinó en tu historia?
:::

:::puente
- **Lab 02 · La clave relacional "es":** cómo el contexto le indica a una persona qué relación derivar.
- **Lab 04 · Transformación de funciones:** lo que en este laboratorio fue un adelanto, ahí se estudia a fondo.
:::

### Lecturas y referencias

:::referencias
**Para empezar**

- Törneke, N. (2010). *Learning RFT: An introduction to relational frame theory and its clinical application*. New Harbinger. [verificar: existe traducción al español; comprobar editorial y año]
- Gómez-Martín, S., López-Ríos, F., & Mesa-Manjón, H. (2007). Teoría de los marcos relacionales: Algunas implicaciones para la psicopatología y la psicoterapia. *International Journal of Clinical and Health Psychology, 7*(2), 491–507. [verificar páginas]
- Wilson, K. G., & Luciano, M. C. (2002). *Terapia de aceptación y compromiso (ACT): Un tratamiento conductual orientado a los valores*. Pirámide.

**Los estudios clásicos**

- Sidman, M. (1971). Reading and auditory-visual equivalences. *Journal of Speech and Hearing Research, 14*(1), 5–13.
- Sidman, M., & Tailby, W. (1982). Conditional discrimination vs. matching to sample: An expansion of the testing paradigm. *Journal of the Experimental Analysis of Behavior, 37*(1), 5–22.
- Devany, J. M., Hayes, S. C., & Nelson, R. O. (1986). Equivalence class formation in language-able and language-disabled children. *Journal of the Experimental Analysis of Behavior, 46*(3), 243–257.
- Fields, L., Verhave, T., & Fath, S. (1984). Stimulus equivalence and transitive associations: A methodological analysis. *Journal of the Experimental Analysis of Behavior, 42*(1), 143–157. [verificar páginas]

**Para profundizar**

- Sidman, M. (1994). *Equivalence relations and behavior: A research story*. Authors Cooperative.
- Sidman, M. (2000). Equivalence relations and the reinforcement contingency. *Journal of the Experimental Analysis of Behavior, 74*(1), 127–146.
- Horne, P. J., & Lowe, C. F. (1996). On the origins of naming and other symbolic behavior. *Journal of the Experimental Analysis of Behavior, 65*(1), 185–241.
- Hayes, S. C., Barnes-Holmes, D., & Roche, B. (Eds.). (2001). *Relational frame theory: A post-Skinnerian account of human language and cognition*. Kluwer Academic/Plenum.

**Equivalencia y clínica**

- Dougher, M. J., Augustson, E., Markham, M. R., Greenway, D. E., & Wulfert, E. (1994). The transfer of respondent eliciting and extinction functions through stimulus equivalence classes. *Journal of the Experimental Analysis of Behavior, 62*(3), 331–351.
- Augustson, E. M., & Dougher, M. J. (1997). The transfer of avoidance evoking functions through stimulus equivalence classes. *Journal of Behavior Therapy and Experimental Psychiatry, 28*(3), 181–191.
- Dymond, S., & Rehfeldt, R. A. (2000). Understanding complex behavior: The transformation of stimulus functions. *The Behavior Analyst, 23*(2), 239–254.
- Hayes, S. C., Strosahl, K. D., & Wilson, K. G. (2012). *Acceptance and commitment therapy: The process and practice of mindful change* (2nd ed.). Guilford Press.
:::
