# Laboratorio 03 · Formación de clases relacionales

> **Estado:** borrador de contenido para revisión de Leo. Usa el mismo formato y los mismos bloques que los
> laboratorios 01 y 02 (ver [`01-equivalencia.md`](01-equivalencia.md) → "Bloques de contenido usados").
>
> **Fuente del experimento:** `RFT-Web-Leo/Laboratorio/laboratorio-rft.html` (+ `js/laboratorio-rft.js`).
> El experimento se **rediseña**; los fallos del original están en las notas de desarrollo de la página 1.
>
> **Línea de clase:** sigue las diapositivas de Leo ("La Teoría del Marco Relacional (RFT)"). En particular, su
> pregunta para pasar de Sidman a la RFT: **"¿qué pasa con las relaciones de no equivalencia?"**. Los nombres en
> español siguen los de sus diapositivas: "implicación" y "vinculación" se usan como sinónimos.
>
> **Todo es inventado:** las figuras, sus nombres, los puntos y los consultantes de las viñetas.
>
> Las marcas **[verificar]** señalan datos que Leo debe comprobar antes de publicar.

---

## Bloques de contenido usados

Son los mismos de los laboratorios 01 y 02. Este laboratorio agrega un uso nuevo de un bloque que ya existe:

| Bloque | Uso nuevo en este lab | Dónde aparece |
|---|---|---|
| `comparacion` | La tabla "de Sidman a la RFT": los nombres de antes y los de ahora, lado a lado | Páginas 1 y 3 |

---

## Portada del laboratorio

# Formación de clases relacionales

**Los mismos tres estímulos. Cuatro redes distintas. Lo único que cambia es la clave.**

:::ficha
- **Duración en clase:** 45 minutos aprox. (experimento: 25 min · "Qué acaba de pasar": 20 min)
- **Duración después de clase:** 60 a 75 minutos aprox. (teoría y video: 25 min · práctica: 25 min · sesión clínica y lecturas: 15 a 25 min)
- **Requisitos:** laboratorios 01 (equivalencia) y 02 (la clave «es»).
- **Necesitas:** un computador o un teléfono, y algo para anotar en la práctica.
:::

:::objetivos
Al terminar este laboratorio podrás:

1. Explicar por qué la equivalencia de Sidman no alcanza para describir relaciones como "más que" u "opuesto de", y
   qué nombres propone la RFT en su lugar.
2. Definir las tres propiedades de un marco relacional: **implicación mutua**, **implicación combinatoria** y
   **transformación de funciones**, y reconocerlas en un ensayo concreto.
3. Derivar relaciones bajo cuatro marcos (coordinación, comparación, oposición y distinción) y explicar por qué el
   resultado cambia según el marco.
