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
| `resultado` | Texto que cambia según cómo le fue al alumno en el experimento | Página 2 |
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
Vas a participar en un experimento de aprendizaje. Verás un símbolo arriba y tres opciones abajo. Tu tarea es elegir
la opción que va con el símbolo de arriba. Al principio no sabrás cuál es: aprenderás con la retroalimentación.

No hay trucos ni respuestas "lógicas". Las combinaciones son arbitrarias: las decidimos nosotros.
:::

### Estímulos

El experimento usa **tres clases** de cuatro miembros cada una. Los estímulos son arbitrarios a propósito: figuras
abstractas y sílabas sin significado, para que no tengan relaciones previas entre sí (ni forma, ni color, ni orden, ni
significado).

| Clase | A (figura) | B (sílaba) | C (figura) | D (sílaba) |
|---|---|---|---|---|
| 1 | A1 | VEK | C1 | PIM |
| 2 | A2 | ZOF | C2 | TUK |
| 3 | A3 | DAJ | C3 | NOF |

`A1`, `A2`, `A3`, `C1`, `C2` y `C3` son figuras abstractas que se definen en Claude Design (ver "Lenguaje visual de
los experimentos" en TAREAS.md). No deben parecerse entre sí ni a letras, números o emojis conocidos. Las sílabas
pueden cambiarse, pero no deben ser palabras del español.

En el texto de abajo, "A1–B1" significa: **muestra A1, elegir B1** entre las tres comparaciones B.

### Fases

:::fase Fase 0 · Tu predicción
**Qué se hace:** antes de empezar, el alumno responde una pregunta. La respuesta se guarda y vuelve en la fase 6.
**Ensayos:** ninguno.
:::

:::consigna
**Antes de empezar, una apuesta.**

Vas a aprender a emparejar algunos símbolos. Después te pediremos emparejamientos que **nunca** te enseñamos.

¿Qué crees que pasará en esos emparejamientos nuevos?

- ( ) Responderé al azar: no tengo forma de saberlo.
- ( ) Acertaré algunos.
- ( ) Acertaré casi todos.

**[Empezar]**
:::

:::fase Fase 1 · Entrenamiento A–B
**Qué se hace:** igualación a la muestra con retroalimentación. Muestra: una figura A. Comparaciones: las tres sílabas B.
Se entrenan A1–VEK, A2–ZOF y A3–DAJ.
**Ensayos:** bloques de 6 (cada muestra dos veces, en orden aleatorio). La posición de la respuesta correcta cambia en cada ensayo.
**Criterio para avanzar:** un bloque completo sin errores (6 de 6).
**Red:** al cumplir el criterio, se dibujan tres líneas sólidas A–B.
:::

:::consigna
**Fase 1 · Aprende a emparejar**

Elige la opción que va con el símbolo de arriba. Al principio tendrás que adivinar. Te diremos si acertaste.

*Retroalimentación al acertar:* **Correcto.**
*Retroalimentación al fallar:* **No es esa.** (el ensayo termina y se pasa al siguiente; no se reintenta)
*Al cumplir el criterio:* **Aprendiste las primeras tres combinaciones.**
:::

:::fase Fase 2 · Entrenamiento B–C
**Qué se hace:** igual que la fase 1. Muestra: una sílaba B. Comparaciones: las tres figuras C. Se entrenan VEK–C1, ZOF–C2 y DAJ–C3.
**Ensayos:** primero bloques de 6 solo con B–C hasta el criterio. Después, un bloque mixto de 12 (6 de A–B y 6 de B–C), también con retroalimentación, para comprobar que las dos cosas se mantienen.
**Criterio para avanzar:** 6 de 6 en B–C y luego 12 de 12 en el bloque mixto.
**Red:** se suman tres líneas sólidas B–C. Contador: "Relaciones entrenadas: 6".
:::

:::consigna
**Fase 2 · Tres combinaciones más**

Ahora vienen símbolos nuevos. Mismo juego: elige la opción que va con el de arriba.

*Antes del bloque mixto:* **Ahora se mezclan las combinaciones de las dos fases.**
*Al cumplir el criterio:* **Ya conoces seis combinaciones. Ninguna más.**
:::

:::fase Fase 3 · Prueba (sin retroalimentación)
**Qué se hace:** se presentan relaciones que **nunca** se entrenaron, mezcladas y en orden aleatorio. **No hay retroalimentación**: el alumno elige y pasa al siguiente.
**Ensayos (15):**
- Reflexividad A–A: 3 (muestra A1, comparaciones A1, A2, A3)
- Simetría B–A: 3 · Simetría C–B: 3
- Transitividad A–C: 3
- Equivalencia C–A: 3 (combina simetría y transitividad)

**Red:** durante la prueba no cambia. Al terminar, se encienden una a una las líneas derivadas que el alumno respondió bien (por ejemplo, con trazo discontinuo o en otro color), y quedan apagadas las que falló.
:::

:::consigna
**Fase 3 · La prueba**

Ahora verás emparejamientos que **nunca** te enseñamos. Esta vez **no te diremos si aciertas**. Responde lo que te parezca.

*Entre ensayos:* (sin mensaje; solo un breve espacio en blanco)
*Al terminar:* **Mira tu red.** (se revela la red con las líneas derivadas)
:::

:::cifra
**6 relaciones entrenadas → 12 relaciones derivadas** (más 9 de reflexividad)

Por cada clase de tres miembros entrenaste 2 relaciones y aparecieron 4 que nadie te enseñó: B–A, C–B, A–C y C–A.
:::

:::fase Fase 4 · Expansión C–D
**Qué se hace:** se entrena **un solo eslabón nuevo** por clase: C1–PIM, C2–TUK y C3–NOF, con retroalimentación y el mismo criterio (6 de 6).
**Red:** aparece el conjunto D y tres líneas sólidas C–D. Contador: "Relaciones entrenadas: 9".
:::

:::consigna
**Fase 4 · Un eslabón más**

Te enseñaremos solo tres combinaciones nuevas. Fíjate en lo que pasa con tu red.
:::

:::fase Fase 5 · Prueba de la red ampliada (sin retroalimentación)
**Qué se hace:** prueba sin retroalimentación de las relaciones nuevas que involucran a D.
**Ensayos (15):** Simetría D–C: 3 · Transitividad B–D: 3 · Equivalencia D–B: 3 · Transitividad A–D: 3 · Equivalencia D–A: 3.
**Red:** al terminar se encienden las nuevas líneas derivadas. El contador salta de golpe.
:::

:::consigna
**Fase 5 · ¿Hasta dónde llega?**

Otra vez emparejamientos que nunca te enseñamos, y otra vez sin retroalimentación.

*Al terminar:* **Tres combinaciones nuevas. Mira cuántas relaciones aparecieron.**
:::

:::cifra
**9 relaciones entrenadas → 27 relaciones derivadas** (más 12 de reflexividad)

Con el cuarto miembro entrenaste 3 relaciones nuevas y aparecieron 15 derivadas nuevas.
:::

:::red Cómo crece una clase
Una tabla o gráfico que proyecta el crecimiento para una sola clase entrenada en serie (A–B, B–C, C–D…):

| Miembros por clase | Entrenadas | Derivadas (sin contar reflexividad) |
|---|---|---|
| 3 | 2 | 4 |
| 4 | 3 | 9 |
| 5 | 4 | 16 |
| 10 | 9 | 81 |

Las entrenadas crecen de una en una. Las derivadas crecen al cuadrado: con *n* miembros, (*n* − 1)².
:::

:::fase Fase 6 · Tus resultados
**Qué se muestra:**
- Porcentaje de aciertos en las relaciones entrenadas (último bloque de cada entrenamiento).
- Porcentaje de aciertos en las derivadas, separado por tipo: reflexividad, simetría, transitividad y equivalencia.
- Tiempo medio de respuesta en las relaciones entrenadas y en las derivadas.
- La predicción de la fase 0 al lado de lo que pasó.
- Cuántos bloques necesitó para cada entrenamiento.
:::

:::consigna
**Tus resultados**

Te enseñamos **9** combinaciones. Respondiste a **30** que nunca te enseñamos y acertaste **[N]**.

Antes de empezar apostaste: *"[predicción]"*.

**[Ir a "Qué acaba de pasar"]**
:::

:::fase Fase opcional · Cuando no emerge
**Qué se hace:** una variante corta que Leo puede lanzar en clase. Se repite el procedimiento con una clase nueva (A4, B4, C4), pero **sin entrenar B4–C4**. En la prueba A4–C4, el alumno no tiene base para elegir y responde al azar.
**Para qué:** mostrar que la derivación depende de la historia de entrenamiento, no de una capacidad abstracta.
:::

:::consigna
**¿Y si falta un eslabón?**

Esta vez no te enseñamos una de las combinaciones. Responde igual.

*Al terminar:* **Sin el eslabón que faltaba, no hubo nada que derivar. La red no aparece de la nada: necesita una historia.**
:::

:::fase Fase opcional · Adelanto: la función viaja por la red
**Qué se hace:** se informa que PIM "hace perder puntos". Luego se pide elegir entre A1, A2 y A3 cuál evitarías. La mayoría evita A1, que nunca se asoció con perder puntos.
**Para qué:** un gancho breve hacia el laboratorio 04 (transformación de funciones). No se explica aquí.
:::

:::nota-desarrollo Fallos del experimento original (para la sesión de código)
Revisión de `pantalla-1-equivalencia.html` y `js/pantalla-1-equivalencia.js` en el repo `RFT-Web-Leo`:

1. **Fase 8: estímulos que no existen en la red.** Las muestras `🟥` y `🟩` no pertenecen al conjunto D (que es 🔺 🟧 🟪). El alumno acierta 🟥→🔴 y 🟩→🟢 por **semejanza de color**, no por equivalencia. Justo lo contrario de lo que se quiere demostrar. Según el entrenamiento, deberían ser 🟧→🔴 y 🟪→🟢.
2. **Las pruebas dan retroalimentación y permiten reintentar.** Todas las fases muestran "✅ Correcto / ❌ Incorrecto" y el ensayo no avanza hasta acertar. Así una relación derivada se puede aprender por descarte, y no hay forma de medir el acierto al primer intento. En las pruebas no debe haber retroalimentación ni reintento.
3. **Las fases no prueban lo que dicen sus títulos.**
   - "Fase 2 · Simetría A–B y B–A": la mitad de los ensayos son A→B, la relación ya entrenada (es línea de base, no simetría).
   - "Fase 4 · Simetría B–C y C–B": igual, los tres primeros ensayos son B→C, la relación entrenada.
   - "Fase 5 · Transitividad A–C y C–A": 3 ensayos A→C y uno solo C→A (que en rigor es una prueba de equivalencia).
   - "Fase 7 · Simetría C–D y D–C": solo hay ensayos C→D, que es la relación entrenada. No hay ninguno D→C.
   - "Fase 8 · Derivación D–A y A–D" y "Fase 9 · D–B y B–D": solo hay ensayos en una dirección.
   - Nunca se prueba la reflexividad.
4. **Los resultados finales están fijos en el código.** `mostrarResultadosFinales()` siempre escribe 12 simetrías y 6 transitividades. "Combinaciones aprendidas" muestra el total de clics, errores incluidos.
5. **La predicción del alumno se pierde.** `iniciarEnsayosF5()` solo la escribe en la consola.
6. **Entrenamiento sin aprendizaje.** La fase 1 muestra la lista de pares en pantalla antes de los ensayos. El alumno no aprende por discriminación condicional: copia de la memoria inmediata. Es aceptable como "modo rápido", pero no como procedimiento principal.
7. **Estímulos con relaciones previas.** UNO, DOS y TRES tienen orden; ⭐, ❤️ y 🌙 tienen significado; 🔴 y 🟧 se parecen en color. Todo eso compite con la red arbitraria. Usar figuras abstractas y sílabas sin sentido (TAREAS.md ya pide "sin emojis").
8. **Código duplicado y transiciones confusas.** Hay seis copias casi idénticas de `cargarEnsayo`/`verificar`. `pasarAFase3()` carga los ensayos de la fase 4 mientras la fase 3 sigue en pantalla, y `irAFase4()` y `pasarAFase4()` hacen lo mismo. Usa `onclick`, que la CSP de la web no permite.
9. **Textos con errores.** "Transitivididades"; el mensaje final de la fase 2 dice "esto es SIMETRÍA" después de ensayos que en su mayoría no lo son.
:::

:::nota-desarrollo Especificaciones del rediseño
- **Motor único de ensayos**, configurado por datos: cada fase declara su tipo (`entrenamiento` o `prueba`), sus ensayos, si hay retroalimentación y su criterio. Debería servir como base del "motor común de experimentos" de la Fase 2 de TAREAS.md.
- **Orden aleatorio** de los ensayos dentro de cada bloque, sin repetir la misma muestra dos veces seguidas. **Posición aleatoria** de la comparación correcta, equilibrada entre las tres posiciones.
- **Entrenamiento:** retroalimentación tras cada respuesta, sin reintento. Criterio por bloque. Si tras 5 bloques no se alcanza el criterio, ofrecer ver los pares en pantalla ("modo con ayuda") y registrar que se usó.
- **Prueba:** sin retroalimentación ni reintento, con un intervalo breve y fijo entre ensayos (por ejemplo, 500 ms).
- **Registro por ensayo:** fase, tipo de relación (entrenada, reflexividad, simetría, transitividad, equivalencia), muestra, elección, acierto y latencia en milisegundos. Los resultados de la fase 6 se calculan con estos datos, nunca con valores fijos.
- **Red viva:** grafo con 12 nodos (3 clases × 4 conjuntos) que se actualiza en cada fase. Líneas entrenadas sólidas; derivadas de otro estilo, que se encienden al revelar los resultados. Contadores de entradas y derivadas.
- **Guardar** la predicción y los resultados en el navegador (`localStorage`), junto con el progreso del alumno. La página 2 los usa para mostrar el texto según el resultado.
- **Accesibilidad:** las comparaciones son botones accesibles con teclado (teclas 1, 2 y 3 como atajo); las figuras tienen un nombre accesible neutro ("figura 1 del conjunto A"), sin revelar la clase.
- **Sin** `onclick`, scripts en línea ni estilos en línea (CSP).
- **Modo clase (por decidir con Leo):** un modo para proyectar en el que Leo controla el avance y la clase vota a mano alzada, además del modo individual en el teléfono.
:::

---

## 2 · Qué acaba de pasar (en clase)

:::resultado Si acertaste la mayoría de las relaciones nuevas
Respondiste bien a relaciones que nadie te enseñó. Nadie te dijo que ZOF va con C2, ni que C2 va con A2. Y sin embargo, cuando apareció C2, elegiste A2. Eso que acabas de hacer tiene nombre: **equivalencia de estímulos**.
:::

:::resultado Si fallaste varias
Que fallaras algunas no significa que "no tengas la capacidad". Las relaciones derivadas dependen de que las entrenadas estén bien establecidas: si un par entrenado era inestable, todo lo que se derivaba de él también lo fue. En los estudios de equivalencia esto pasa, y lo primero que se revisa es la historia de entrenamiento. Mira tus resultados de entrenamiento: ¿necesitaste muchos bloques en alguna fase?
:::

### Lo que hiciste: igualación a la muestra

:::definicion Igualación a la muestra (*matching-to-sample*)
Procedimiento en el que se presenta un estímulo **muestra** y varios estímulos de **comparación**. Se refuerza elegir una comparación determinada según cuál sea la muestra.
:::

:::definicion Discriminación condicional
Responder a un estímulo dependiendo de otro. Elegir VEK no era correcto en sí mismo: era correcto **solo si** la muestra era A1. Cada par que entrenaste es una discriminación condicional del tipo "si A1, entonces VEK".
:::

Durante las fases 1, 2 y 4 aprendiste nueve discriminaciones condicionales por ensayo y error, con retroalimentación. Ese es el único aprendizaje directo que hubo en todo el experimento.

### Lo que apareció sin entrenamiento

En las fases 3 y 5 respondiste a relaciones que nunca recibieron retroalimentación. A esas las llamamos **relaciones derivadas** (o emergentes). Murray Sidman describió cuatro tipos, tomando prestadas las propiedades de las relaciones de equivalencia en matemáticas:

:::definicion Reflexividad
Cada estímulo se relaciona consigo mismo: si la muestra es A1, eliges A1. En el experimento: los ensayos A–A.
:::

:::definicion Simetría
Si aprendiste "si A, entonces B", respondes también "si B, entonces A". En el experimento: B–A, C–B y D–C.
:::

:::definicion Transitividad
Si aprendiste "si A, entonces B" y "si B, entonces C", respondes "si A, entonces C". En el experimento: A–C, B–D y A–D.
:::

:::definicion Equivalencia (prueba combinada)
La transitividad en dirección inversa: "si C, entonces A". Para responderla hacen falta a la vez la simetría y la transitividad. Por eso se considera la prueba más exigente. En el experimento: C–A, D–B y D–A.
:::

:::red Tu red, explicada
La red de la clase 1 al final del experimento:

- Líneas entrenadas (sólidas): A1–VEK, VEK–C1, C1–PIM.
- Líneas derivadas (encendidas): VEK–A1, C1–VEK, PIM–C1 (simetría) · A1–C1, VEK–PIM, A1–PIM (transitividad) · C1–A1, PIM–VEK, PIM–A1 (equivalencia).
- Cada nodo, además, consigo mismo (reflexividad).

Cuando se cumplen las cuatro propiedades, los cuatro estímulos forman una **clase de equivalencia**: cualquiera puede ocupar el lugar de cualquier otro en el procedimiento.
:::

### Por qué esto es sorprendente

:::teoria
Desde un análisis de conducta clásico, esperaríamos que una persona responda bien solo a lo que fue reforzado. Si nunca se reforzó elegir A1 ante C1, no hay una historia directa que explique esa respuesta. Pero los seres humanos con lenguaje la dan de forma consistente.

Lo segundo sorprendente es la proporción. Entrenaste 9 relaciones y aparecieron 27 derivadas, más 12 de reflexividad. Si agregáramos un quinto miembro a cada clase, con 3 entrenamientos más aparecerían 21 derivadas nuevas. La red no crece sumando: **crece multiplicando**.
:::

:::cifra
**Con *n* miembros por clase entrenados en serie: *n* − 1 relaciones entrenadas → (*n* − 1)² derivadas.**
:::

:::ejemplo En la vida cotidiana
Un niño aprende que el perro de la casa se llama "Toby" (objeto → palabra). Luego aprende que "Toby" se escribe *T-O-B-Y* (palabra hablada → palabra escrita). Sin más enseñanza, cuando ve escrito *TOBY* busca al perro con la mirada. Nadie le enseñó a relacionar la palabra escrita con el perro: lo derivó.
:::

### Y si la red no se forma

:::teoria
En la fase opcional "Cuando no emerge" viste que si falta un eslabón de entrenamiento no hay nada que derivar. Esto es importante: la equivalencia no es un "poder mental" que funciona en el vacío. Depende de una historia concreta de entrenamiento y de que las discriminaciones condicionales estén bien establecidas. Si alguien no deriva una relación, lo primero que se analiza es esa historia, no un supuesto déficit interno.
:::

:::reflexion
Antes del experimento hiciste una apuesta. ¿Coincidió con lo que pasó? Si apostaste "responderé al azar", ¿qué te hizo pensar eso? ¿Qué tendría que pasar en una persona para que realmente respondiera al azar?
:::

:::idea-clave
Nadie te enseñó C1–A1. Lo derivaste. La mayor parte de lo que sabemos a través del lenguaje funciona así: no lo aprendimos directamente, lo derivamos de unas pocas relaciones aprendidas.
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
¿Por qué en las fases de prueba del experimento no se dice si la respuesta fue correcta?

- a) Para que el experimento sea más corto.
- b) Porque la retroalimentación pondría nervioso al alumno.
- c) Porque si se refuerza la respuesta, la relación pasa a estar entrenada y ya no se puede afirmar que sea derivada.
- d) Porque en las pruebas no hay respuestas correctas.

**Respuesta: c).**
Lo que define a una relación derivada es que aparece **sin** reforzamiento directo. Si se diera retroalimentación en la prueba, la persona podría aprender la relación por ensayo y error y no sabríamos si la derivó. Por eso en los estudios de equivalencia las pruebas se hacen sin consecuencias. La opción d) es falsa: sí hay respuestas consistentes con la red, aunque no se refuercen.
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
En el experimento, el contador pasó de "6 entrenadas, 12 derivadas" a "9 entrenadas, 27 derivadas" al agregar solo C–D. ¿Qué idea sobre el lenguaje ilustra este salto?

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