4. Distinguir el responder relacional no arbitrario del **arbitrariamente aplicable (RRAA)** con un ejemplo propio.
5. Reconocer en el habla de un consultante marcos distintos de la coordinación ("soy peor que", "si no es perfecto, es
   un desastre", "mañana será peor").
:::

:::conceptos
Marco relacional · Implicación mutua · Implicación combinatoria · Transformación de funciones · Coordinación ·
Comparación · Oposición · Distinción · Responder relacional arbitrariamente aplicable (RRAA)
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
Leo proyecta el experimento y lo conduce. Hay tres figuras inventadas, siempre las mismas. En cada parte del
experimento se dicen dos frases sobre ellas con una clave distinta ("vale más que", "es lo opuesto de", "es distinto
de") y la clase responde preguntas que nadie contestó antes.

La clase responde en voz alta y Leo marca la respuesta que dice la mayoría.
:::

### Estímulos

Tres **figuras abstractas** de distinto tamaño, cada una con un nombre sin sentido. El tamaño es a propósito: en la
primera parte, la que "vale más" es la más pequeña, para que no se pueda responder por lo que se ve.

| Figura | Versión de clase | Versión del alumno |
|---|---|---|
| La grande | GLIP | JOSK |
| La mediana | SORN | WIRB |
| La pequeña | TAKU | DREL |
| Función de partida | "GLIP da 10 puntos" | "JOSK da 20 puntos" |

Ninguno de los nombres es una palabra del español ni coincide con los de los labs 01 y 02. Las figuras son provisionales:
las definitivas se definen en Claude Design. No deben parecer monedas, flechas ni signos conocidos, y deben verse
claramente de tres tamaños.

Las claves, en cambio, son **palabras del español** que la clase ya conoce ("vale más que", "es lo opuesto de", "es
distinto de"). En el lab 02 se enseñó una clave nueva; aquí no hace falta: el objetivo es ver qué pasa con los mismos
estímulos bajo claves que la clase ya tiene.

### Cómo funciona: mostrar, probar y comparar, tres veces

Cada parte (comparación, oposición, distinción) sigue el mismo ciclo:

1. **"Otro juego":** se avisa que se olvida lo anterior. Las figuras son las mismas; las frases, nuevas.
2. **Mostrar:** dos frases con la clave de esa parte, una por clic, y la función de partida ("GLIP da 10 puntos").
3. **Probar (sin retroalimentación):** preguntas que nadie contestó. Siempre hay tres opciones, una de ellas "No se puede
   saber". No se dice si la respuesta es correcta hasta terminar la ronda.
4. **Resultados:** la red de esa parte se dibuja paso a paso, y un cartel compara lo que pasó con lo que habría dicho
   Sidman.

Al final, las tres redes y la de coordinación se ven juntas, y la tabla "de Sidman a la RFT" pone los nombres.

### Dos versiones: la de clase y la del alumno

Como en los labs 01 y 02, el mismo experimento tiene dos versiones con el mismo motor:

- **Modo presentación** (`/itaca/docente/lab-03`, zona docente): Leo lo proyecta y lo conduce.
- **Versión del alumno** (dentro del laboratorio, con la clave de alumnos): cada alumno lo repite a su ritmo con **otros
  nombres y otras figuras** (columna "Versión del alumno" de la tabla de arriba).

Cambios de la versión del alumno: textos en segunda persona del singular, carteles "Antes de seguir, piénsalo" en lugar
de "Pregunta a la clase", sin índice ni notas, botón **Siguiente**, botón para empezar de nuevo al final.

### Modo presentación

Las mismas teclas que en los labs 01 y 02: → espacio Av Pág Enter para avanzar, ← Re Pág para volver, 1 2 3 para elegir,
F pantalla completa, I índice, N notas, R reiniciar, Esc cerrar.

### Los 18 pasos

| # | Parte | Paso |
|---|---|---|
| 1 | Inicio | Portada |
| 2 | Inicio | Pregunta a la clase: ¿necesitaste verlos? |
| 3 | Inicio | Lo que ya sabemos: con «es», todo es como Sidman |
| 4 | Inicio | Pregunta a la clase: ¿qué pasa con las relaciones de no equivalencia? |
| 5 | Comparación | Tres figuras: ¿cuál vale más? |
| 6 | Comparación | Mostrar: "vale más que" |
| 7 | Comparación | Ronda de prueba |
| 8 | Comparación | Resultados: ¿eso fue simetría? |
| 9 | Oposición | Mostrar: "es lo opuesto de" |
| 10 | Oposición | Ronda de prueba |
| 11 | Oposición | Resultados: ¿eso fue transitividad? |
| 12 | Distinción | Mostrar y probar: "es distinto de" |
| 13 | Distinción | Resultados: no siempre se puede saber |
| 14 | Cierre | Los mismos tres, cuatro redes |
| 15 | Cierre | De Sidman a la RFT: los nombres nuevos |
| 16 | Cierre | Más familias de marcos |
| 17 | Cierre | En consulta: "hoy mal, mañana peor" |
| 18 | Cierre | Adelanto: la función viaja según la relación |

### Inicio

:::fase Paso 1 · Portada
**Qué se ve:** el título y las tres figuras (grande, mediana, pequeña) con sus nombres.
**Nota para Leo:** recordar en una frase los labs 01 y 02: "aprendemos más de lo que nos enseñan, y una palabra como «es»
le dice a nuestra conducta cómo relacionar". Hoy: **¿y si la palabra no es «es»?**
:::

:::consigna
**Formación de clases relacionales**

Tres figuras. Siempre las mismas. Vamos a ver cuántas redes distintas caben en ellas.
:::

:::fase Paso 2 · Pregunta a la clase: ¿necesitaste verlos?
**Qué se ve:** "A es más grande que B. B es más grande que C." Debajo: "¿Cómo es C respecto de A?". No hay dibujos.
**Nota para Leo:** la clase responde enseguida: "más chico". Preguntar: "¿Necesitaron verlos? ¿Alguien les enseñó cómo
es C respecto de A?". Es la pregunta de apertura del lab en la web. No se explica nada todavía.
:::

:::consigna
**A es más grande que B. B es más grande que C.**

¿Cómo es C respecto de A? ¿Necesitaron verlos?
:::

:::fase Paso 3 · Lo que ya sabemos: con «es», todo es como Sidman
**Qué se ve:** dos redes pequeñas, una al lado de la otra:
- La del lab 01: A = B = C, con las flechas derivadas en naranja y los nombres de Sidman (simetría, transitividad).
- La del lab 02: DAX es manzana, con "manzana es DAX" (simetría) y "ZEMO es manzana" (transitividad).
**Nota para Leo:** "Hasta ahora, todo lo que derivamos lo pudimos nombrar con las palabras de Sidman. Las relaciones
iban y volvían iguales, y se encadenaban iguales".
:::

:::fase Paso 4 · Pregunta a la clase: ¿qué pasa con las relaciones de no equivalencia?
**Qué se ve:** un cartel con la pregunta grande: **"¿Qué pasa con las relaciones de no equivalencia?"**. Debajo, tres
frases como ejemplo: "es más grande que", "es lo opuesto de", "es distinto de".
**Nota para Leo:** dejar que la clase opine. Preguntar: "Si A es más grande que B, ¿B es más grande que A?". Esa es la
pregunta que guía todo el laboratorio.
:::

:::consigna
**Pregunta a la clase**

¿Qué pasa con las relaciones de no equivalencia?
:::

### Parte 1 · Comparación

:::fase Paso 5 · Tres figuras: ¿cuál vale más?
**Qué se ve:** las tres figuras, de tamaño claramente distinto: GLIP grande, SORN mediana, TAKU pequeña. Pregunta: "Si
fueran monedas de un país inventado, ¿cuál valdría más?". Opciones: GLIP · SORN · No se puede saber.
**Nota para Leo:** marcar lo que dice la mayoría. Muchos eligen la grande: es responder por una propiedad física
(responder relacional **no arbitrario**). Otros dicen "no se puede saber": también está bien. No comentar todavía.
:::

:::fase Paso 6 · Mostrar: "vale más que"
**Qué se ve:** "Otro juego" (cartel breve). Después, una por clic:
1. "SORN vale más que GLIP."
2. "TAKU vale más que SORN."
3. "GLIP da 10 puntos."
Las frases se quedan en pantalla durante la ronda siguiente.
**Nota para Leo:** leer las frases en voz alta, sin comentarlas. Que la clase note sola que la pequeña vale más.
:::

:::consigna
**Comparación**

SORN vale más que GLIP. TAKU vale más que SORN. GLIP da 10 puntos.
:::

:::fase Paso 7 · Ronda de prueba (comparación)
**Qué se hace:** arriba, fijas, las tres frases del paso 6. Cada ensayo agrega una pregunta y tres opciones. La clase
elige y Leo marca 1, 2 o 3.
**Ensayos (3):**

| # | Pregunta | Opciones | Respuesta según la clave | Qué prueba |
|---|---|---|---|---|
| 1 | GLIP vale ___ que SORN | más · menos · No se puede saber | menos | Implicación mutua |
| 2 | TAKU vale ___ que GLIP | más · menos · No se puede saber | más | Implicación combinatoria |
| 3 | GLIP da 10 puntos. TAKU da… | más de 10 · menos de 10 · No se puede saber | más de 10 | Transformación de funciones |

Siempre en este orden. "No se puede saber" va siempre en tercer lugar; la posición de las otras dos opciones cambia.
**Retroalimentación:** ninguna durante la ronda. No se reintenta.
:::

:::fase Paso 8 · Resultados: ¿eso fue simetría?
**Qué se ve:** la lista de respuestas de la clase. Después, por clics:
1. La red se dibuja de arriba (más valor) a abajo (menos valor): TAKU arriba, SORN, GLIP abajo. Al lado, las figuras con
   su tamaño real: la más pequeña está arriba. Texto: "La figura más pequeña vale más. Respondieron por la clave, no por
   el tamaño".
2. La flecha de "SORN vale más que GLIP" y, de vuelta, en naranja: "GLIP vale **menos** que SORN".
3. Un cartel: "Sidman diría **simetría**: si A va con B, B va con A. Pero aquí no volvió lo mismo: volvió 'menos'". Y la
   pregunta: "¿Eso fue simetría?".
4. "TAKU vale más que GLIP" (combinatoria) y "TAKU da más de 10" (función).
**Nota para Leo:** este es el primer quiebre: la relación sí se puede invertir, pero cambia al invertirse. Volver al paso
5: si la clase eligió la grande, "¿qué cambió entre el paso 5 y ahora? Solo dos frases".
:::

:::cifra
**2 frases → 4 relaciones nuevas, y ninguna es "lo mismo que"**
:::

### Parte 2 · Oposición

:::fase Paso 9 · Mostrar: "es lo opuesto de"
**Qué se ve:** "Otro juego. Olviden lo anterior: las figuras son las mismas, las frases no". Después, una por clic:
1. "GLIP es lo opuesto de SORN."
2. "SORN es lo opuesto de TAKU."
3. "GLIP da 10 puntos."
**Nota para Leo:** insistir en "olviden lo anterior". Que se note que los estímulos no cambiaron.
:::

:::consigna
**Oposición**

GLIP es lo opuesto de SORN. SORN es lo opuesto de TAKU. GLIP da 10 puntos.
:::

:::fase Paso 10 · Ronda de prueba (oposición)
**Qué se hace:** igual que en el paso 7, con las frases del paso 9 fijas arriba.
**Ensayos (3):**

| # | Pregunta | Opciones | Respuesta según la clave | Qué prueba |
|---|---|---|---|---|
| 1 | SORN es ___ GLIP | lo opuesto de · igual a · No se puede saber | lo opuesto de | Implicación mutua |
| 2 | GLIP es ___ TAKU | lo opuesto de · igual a · No se puede saber | igual a | Implicación combinatoria |
| 3 | ¿Cuál de las tres **quita** puntos? | GLIP · SORN · TAKU | SORN | Transformación de funciones |

En el ensayo 3 no hay "No se puede saber": las tres opciones son las figuras. La posición de las figuras cambia.
**Retroalimentación:** ninguna. Sin reintento.
**Nota para Leo:** en el ensayo 2 suele haber dudas. Es buena señal: es justo donde se rompe la idea de Sidman.
:::

:::fase Paso 11 · Resultados: ¿eso fue transitividad?
**Qué se ve:** la lista de respuestas. Después, por clics:
1. La red: GLIP y TAKU a un lado, SORN al otro, con líneas de "opuesto".
2. En naranja, la línea nueva entre GLIP y TAKU: **"igual"**. Texto: "Lo opuesto de lo opuesto es lo mismo".
3. Un cartel: "Sidman diría **transitividad**: si A va con B y B con C, A va con C… de la misma forma. Pero aquí dos
   'opuestos' dieron un 'igual'". Y la pregunta: "¿Eso fue transitividad?".
4. Los puntos: GLIP da 10, SORN quita, TAKU da (función, según la relación).
**Nota para Leo:** segundo quiebre. La combinación de dos relaciones produce una relación **de otro tipo**. Y la función
también se invierte: SORN quita puntos aunque nadie lo dijo.
:::

:::cifra
**Opuesto + opuesto = igual**
:::

### Parte 3 · Distinción

:::fase Paso 12 · Mostrar y probar: "es distinto de"
**Qué se ve:** "Último juego". Una por clic: "GLIP es distinto de SORN." · "SORN es distinto de TAKU." Después, la ronda,
con las dos frases fijas arriba.
**Ensayos (2):**

| # | Pregunta | Opciones | Respuesta según la clave | Qué prueba |
|---|---|---|---|---|
| 1 | SORN es ___ GLIP | distinto de · igual a · No se puede saber | distinto de | Implicación mutua |
| 2 | GLIP y TAKU son… | iguales · distintos · No se puede saber | No se puede saber | Implicación combinatoria (indeterminada) |

**Retroalimentación:** ninguna. Sin reintento.
**Nota para Leo:** en el ensayo 2 muchos dicen "distintos" por costumbre. Dejarlos.
:::

:::fase Paso 13 · Resultados: no siempre se puede saber
**Qué se ve:** la lista de respuestas. Después, la red: dos líneas de "distinto" y, entre GLIP y TAKU, una línea gris con
"?". Ejemplo en pantalla: "Un perro es distinto de un gato. Un gato es distinto de un lobo. ¿El perro y el lobo son
distintos?" (pueden ser parecidos o no: la frase no lo dice).
**Nota para Leo:** tercer hallazgo: hay marcos en los que la combinación **no** determina la relación. La distinción se
deriva en las dos direcciones, pero combinada no dice nada preciso. Si la clase respondió "distintos", es un buen ejemplo
de cómo completamos las redes por costumbre.
:::

### Cierre

:::fase Paso 14 · Los mismos tres, cuatro redes
**Qué se ve:** cuatro redes en una cuadrícula, cada una con las mismas tres figuras: coordinación (todas iguales),
comparación (en escalera), oposición (dos a un lado, una al otro) y distinción (con un "?"). Debajo de cada una, la
clave. Arriba: "Los estímulos no cambiaron. Cambió la clave".
**Nota para Leo:** este es el mensaje del laboratorio. La red no está en los estímulos: la pone la clave. Eso es lo que
la RFT llama **responder relacional arbitrariamente aplicable (RRAA)**: cualquier relación se puede aplicar a cualquier
par de cosas, si el contexto lo indica.
:::

:::consigna
**Los mismos tres, cuatro redes**

Los estímulos no cambiaron. Cambió la clave.
:::

:::fase Paso 15 · De Sidman a la RFT: los nombres nuevos
**Qué se ve:** la tabla aparece fila por fila, con un clic cada una:

| Sidman (equivalencia) | Lo que vimos hoy | RFT (cualquier marco) |
|---|---|---|
| Simetría: A = B → B = A | Más que → **menos** que | **Implicación mutua** |
| Transitividad y equivalencia: A = B, B = C → A = C | Opuesto + opuesto → **igual** | **Implicación combinatoria** |
| (no existía) | GLIP da puntos → SORN **quita** | **Transformación de funciones** |
| Clase de equivalencia | Cuatro redes con los mismos estímulos | La coordinación es **un marco entre varios** |

Al final, un recuadro: "Cuando se cumplen las tres propiedades bajo una clave, hablamos de un **marco relacional**".
**Nota para Leo:** la respuesta a la pregunta del paso 4: con las relaciones de no equivalencia, los nombres de Sidman no
alcanzan. La RFT no los descarta: la simetría es el caso de la implicación mutua cuando la relación es de coordinación.
:::

:::consigna
**De Sidman a la RFT**

Simetría → implicación mutua. Transitividad → implicación combinatoria. Y algo nuevo: transformación de funciones.
:::

:::fase Paso 16 · Más familias de marcos
**Qué se ve:** un mapa con las familias de marcos. Las cuatro de hoy encendidas; las demás atenuadas, con el laboratorio
donde se ven:
- Coordinación · Comparación · Oposición · Distinción (hoy).
- Jerarquía: "es parte de", "es un tipo de" (lab 08).
- Temporales y condicionales: "antes / después", "si… entonces" (lab 07).
- Deícticos: "yo / tú", "aquí / allí", "ahora / entonces" (lab 09).
**Nota para Leo:** solo un mapa; no se explica ninguna. Aclarar una confusión frecuente: "1 es menor que 10" es
comparación; jerarquía es "los gatos son un tipo de mamífero".
:::

:::fase Paso 17 · En consulta: "hoy mal, mañana peor"
**Qué se ve:** "Hoy estoy mal. Mañana voy a estar peor. Y el mes que viene, peor que mañana." Después, la misma escalera
de la comparación (paso 8), pero con "hoy", "mañana" y "el mes que viene". La función que viaja: el malestar de un
futuro que todavía no pasó llega al presente.
**Nota para Leo:** el ejemplo A < B < C de las diapositivas de Leo (rumiación y predicción). Es comparación combinada con
un marco temporal. No profundizar: se trabaja en la página 5.
:::

:::consigna
**La misma escalera, en consulta**

Hoy mal. Mañana peor. El mes que viene, peor todavía.

Nada de eso pasó aún. Y ya duele hoy.
:::

:::fase Paso 18 · Adelanto: la función viaja según la relación
**Qué se hace:** "SORN da miedo. GLIP es lo opuesto de SORN. ¿Qué sientes ante GLIP?". Opciones: miedo · calma · No se
puede saber. La clase responde y Leo marca. No se comenta.
**Para qué:** un gancho hacia el laboratorio 04 (transformación de funciones). No se explica aquí.
:::

:::consigna
**La función viaja según la relación**

Lo veremos en el laboratorio 04.
:::

:::nota-desarrollo Fallos del experimento original (para la sesión de código)
Revisión de `laboratorio-rft.html` y `js/laboratorio-rft.js` en el repo `RFT-Web-Leo`. Se conserva la idea central
(los mismos estímulos A, B y C bajo claves distintas) y se corrigen estos fallos:

1. **El alumno no responde nada.** Todas las fases son de "Siguiente": las relaciones entrenadas y las derivadas se
   muestran ya escritas. Nadie deriva nada; solo se lee el resultado. En el rediseño, la clase responde antes de ver la
   red, sin retroalimentación.
2. **Todas las claves producen la misma red.** Las siete claves del menú (mayor que, temporal, jerarquía, comparación,
   causal, condicional, valorativa) usan la misma cadena: A–B, B–C → A–C, siempre en la misma dirección. Visto así,
   todas se parecen a la transitividad de Sidman, que es justo lo contrario de lo que el laboratorio quiere mostrar.
3. **Faltan los marcos que rompen la equivalencia.** No hay oposición ni distinción, los dos casos en que la
   combinación da algo distinto (opuesto + opuesto = igual) o no da nada preciso (distinto + distinto = ?).
4. **La implicación mutua no aparece.** El rótulo de la fase 2 dice "Vinculación mutua", pero solo muestra A = B y B = C
   (entrenadas) y A = C (combinatoria). En ningún lugar se muestra B → A, y menos aún que al invertirse cambie ("más que"
   → "menos que").
5. **No hay transformación de funciones.** La tercera propiedad de un marco no aparece en ninguna fase.
6. **Claves mal clasificadas.** "Comparación" se representa con ≈ (que es semejanza: coordinación), y "Es mayor que"
   aparece separada de "comparación" aunque es comparación. El texto de "mayor que" dice que la tríada "se ordena
   jerárquicamente", lo que confunde comparación con jerarquía. "Valorativo (mejor que / peor que)" también es
   comparación.
7. **Emojis con propiedades físicas.** 🔶, 🟦 y 🔴 tienen colores y formas que pueden ordenarse por sí mismos. Para mostrar
   el responder arbitrario conviene que la propiedad física vaya **en contra** de la relación (la más pequeña vale más).
:::

:::nota-desarrollo Especificaciones (para el prototipo)
- **Reutilizar el motor del lab 02** (`public/js/itaca-lab02-experimento.js`): pasos declarados con datos, modo presentación, índice, notas,
  `data-modo="clase|alumno"`, helper `t(clase, alumno)`, rondas de prueba con tres opciones sin retroalimentación.
  Lo nuevo de este lab:
  1. **Frases fijas arriba durante la ronda** (las dos o tres frases de cada parte).
  2. **Redes con forma propia por marco:** en línea (coordinación), en escalera vertical (comparación), en dos lados
     (oposición), con "?" (distinción). Las relaciones derivadas en naranja, como en los labs anteriores.
  3. **Tabla que se revela fila por fila** (paso 15) y **cuadrícula de cuatro redes** (paso 14).
- **Rutas:** `/itaca/docente/lab-03` (modo presentación) y `/itaca/03-clases-relacionales/experimento` (alumno, dentro
  del laboratorio), igual que el lab 02. Las dos con `sinWhatsApp`.
- **Estímulos por versión:** según la tabla de "Estímulos". La versión del alumno usa JOSK, WIRB, DREL y "20 puntos".
- **Tamaños:** las tres figuras deben verse de tres tamaños claramente distintos en todas las pantallas (también en el
  teléfono). La de mayor valor en la parte 1 es la más pequeña.
- **Registro por ensayo:** paso, marco (comparación, oposición, distinción), propiedad (mutua, combinatoria, función),
  pregunta, elección, respuesta según la clave y tiempo de respuesta en milisegundos.
- **Accesibilidad:** las figuras tienen un nombre accesible con su tamaño ("figura grande, GLIP"). Las opciones se eligen
  con 1, 2 y 3.
- **Sin** `onclick`, scripts en línea ni estilos en línea (CSP).
- **Docente: no se guarda nada. Alumno:** se guarda el paso y las respuestas solo en su navegador (localStorage).
- **Pendiente:** el orden de las partes es fijo (comparación, oposición, distinción). En un estudio se contrabalancearía;
  aquí se elige ese orden porque cada parte rompe una idea de Sidman distinta y la distinción cierra con el caso
  indeterminado.
:::

---

## 2 · Qué acaba de pasar (en clase)

:::resultado Si la clase respondió según las claves
Con los mismos tres estímulos, respondieron de cuatro formas distintas: GLIP valía menos, después era igual a TAKU,
después no se sabía. Los estímulos no cambiaron; cambió la clave. Y en cada parte derivaron relaciones que los nombres de
Sidman no alcanzan a describir: lo que volvió no era "lo mismo", y lo que se combinó no se encadenó "igual".
:::

:::resultado Si la clase dudó en "opuesto + opuesto" o respondió "distintos" en la distinción
Son los dos lugares donde más se duda, y por una buena razón: son los casos en que la combinación de dos relaciones da
algo que **no** es una cadena de lo mismo. "Opuesto de opuesto" da "igual", y "distinto de distinto" no da nada preciso.
Responder "distintos" por costumbre muestra algo que veremos en el lab 06 (coherencia): tendemos a completar las redes
aunque la información no alcance.
:::

:::resultado Si en el paso 5 la clase eligió la figura grande
Primero respondieron por el tamaño (responder relacional no arbitrario). Dos frases después, respondieron que la más
pequeña valía más. Nada cambió en las figuras: cambió el contexto. Ese giro es el responder relacional arbitrariamente
aplicable.
:::

### La respuesta a la pregunta: ¿qué pasa con las relaciones de no equivalencia?

:::teoria
Los nombres de Sidman (simetría, transitividad, equivalencia) vienen de las matemáticas y describen bien una sola
relación: "es igual a". En la equivalencia, lo que vuelve es lo mismo (si A = B, B = A) y lo que se encadena es lo mismo
(si A = B y B = C, A = C).

Con las relaciones de no equivalencia eso deja de funcionar:

- Si **SORN vale más que GLIP**, no vuelve "GLIP vale más que SORN". Vuelve otra relación: "GLIP vale **menos**".
- Si **GLIP es lo opuesto de SORN** y **SORN es lo opuesto de TAKU**, no se encadena "opuesto". Sale otra relación:
  "GLIP es **igual** a TAKU".
- Si **GLIP es distinto de SORN** y **SORN es distinto de TAKU**, no sale ninguna relación precisa.

Por eso la RFT necesitó nombres más amplios, que sirvan para cualquier relación. No descarta los de Sidman: los incluye
como el caso particular de la coordinación.
:::

### Las tres propiedades de un marco relacional

:::definicion Implicación mutua (vinculación mutua)
Si A se relaciona con B de cierta forma, B se relaciona con A de una forma que **se deriva** de la primera, aunque no
sea la misma. En el experimento: "SORN vale más que GLIP" → "GLIP vale menos que SORN". La simetría de Sidman es el caso
en que la relación de vuelta es la misma (coordinación, oposición, distinción).
:::

:::definicion Implicación combinatoria (vinculación combinatoria)
Dos o más relaciones se combinan y producen una relación nueva entre estímulos que nunca se relacionaron. En el
experimento: "TAKU vale más que SORN" y "SORN vale más que GLIP" → "TAKU vale más que GLIP"; "GLIP opuesto de SORN" y "SORN
opuesto de TAKU" → "GLIP igual a TAKU". La transitividad y la equivalencia de Sidman son el caso de la coordinación.
:::

:::definicion Transformación de funciones
Las funciones de un estímulo cambian las de otro según **el tipo de relación** que los une. En el experimento: GLIP da
10 puntos; si TAKU vale más, da más de 10; si SORN es lo opuesto, quita puntos. No es solo que la función se "copie"
(como en la equivalencia): se transforma de acuerdo con la relación.
:::

:::definicion Marco relacional
Un patrón aprendido de responder relacionalmente bajo una clave, que muestra las tres propiedades: implicación mutua,
implicación combinatoria y transformación de funciones. Se nombra por el tipo de relación: marco de coordinación, de
comparación, de oposición, de distinción…
:::

:::red Sus redes, explicadas
- **Comparación:** lo que les dijimos (azul): SORN > GLIP, TAKU > SORN. Lo que derivaron (naranja): GLIP < SORN, SORN <
  TAKU (mutua) · TAKU > GLIP, GLIP < TAKU (combinatoria). Lo que se transformó: TAKU da más de 10, SORN también.
- **Oposición:** lo que les dijimos: GLIP opuesto de SORN, SORN opuesto de TAKU. Lo que derivaron: SORN opuesto de GLIP,
  TAKU opuesto de SORN (mutua) · GLIP igual a TAKU y TAKU igual a GLIP (combinatoria). Lo que se transformó: SORN quita
  puntos; TAKU da, como GLIP.
- **Distinción:** lo que les dijimos: GLIP distinto de SORN, SORN distinto de TAKU. Lo que derivaron: SORN distinto de
  GLIP, TAKU distinto de SORN (mutua). Entre GLIP y TAKU: nada preciso.
:::

### Arbitrario: la red la pone la clave

:::teoria
En el paso 5, sin ninguna frase, muchos eligieron la figura grande como la que "vale más". Es lo que haría casi cualquier
animal: relacionar por una propiedad física (**responder relacional no arbitrario**). Dos frases después, la clase
respondió que la más pequeña valía más. Las figuras no cambiaron.

A eso la RFT lo llama **responder relacional arbitrariamente aplicable (RRAA)**: la relación no depende de las propiedades
de los estímulos sino del contexto, y por eso se puede aplicar a cualquier par de cosas. Una moneda pequeña vale más que
un billete grande; una palabra corta puede pesar más que un discurso. Y, como veremos en consulta, una persona puede
quedar "por debajo" de todas las demás sin que nada en ella lo indique.
:::

:::ejemplo En la vida cotidiana
"El martes es antes que el jueves. El jueves es antes que el sábado." Sin pensarlo, sabes que el sábado es después del
martes (mutua y combinatoria), y si el sábado es tu día libre, el martes ya te pesa un poco más que el jueves
(transformación de funciones). Nada de eso está en las palabras "martes" o "sábado": lo pone la relación.
:::

:::reflexion
En el paso 5, ¿qué elegiste y por qué? En el paso 10, ¿dudaste con "opuesto + opuesto"? ¿Qué te hizo dudar? Piensa en una
frase con "más que" o "peor que" que digas de ti con frecuencia: ¿con quién te comparas, y qué funciones viajan con esa
comparación?
:::

:::idea-clave
La red no está en los estímulos: **la pone la clave**. Con las mismas tres figuras salieron cuatro redes. Por eso la RFT
habla de implicación mutua, implicación combinatoria y transformación de funciones, y no solo de simetría y
transitividad.
:::

:::puente
En el **laboratorio 04 · Transformación de funciones** se estudia a fondo la tercera propiedad: cómo algo puede asustar,
atraer o calmar sin contacto directo, según cómo se relacione con otras cosas.
:::

---

## 3 · Teoría y video (después de clase)

### De Sidman a la RFT

:::comparacion De Sidman a la RFT: los nombres
| Sidman (equivalencia) | RFT (marcos relacionales) | Qué cambia |
|---|---|---|
| Reflexividad (A = A) | — | La RFT no la usa como propiedad: no aporta para explicar el lenguaje |
| Simetría | Implicación mutua | Lo que vuelve puede ser otra relación ("más" → "menos") |
| Transitividad y equivalencia | Implicación combinatoria | La combinación puede dar otro tipo de relación ("opuesto" + "opuesto" → "igual") o ninguna precisa ("distinto" + "distinto") |
| Transferencia de funciones (la función se copia a toda la clase) | Transformación de funciones | La función cambia según la relación (da puntos → quita puntos) |
| Clase de equivalencia | Marco de coordinación | Es un marco entre varios |
| Explicación: un resultado básico del reforzamiento | Explicación: una operante generalizada, aprendida con múltiples ejemplares | Se puede enseñar, evaluar y modificar |
:::

:::linea-tiempo
- **1971–1982 · Sidman.** La equivalencia de estímulos: reflexividad, simetría y transitividad (lab 01).
- **Mediados de los 80 · Primeras formulaciones de la RFT.** Steven Hayes y colaboradores proponen que la equivalencia es
  un caso de algo más general: responder relacionalmente bajo claves. [verificar: año y referencia de la primera
  presentación]
- **1991 · Steele y Hayes.** Entrenan claves arbitrarias de "igual", "opuesto" y "distinto" y muestran que los
  participantes derivan relaciones distintas de la equivalencia, como "opuesto de opuesto es igual".
- **1995 · Dymond y Barnes.** Muestran la transformación de funciones según relaciones de "más que" y "menos que".
- **2001 · Hayes, Barnes-Holmes y Roche.** *Relational Frame Theory*: las tres propiedades (implicación mutua,
  implicación combinatoria y transformación de funciones) y las familias de marcos.
- **2004 · Whelan y Barnes-Holmes.** La transformación de funciones según marcos de "igual" y "opuesto": la función se
  invierte bajo oposición.
- **2007 · Berens y Hayes.** Enseñan a niños a responder según "más que" y "menos que" con entrenamiento de múltiples
  ejemplares: el marco de comparación se puede entrenar.
:::

:::teoria Las familias de marcos
La RFT agrupa las relaciones en familias según cómo se comportan sus tres propiedades. Estas son las más usadas en
clínica. Las cuatro primeras se vieron en el experimento; las demás tienen su propio laboratorio.

| Familia | Claves habituales | Implicación mutua | Implicación combinatoria | Lab |
|---|---|---|---|---|
| **Coordinación** | es, igual a, como, significa | A igual a B → B igual a A | A = B, B = C → A = C | 01, 02 |
| **Distinción** | distinto de, no es | A distinto de B → B distinto de A | A ≠ B, B ≠ C → no se sabe | 03 |
| **Oposición** | lo opuesto de, lo contrario de | A opuesto de B → B opuesto de A | Opuesto + opuesto → igual | 03 |
| **Comparación** | más que, menos que, mejor que, peor que | A más que B → B **menos** que A | A > B, B > C → A > C | 03 |
| **Jerarquía** | es parte de, es un tipo de, pertenece a | A contiene a B → B **es parte de** A | A contiene B, B contiene C → A contiene C | 08 |
| **Temporales y condicionales** | antes, después, si… entonces, porque | A antes que B → B **después** que A | A antes que B, B antes que C → A antes que C | 07 |
| **Deícticos** | yo / tú, aquí / allí, ahora / entonces | Dependen de la perspectiva de quien habla | — | 09 |

Una precisión frecuente: "1 es menor que 10" es **comparación**, no jerarquía. Jerarquía es pertenencia o inclusión:
"los gatos son un tipo de mamífero", "esta acción es parte de ser un buen padre".
:::

:::teoria Por qué importa que la función se transforme
En el lab 01 vimos un adelanto: una función (perder puntos) pasaba a toda la clase de equivalencia. En ese caso la
función se **copia**. Con otros marcos se **transforma**:

- Bajo **comparación**, cambia de intensidad: si GLIP da 10 y TAKU vale más, TAKU da más de 10.
- Bajo **oposición**, se invierte: si GLIP da puntos, su opuesto los quita.
- Bajo **distinción**, apenas dice algo: SORN no es GLIP, pero no sabemos qué da.

Este es el puente con la clínica: una persona puede sentir alivio, miedo o vergüenza ante algo que nunca le hizo nada,
según cómo esté relacionado con otras cosas. "Si fracaso en esto, soy peor que todos" lleva a una función que ningún
fracaso concreto produjo.
:::

:::idea-clave
Sidman describió qué pasa con "igual a". La RFT pregunta qué pasa con todas las demás relaciones, y responde con tres
propiedades que valen para cualquier marco: implicación mutua, implicación combinatoria y transformación de funciones.
:::

### Video

:::video Más allá de la equivalencia: las tres propiedades de un marco
**Duración:** 4 minutos aprox.
**Resumen:** qué pasa con las relaciones de no equivalencia, por qué la RFT cambió los nombres de Sidman, y cómo las
mismas tres figuras forman cuatro redes distintas.
:::

:::guion Guion para que Leo grabe (no se publica)
**Duración total:** 3:45 a 4:15. Tono: cercano y preciso. Formato: pantalla dividida, arriba la **animación de la clase
grabada en pantalla** (los pasos del modo presentación), abajo Leo a cámara. Lo que se reutiliza está marcado con
**[paso N]**.

**0:00 – 0:20 · Gancho**
"Si A es más grande que B, ¿B es más grande que A? Obvio que no. Y sin embargo, durante años, la forma en que el análisis
de conducta describía las relaciones derivadas decía: si A va con B, B va con A. Hoy vemos qué pasa cuando las relaciones
no son de igualdad."
*Visual: [paso 4] el cartel "¿Qué pasa con las relaciones de no equivalencia?".*

**0:20 – 1:00 · Lo que ya sabíamos**
"Con Sidman aprendimos tres palabras: simetría, transitividad, equivalencia. Funcionan perfecto con 'es igual a'. Si A es
igual a B, B es igual a A. Si A es igual a B y B a C, A es igual a C. En los dos primeros laboratorios, todo lo que
derivamos cabía ahí."
*Visual: [paso 3] las redes de los labs 01 y 02.*

**1:00 – 1:45 · Primer quiebre: la comparación**
"Tres figuras. La grande, la mediana, la pequeña. Dos frases: la mediana vale más que la grande; la pequeña vale más que
la mediana. Y ya sabes que la pequeña es la que más vale, aunque sea la más chica. Pero fíjate en lo que vuelve: la
grande vale **menos** que la mediana. No volvió lo mismo. Eso ya no es simetría."
*Visual: [pasos 6 y 8] las frases y la escalera.*

**1:45 – 2:25 · Segundo quiebre: la oposición**
"Otro juego, mismas figuras. La grande es lo opuesto de la mediana; la mediana es lo opuesto de la pequeña. ¿Cómo es la
grande respecto de la pequeña? Igual. Lo opuesto de lo opuesto es lo mismo. Dos relaciones de un tipo dieron una de otro
tipo. Eso ya no es transitividad."
*Visual: [paso 11] la red de oposición y la línea "igual".*

**2:25 – 3:05 · Los nombres nuevos**
"Por eso la Teoría del Marco Relacional propuso nombres más amplios. Implicación mutua: lo que vuelve se deriva de lo que
fue, aunque no sea igual. Implicación combinatoria: dos relaciones se combinan y dan una nueva, que puede ser de otro
tipo. Y una tercera que Sidman no tenía: transformación de funciones. Si la grande da puntos, su opuesto los quita."
*Visual: [paso 15] la tabla que se revela fila por fila.*

**3:05 – 3:45 · Por qué importa en consulta**
"Ahora escucha esto: 'hoy estoy mal, mañana voy a estar peor, y el mes que viene, peor que mañana'. Es la misma escalera
que con las figuras. Nada de eso pasó todavía, pero el malestar de ese futuro ya está aquí. No es solo lo que nos pasó lo
que duele: también es cómo lo relacionamos."
*Visual: [paso 17] la escalera de "hoy, mañana, el mes que viene".*

**3:45 – 4:05 · Cierre**
"Los mismos estímulos, cuatro redes. La red no está en las cosas: la pone la clave. En el laboratorio cuatro vemos a fondo
la tercera propiedad: cómo viajan las funciones."
*Visual: [paso 14] la cuadrícula de cuatro redes.*
:::

### Glosario

:::glosario
- **Marco relacional:** patrón aprendido de responder relacionalmente bajo una clave, con implicación mutua, implicación
  combinatoria y transformación de funciones.
- **Implicación mutua (vinculación mutua):** si A se relaciona con B, B se relaciona con A de una forma que se deriva de
  la primera. Incluye la simetría como caso particular.
- **Implicación combinatoria (vinculación combinatoria):** dos o más relaciones se combinan y producen una nueva. Incluye
  la transitividad y la equivalencia como casos particulares.
- **Transformación de funciones:** las funciones de un estímulo cambian las de otro según el tipo de relación que los une.
- **Transferencia de funciones:** el caso en que la función pasa sin cambios, como en una clase de equivalencia.
- **Responder relacional arbitrariamente aplicable (RRAA):** relacionar estímulos según una clave contextual, sin depender
  de sus propiedades físicas.
- **Responder relacional no arbitrario:** relacionar estímulos por sus propiedades físicas (tamaño, color, forma).
- **Marco de coordinación:** "igual a", "es", "como".
- **Marco de distinción:** "distinto de", "no es". La combinación suele quedar indeterminada.
- **Marco de oposición:** "lo opuesto de", "lo contrario de". Opuesto de opuesto es igual.
- **Marco de comparación:** "más que", "menos que", "mejor que", "peor que". La implicación mutua invierte la dirección.
- **Marco jerárquico:** "es parte de", "es un tipo de". Se estudia en el lab 08.
- **Marcos temporales y condicionales:** "antes / después", "si… entonces". Se estudian en el lab 07.
- **Marcos deícticos:** "yo / tú", "aquí / allí", "ahora / entonces". Se estudian en el lab 09.
- **Clave relacional (Crel):** el estímulo que indica qué relación derivar (lab 02).
:::

---

## 4 · Práctica (después de clase)

### Preguntas de repaso

:::pregunta 1
Se enseña: "A es más rápido que B". La persona responde que B es más lento que A. ¿Qué propiedad se observa?

- a) Simetría
- b) Implicación mutua
- c) Implicación combinatoria
- d) Transformación de funciones

**Respuesta: b) Implicación mutua.**
Se deriva la relación en dirección inversa, pero no es la misma relación: "más rápido" vuelve como "más lento". Por eso
no es simetría en sentido estricto. La simetría de Sidman sería "B es más rápido que A", que es falso.
:::

:::pregunta 2
"Frío es lo opuesto de caliente. Caliente es lo opuesto de helado." ¿Qué relación se deriva entre frío y helado?

- a) Frío es lo opuesto de helado.
- b) Frío es igual (o parecido) a helado.
- c) No se puede saber.
- d) Frío es más que helado.

**Respuesta: b).**
Bajo oposición, dos relaciones de "opuesto" combinadas dan coordinación: lo opuesto de lo opuesto es lo mismo. Es
implicación combinatoria, pero el resultado es de otro tipo que las relaciones de partida. Por eso no se llama
transitividad.
:::

:::pregunta 3
"Ana es distinta de Bea. Bea es distinta de Carla." ¿Qué se puede derivar entre Ana y Carla?

- a) Son distintas.
- b) Son iguales.
- c) Nada preciso: pueden ser parecidas o no.
- d) Ana es lo opuesto de Carla.

**Respuesta: c).**
En el marco de distinción, la implicación mutua sí funciona (Bea es distinta de Ana), pero la combinatoria queda
indeterminada. Responder "son distintas" es completar la red por costumbre: la información no alcanza.
:::

:::pregunta 4
¿Por qué la RFT dejó de usar "simetría" y "transitividad" como nombres generales?

**Respuesta comentada:**
Porque esos nombres describen bien una sola relación, la de igualdad, donde lo que vuelve es lo mismo y lo que se
encadena es lo mismo. Con relaciones de no equivalencia no funcionan: lo que vuelve puede ser otra relación ("más" →
"menos") y la combinación puede dar otro tipo de relación ("opuesto" + "opuesto" → "igual") o ninguna precisa. La RFT
propone "implicación mutua" e "implicación combinatoria" para cubrir todos los casos, y deja la simetría y la
transitividad como casos particulares de la coordinación.
:::

:::pregunta 5
"Una moneda de 5 vale más que una de 1, aunque la de 1 sea más grande." Esto es un ejemplo de:

- a) Responder relacional no arbitrario.
- b) Responder relacional arbitrariamente aplicable.
- c) Generalización de estímulos.
- d) Discriminación simple.

**Respuesta: b).** [verificar: adaptar a monedas reales del país]
El valor no está en el tamaño ni en ninguna propiedad física: lo establece la comunidad verbal y se controla por claves
("vale más que"). Si la relación dependiera del tamaño, sería no arbitraria.
:::

:::pregunta 6
GLIP da 10 puntos. "SORN es lo opuesto de GLIP" y "TAKU es lo opuesto de SORN". ¿Qué se espera de TAKU, y qué propiedades
están en juego?

**Respuesta comentada:**
Que TAKU dé puntos, como GLIP. Hay dos propiedades: la implicación combinatoria (opuesto de opuesto → TAKU igual a GLIP) y
la transformación de funciones (la función de dar puntos pasa a TAKU según esa relación de igualdad, y a SORN invertida).
Nadie dijo nada sobre los puntos de TAKU ni de SORN.
:::

:::pregunta 7
¿Cuál de estas frases expresa una relación **jerárquica**?

- a) "Diez es más que uno."
- b) "La honestidad es parte de ser un buen padre."
- c) "Antes de la reunión, desayuné."
- d) "Mi hermano es lo contrario de mí."

**Respuesta: b).**
Jerarquía es pertenencia o inclusión: algo es parte de algo o un tipo de algo. a) es comparación, c) es temporal y d) es
oposición. La confusión más frecuente es llamar jerarquía a la comparación de magnitudes.
:::

:::pregunta 8
Verdadero o falso: "Para que haya un marco relacional basta con que la persona derive la relación en dirección inversa".

**Respuesta: falso.**
Un marco relacional se define por las tres propiedades a la vez: implicación mutua, implicación combinatoria y
transformación de funciones. Derivar en dirección inversa es solo la implicación mutua. En la investigación, se habla de
un marco cuando el patrón aparece con estímulos nuevos y bajo control de la clave, no en un ensayo aislado.
:::

### Ejercicios aplicados

:::ejercicio 1 · Una tríada, cuatro marcos
Usa tres estímulos inventados: X, Y y Z. Para cada marco, escribe dos frases entrenadas (X con Y, Y con Z) y deriva: la
implicación mutua de cada frase, la relación entre X y Z, y qué pasa con la función si "X da alegría".

1. Coordinación ("es igual a")
2. Comparación ("es más grande que")
3. Oposición ("es lo opuesto de")
4. Distinción ("es distinto de")

**Solución:**
1. **Coordinación:** Y = X, Z = Y · X = Z · Y y Z dan alegría.
2. **Comparación:** Y es más pequeño que X, Z más pequeño que Y · X es más grande que Z · Y y Z dan **menos** alegría que X
   (si la alegría depende del tamaño en ese contexto).
3. **Oposición:** Y opuesto de X, Z opuesto de Y · X igual a Z · Y da tristeza (lo opuesto), Z da alegría.
4. **Distinción:** Y distinto de X, Z distinto de Y · X y Z: no se sabe · de Y solo sabemos que no es como X; de Z, nada.

La comparación de la función es la parte más abierta: depende del contexto funcional (lab 05). Lo importante es ver que
**la misma función de partida da resultados distintos según el marco**.
:::

:::ejercicio 2 · Escucha los marcos en consulta
Lee este fragmento:

> "Mi hermana siempre fue la inteligente, yo la simpática. Como si fuera una cosa o la otra. Ahora que ella terminó el
> doctorado, siento que yo soy cada vez menos. Y si no hago algo grande este año, el año que viene va a ser peor."

1. Encuentra al menos tres marcos distintos y su clave.
2. ¿Qué relación se deriva entre "yo" e "inteligente", aunque la persona no lo diga?
3. ¿Qué función se transforma y hacia dónde?

**Solución comentada:**
1. **Oposición:** "la inteligente / la simpática", "una cosa o la otra". **Comparación:** "soy cada vez menos", "va a ser
   peor". **Temporal y condicional:** "si no hago algo grande este año, el año que viene…".
2. Si "inteligente" y "simpática" están en oposición, y "yo" está coordinada con "simpática", se deriva **"yo es lo
   opuesto de inteligente"**: implicación combinatoria que nadie dijo en voz alta.
3. El logro de la hermana (función apetitiva) se transforma, por la comparación, en una función aversiva para ella ("soy
   cada vez menos"). Y el malestar de un año futuro que no pasó llega al presente por el marco temporal y comparativo.
:::

---

## 5 · En sesión clínica y lecturas (después de clase)

:::teoria
En el experimento, las mismas tres figuras formaron cuatro redes. En consulta pasa lo mismo con las palabras de una
persona: "yo", "mi hermana", "hoy", "mañana" pueden quedar en comparación, en oposición o en distinción, y cada marco
lleva las funciones a un lugar distinto. Escuchar **qué marco** está usando la persona es tan importante como escuchar el
contenido.

Estas viñetas son ilustrativas: no corresponden a personas reales.
:::

:::vineta-clinica 1 · «Todos son mejores que yo»
**Situación.** Martín, de 26 años, entra a un trabajo nuevo. En la segunda semana dice: "todos son mejores que yo". Cuando
el terapeuta pregunta en qué, responde: "en todo". Dejó de preguntar dudas en las reuniones.

**Lo que se ve desde los marcos.** Es un marco de **comparación** sin dimensión fija: "mejor" se aplica a cualquier cosa
(arbitrariamente aplicable). Por implicación mutua, Martín queda "peor que todos", y por combinatoria, cada persona nueva
entra en la escalera por encima de él. La función se transforma: preguntar una duda sería mostrar que está "abajo", así
que deja de hacerlo.

**Implicaciones para la intervención.**
- Hacer visible el marco: "¿mejores en qué, exactamente?". Especificar la dimensión convierte una comparación arbitraria
  en algo que se puede contrastar con la experiencia.
- Usar la **distinción** a favor: "¿qué hace distinto a Juan cuando pregunta una duda?". Las diapositivas de Leo proponen
  marcos de distinción y comparación para identificar cambios ("¿qué es diferente después de…?").
- No discutir si es "mejor o peor": eso mantiene el marco de comparación activo.
:::

:::vineta-clinica 2 · «Si no es perfecto, es un desastre»
**Situación.** Paula, de 38 años, arquitecta, tarda semanas en entregar proyectos que ya están listos. Dice: "si no está
perfecto, es un desastre, y entregar un desastre es lo peor que me puede pasar".

**Lo que se ve desde los marcos.** "Perfecto" y "desastre" están en **oposición**, sin nada en el medio. Con solo dos polos,
cualquier cosa que no sea "perfecta" se trata como lo opuesto de perfecto y, por implicación combinatoria, queda
coordinada con "desastre". Un proyecto "bastante bueno" no tiene lugar en la red: cae del lado del desastre y
adquiere su función aversiva.

**Implicaciones para la intervención.**
- Explorar con la persona otros marcos para la misma experiencia: la **comparación** ("¿más o menos terminado que la
  semana pasada?") introduce grados donde la oposición solo tenía dos polos.
- Revisar las consecuencias de esperar a que esté "perfecto" (paso 1 de los tres pasos de ACT-RFT en las diapositivas de
  Leo): ¿qué le cuesta a Paula ese patrón?
- Anticipa el lab 06 (coherencia): la red se mantiene porque "encaja", aunque no le sirva.
:::

:::vineta-clinica 3 · Usar los marcos a favor: preguntas del terapeuta
**Situación.** Jorge, de 50 años, consulta por consumo de alcohol. Dice que "no le hace nada". El terapeuta no discute:
pregunta. "¿Qué es distinto en tus mañanas después de beber?" (distinción). "¿Te sientes más o menos cerca de tus hijos
esa semana?" (comparación). "Y si sigues así un año, ¿qué pasa?" (condicional y temporal).

**Lo que se ve desde los marcos.** Cada pregunta invita a Jorge a relacionar su conducta con sus consecuencias bajo un
marco distinto. No se le da una regla ("el alcohol te hace mal"): se le ayuda a derivar las relaciones él mismo, y por eso
las funciones que se transforman son suyas.

**Implicaciones para la intervención.**
- Elegir el marco de la pregunta según lo que se quiere que la persona note: distinción para los cambios, comparación
  para los grados, condicional y temporal para las consecuencias a largo plazo.
- Es el enfoque de Villatte, Villatte y Hayes (2016), que las diapositivas de Leo usan en los tres pasos hacia la
  flexibilidad.
:::

:::advertencia Límites del modelo
- Las familias de marcos son una clasificación útil, no una lista cerrada. Las relaciones de la vida real casi siempre
  combinan varias familias en una misma frase ("si fracaso, seré peor que todos").
- Los resultados del experimento en clase dependen de que la clase entienda las palabras clave. En la investigación, los
  marcos se estudian con claves arbitrarias entrenadas y criterios estrictos; aquí usamos claves conocidas porque el
  objetivo es mostrar el fenómeno, no medirlo.
- En consulta no se "diagnostica" un marco. Se escucha qué relaciones controlan la conducta de la persona en ese
  contexto, y se contrasta con su historia y con lo que hace.
:::

:::reflexion
Piensa en una comparación que hagas de ti con alguien cercano. ¿En qué dimensión es, exactamente? ¿Qué cambiaría si la
formularas como una distinción ("hacemos cosas distintas") en lugar de una comparación ("soy menos que")?
:::

:::puente
- **Lab 04 · Transformación de funciones:** la tercera propiedad, a fondo.
- **Lab 05 · Contexto relacional y funcional:** qué selecciona la relación (Crel) y qué selecciona la función que viaja
  (Cfunc).
- **Lab 07 · Reglas** (marcos temporales y condicionales), **lab 08 · Valores y jerarquía** y **lab 09 · La fábrica del
  yo** (marcos deícticos): las familias que hoy solo vimos en el mapa.
:::

### Lecturas y referencias

:::referencias
**Para empezar**

- Törneke, N. (2010). *Learning RFT: An introduction to relational frame theory and its clinical application*. New
  Harbinger. [verificar: existe traducción al español; comprobar editorial y año]
- Villatte, M., Villatte, J. L., & Hayes, S. C. (2016). *Mastering the clinical conversation: Language as intervention*.
  Guilford Press. [verificar: traducción al español citada en las diapositivas de Leo como *Dominando la conversación
  clínica*, 2020; comprobar editorial]
- Gómez-Martín, S., López-Ríos, F., & Mesa-Manjón, H. (2007). Teoría de los marcos relacionales: Algunas implicaciones
  para la psicopatología y la psicoterapia. *International Journal of Clinical and Health Psychology, 7*(2), 491–507.
  [verificar páginas]

**Los estudios clásicos**

- Steele, D., & Hayes, S. C. (1991). Stimulus equivalence and arbitrarily applicable relational responding. *Journal of
  the Experimental Analysis of Behavior, 56*(3), 519–555.
- Dymond, S., & Barnes, D. (1995). A transformation of self-discrimination response functions in accordance with the
  arbitrarily applicable relations of sameness, more than, and less than. *Journal of the Experimental Analysis of
  Behavior, 64*(2), 163–184.
- Whelan, R., & Barnes-Holmes, D. (2004). The transformation of consequential functions in accordance with the
  relational frames of same and opposite. *Journal of the Experimental Analysis of Behavior, 82*(2), 177–195.
- Berens, N. M., & Hayes, S. C. (2007). Arbitrarily applicable comparative relations: Experimental evidence for a
  relational operant. *Journal of Applied Behavior Analysis, 40*(1), 45–71.

**Para profundizar**

- Hayes, S. C., Barnes-Holmes, D., & Roche, B. (Eds.). (2001). *Relational frame theory: A post-Skinnerian account of
  human language and cognition*. Kluwer Academic/Plenum.
- Hughes, S., & Barnes-Holmes, D. (2016). Relational frame theory: The basic account. En R. D. Zettle, S. C. Hayes, D.
  Barnes-Holmes, & A. Biglan (Eds.), *The Wiley handbook of contextual behavioral science* (pp. 129–178). Wiley-Blackwell.
  [verificar páginas]
- Dymond, S., Roche, B., Forsyth, J. P., Whelan, R., & Rhoden, J. (2007). Transformation of avoidance response functions
  in accordance with same and opposite relational frames. *Journal of the Experimental Analysis of Behavior, 88*(2),
  249–262.

**Marcos y clínica**

- Törneke, N., Luciano, C., Barnes-Holmes, Y., & Bond, F. W. (2016). RFT for clinical practice: Three core strategies in
  understanding and treating human suffering. En R. D. Zettle, S. C. Hayes, D. Barnes-Holmes, & A. Biglan (Eds.), *The
  Wiley handbook of contextual behavioral science* (pp. 254–272). Wiley-Blackwell. [verificar: año (las diapositivas de
  Leo citan 2015 y 2016) y páginas]
- Hayes, S. C., Strosahl, K. D., & Wilson, K. G. (2012). *Acceptance and commitment therapy: The process and practice of
  mindful change* (2nd ed.). Guilford Press.
:::
