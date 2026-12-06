# Laboratorio 02 · La clave relacional «es»

> **Estado:** borrador de contenido para revisión de Leo. Usa el mismo formato y los mismos bloques que el
> laboratorio 01 (ver [`01-equivalencia.md`](01-equivalencia.md) → "Bloques de contenido usados").
>
> **Fuente del experimento:** `RFT-Web-Leo/Laboratorio/laboratorio-crel-es.html` (+ `js/crel-es.js`).
> El experimento se **rediseña**; los fallos del original están en las notas de desarrollo de la página 1.
>
> **Todo es inventado:** el niño de la animación, su papá, las palabras sin sentido, los símbolos y los consultantes de
> las viñetas. No se usan grabaciones ni imágenes de personas reales.
>
> Las marcas **[verificar]** señalan datos que Leo debe comprobar antes de publicar.

---

## Bloques de contenido usados

Son los mismos del laboratorio 01. Este laboratorio agrega un uso nuevo de un bloque que ya existe:

| Bloque | Uso nuevo en este lab | Dónde aparece |
|---|---|---|
| `fase` | Algunos pasos son una **animación narrada** (el niño que aprende «es»), no un ensayo. La tarjeta lo indica con "Qué se ve" y "Cuántos clics" | Página 1 |
| `guion` | El guion del video marca qué partes **reutilizan la animación de clase** | Página 3 |

---

## Portada del laboratorio

# La clave relacional «es»

**Una palabra pequeña que le dice a tu cabeza cómo relacionar dos cosas.**

:::ficha
- **Duración en clase:** 35 minutos aprox. (experimento: 20 min · "Qué acaba de pasar": 15 min)
- **Duración después de clase:** 60 minutos aprox. (teoría y video: 25 min · práctica: 20 min · sesión clínica y lecturas: 15 a 20 min)
- **Requisitos:** laboratorio 01 · Equivalencia de estímulos.
- **Necesitas:** un computador o un teléfono. Como en el lab 01, conviene hacer el experimento sin ayuda y sin tomar notas.
:::

:::objetivos
Al terminar este laboratorio podrás:

1. Definir qué es una **clave relacional** (Crel) y distinguirla de los estímulos que se relacionan.
2. Explicar cómo una palabra o un símbolo sin significado llega a funcionar como clave, a partir del **entrenamiento con múltiples ejemplares**.
3. Reconocer en una frase con «es» las relaciones que se derivan sin enseñarlas: en las dos direcciones, combinadas con otras y con las funciones de lo que se relaciona.
4. Distinguir el **responder relacional no arbitrario** (por parecido físico) del **arbitrariamente aplicable** (por una clave).
5. Identificar en el habla de un consultante cómo una frase del tipo «soy X» relaciona el yo con todo lo que X significa.
:::

:::conceptos
Clave relacional · Crel · Marco de coordinación · Responder relacional arbitrariamente aplicable · Entrenamiento con
múltiples ejemplares · Implicación mutua · Implicación combinatoria · Transformación de funciones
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
Leo proyecta el experimento y lo conduce. Tiene tres partes. Primero, una animación: cómo un niño aprende a usar la
palabra «es». Después, la clase aprende un **símbolo nuevo** que hoy no significa nada y lo pone a prueba con palabras que
nunca vio. Al final, el mismo experimento con otro símbolo que nadie enseñó, para comparar.

La clase responde en voz alta y Leo marca la respuesta que dice la mayoría.
:::

### Estímulos

Hay tres tipos de estímulos:

1. **Objetos conocidos:** dibujos simples de cosas que todos conocen (perro, pelota, zapato, manzana, árbol). Aquí sí
   queremos que tengan historia: sirven para que la clase aprenda el símbolo nuevo con relaciones que ya conoce.
2. **Palabras sin sentido:** DAX, ZEMO y LUFI. No son palabras del español y no se parecen a ninguna. Son las "cosas
   nunca vistas" del experimento.
3. **Símbolos:** ◈ (el que se entrena como clave) y ⧉ (el de contraste, que nunca se entrena). Ninguno de los dos debe
   parecerse a un signo conocido (=, ≈, →, +).

| Papel | Versión de clase | Versión del alumno |
|---|---|---|
| Símbolo que se entrena | ◈ | ⟐ |
| Símbolo de contraste | ⧉ | ⧈ |
| Palabra nueva 1 (se coordina con un objeto) | DAX = manzana | KORB = pan |
| Palabra nueva 2 (se coordina con la 1) | ZEMO | NAFI |
| Palabra nueva 3 (contraste) | LUFI = perro | TEBU = gato |
| Objetos para entrenar el símbolo | perro, pelota, zapato, manzana, árbol | gato, silla, llave, pan, flor |

Los símbolos y los dibujos del prototipo son provisionales: los definitivos se definen en Claude Design (ver "Lenguaje
visual de los experimentos" en TAREAS.md). Los dibujos son ilustraciones propias, no emojis ni fotos.

### Cómo funciona: ver, aprender, probar y comparar

1. **Ver (animación):** un niño inventado aprende «es» con muchos ejemplos en las dos direcciones. Después aprende una
   palabra nueva en **una sola** dirección, y la usa en la otra sin que se la enseñen.
2. **Aprender (con retroalimentación):** la clase aprende el símbolo ◈ con frases verdaderas y falsas entre palabras y
   dibujos conocidos. Nadie dice qué significa ◈.
3. **Probar (sin retroalimentación):** se presenta una sola frase con ◈ y una palabra sin sentido ("DAX ◈ manzana") y se
   pregunta por relaciones que nunca se mostraron. No se dice si la respuesta es correcta hasta terminar la ronda.
4. **Comparar:** lo mismo con ⧉, que nunca se entrenó.
5. **Revelar:** ◈ no significaba nada hace cinco minutos. Ahora controla cómo relaciona la clase. Eso es una clave
   relacional.

### Dos versiones: la de clase y la del alumno

Como en el lab 01, el mismo experimento tiene dos versiones con el mismo motor:

- **Modo presentación** (`/itaca/docente/lab-02`, zona docente): Leo lo proyecta y lo conduce. Es lo que se describe en
  esta página.
- **Versión del alumno** (`/itaca/02-clave-es/experimento`, dentro de la página 1 del laboratorio, con la clave de alumnos): después de la clase, cada alumno lo repite a su
  ritmo con **otros estímulos** (columna "Versión del alumno" de la tabla de arriba). La animación del niño es la misma,
  pero con subtítulos en lugar de la voz de Leo.

Cambios de la versión del alumno: textos en segunda persona del singular, carteles "Antes de seguir, piénsalo" en lugar
de "Pregunta a la clase", sin índice ni notas, botón **Siguiente**, botón para empezar de nuevo al final. Pensada también
para el teléfono.

### Modo presentación

Las mismas teclas que en el lab 01:

| Tecla | Qué hace |
|---|---|
| → · espacio · Av Pág · Enter | Avanzar (siguiente escena de la animación, siguiente ensayo, siguiente paso) |
| ← · Re Pág | Volver al paso anterior (se olvidan sus respuestas) |
| 1 · 2 · 3 | Elegir la opción que dice la clase |
| F | Pantalla completa |
| I | Índice: saltar a cualquiera de los 16 pasos |
| N | Notas para Leo del paso actual |
| R | Empezar de nuevo |
| Esc | Cerrar el índice o las notas |

### Los 16 pasos

| # | Parte | Paso |
|---|---|---|
| 1 | Inicio | Portada |
| 2 | Inicio | Pregunta a la clase: ¿qué sabes de un DAX? |
| 3 | Cómo se aprende «es» | Animación: muchos ejemplos, dos direcciones |
| 4 | Cómo se aprende «es» | Animación: una palabra nueva, una sola dirección |
| 5 | Cómo se aprende «es» | Pregunta a la clase: ¿podrá decirla? |
| 6 | Cómo se aprende «es» | Animación: la prueba al revés |
| 7 | Un símbolo nuevo | Presentar ◈ |
| 8 | Un símbolo nuevo | Aprender ◈ (verdadero o falso) |
| 9 | Un símbolo nuevo | Pregunta a la clase: DAX ◈ manzana |
| 10 | Un símbolo nuevo | Ronda de prueba con ◈ |
| 11 | Un símbolo nuevo | Resultados con ◈ |
| 12 | Contraste | Ronda de prueba con ⧉ |
| 13 | Contraste | ◈ y ⧉ lado a lado |
| 14 | Cierre | ◈ es una clave relacional |
| 15 | Cierre | «Soy un fracaso» |
| 16 | Cierre | Adelanto: ¿y si ◈ significara lo opuesto? |

### Inicio

:::fase Paso 1 · Portada
**Qué se ve:** el título, la palabra «es» grande y, alrededor, algunos de los dibujos y palabras del experimento.
**Nota para Leo:** recordar el lab 01 en una frase ("la semana pasada vimos que aprendemos más de lo que nos enseñan").
Hoy la pregunta es: **¿qué le dice a nuestra conducta cómo relacionar?**
:::

:::consigna
**La clave relacional «es»**

Hoy vamos a aprender un símbolo que no significa nada. Y vamos a ver qué pasa cuando empieza a significar algo.
:::

:::fase Paso 2 · Pregunta a la clase: ¿qué sabes de un DAX?
**Qué se ve:** "Un DAX es una manzana." y debajo: "¿Qué sabes de un DAX?". Ningún dibujo de DAX: nadie lo ha visto.
**Nota para Leo:** recoger respuestas en voz alta durante un minuto ("se come", "es una fruta", "crece en un árbol",
"puede ser roja"). Que alguien diga "no sé nada, nunca lo vi" también sirve. Cada clic muestra una respuesta típica
alrededor de la palabra DAX; no hay que mostrarlas todas. No se explica nada todavía: se vuelve a esta pregunta en el
paso 14.
:::

:::consigna
**Un DAX es una manzana.**

¿Qué saben de un DAX?
:::

### Parte 1 · Cómo se aprende «es»

:::fase Paso 3 · Animación: muchos ejemplos, dos direcciones
**Qué se ve:** una animación con dibujos simples. Un niño pequeño (Nico, inventado) y su papá en una sala con juguetes.
Cada clic avanza una escena. Son cuatro objetos (pelota, perro, zapato, manzana) y, con cada uno, las dos direcciones:
- **De la palabra al objeto:** el papá dice "¿Dónde está la **pelota**?" y Nico señala la pelota. El papá: "¡Sí! Esa **es**
  la pelota".
- **Del objeto a la palabra:** el papá muestra el perro y pregunta "¿Qué **es** esto?". Nico dice "¡Perro!". El papá: "¡Muy
  bien, **es** un perro!".
El orden se alterna (no siempre primero una dirección). En la esquina, un contador: "Ejemplos: 1, 2, 3…". Al final, una
pantalla con todos los ejemplos en miniatura y la frase "Y así, miles de veces".
**Cuántos clics:** 8 escenas (4 objetos × 2 direcciones) + 1 de cierre.
**Nota para Leo:** narrar en voz alta. Insistir en que esto no ocurre una vez: un niño escucha y usa «es» miles de veces
antes de los tres años. Aquí la animación lo comprime en un minuto. Lo importante: el niño **siempre** aprende las dos
direcciones, con muchos objetos distintos.
:::

:::consigna
**Así se aprende «es»**

Con muchos objetos. En las dos direcciones. Miles de veces.
:::

:::fase Paso 4 · Animación: una palabra nueva, una sola dirección
**Qué se ve:** el papá y Nico en el parque. Hay un árbol. El papá pregunta "¿Dónde está el **árbol**?" y le señala el árbol
para que Nico lo señale. Se repite en tres escenas distintas (otro árbol, un árbol en un libro, un árbol de juguete). En
ninguna escena el papá pregunta "¿Qué es esto?" frente a un árbol.
Una franja abajo resume: "Aprendió: oye «árbol» → señala el árbol. **No** aprendió: ve un árbol → dice «árbol»".
**Cuántos clics:** 3 escenas + 1 de resumen.
**Nota para Leo:** este es el arreglo principal respecto del laboratorio original: la palabra nueva se enseña en una sola
dirección, para que la otra se pueda probar.
:::

:::fase Paso 5 · Pregunta a la clase: ¿podrá decirla?
**Qué se ve:** un cartel con el diagrama: «árbol» → (dibujo de árbol), flecha sólida con "enseñado"; (dibujo de árbol) →
«?», flecha punteada con "nunca enseñado". Abajo: "Si el papá le muestra un árbol y le pregunta qué es, ¿qué dirá Nico?".
**Nota para Leo:** dejar que la clase prediga. Casi todos dirán "árbol". Preguntar: "¿y por qué están tan seguros, si
nunca se lo enseñaron así?".
:::

:::consigna
**Pregunta a la clase**

A Nico le enseñaron a señalar el árbol cuando oye «árbol». Nunca le preguntaron "¿qué es esto?" frente a un árbol.

Si ahora le muestran un árbol, ¿qué dirá?
:::

:::fase Paso 6 · Animación: la prueba al revés
**Qué se ve:** otro día, en otro lugar. El papá señala un árbol: "Nico, ¿qué es esto?". Nico: "¡Árbol!". El papá esta vez
**no** dice nada (es una prueba): solo una sonrisa. Después, la flecha punteada del paso 5 se vuelve sólida y naranja, con
la etiqueta "derivada".
**Cuántos clics:** 2.
**Nota para Leo:** nombrar lo que pasó: Nico respondió en una dirección que nunca se le enseñó. Es la simetría del lab 01,
pero ahora con una palabra. Y aclarar: un niño de un año que **todavía no** tiene esta historia de muchos ejemplos no lo
hace. Lo hace porque antes aprendió «es» con muchos objetos en las dos direcciones. [verificar: edad aproximada en
Lipkens et al., 1993 y Luciano et al., 2007]
:::

:::consigna
**Nadie se lo enseñó así**

Nico aprendió a ir de la palabra al árbol. Y respondió del árbol a la palabra.

Lo pudo hacer porque antes aprendió muchos «es» en las dos direcciones.
:::

### Parte 2 · Un símbolo nuevo

:::fase Paso 7 · Presentar ◈
**Qué se ve:** el símbolo ◈ solo, grande, en el centro. Texto: "Este símbolo no significa nada. Todavía."
**Nota para Leo:** "Ustedes ya aprendieron «es» hace muchos años. Vamos a hacer lo mismo que con Nico, pero con un
símbolo nuevo y en dos minutos". No decir qué va a significar.
:::

:::consigna
**◈**

Este símbolo no significa nada. Todavía.
:::

:::fase Paso 8 · Aprender ◈ (verdadero o falso)
**Qué se hace:** en cada ensayo aparece una frase con ◈ entre una palabra y un dibujo conocidos, y dos botones:
**Verdadero** (1) y **Falso** (2). La clase dice cuál y Leo marca.
**Ensayos (6):**

| # | Frase | Respuesta |
|---|---|---|
| 1 | perro ◈ (dibujo de perro) | Verdadero |
| 2 | pelota ◈ (dibujo de zapato) | Falso |
| 3 | (dibujo de manzana) ◈ manzana | Verdadero |
| 4 | árbol ◈ (dibujo de perro) | Falso |
| 5 | zapato ◈ (dibujo de zapato) | Verdadero |
| 6 | (dibujo de pelota) ◈ perro | Falso |

En orden aleatorio, sin dos verdaderos ni dos falsos más de dos veces seguidas. La mitad de las frases va de la palabra al
dibujo y la otra mitad del dibujo a la palabra: así ◈ se aprende **en las dos direcciones**, como «es» en la animación.
**Retroalimentación:** "¡Correcto!" o "No. Era verdadero / falso". Sin reintento.
**Para avanzar:** acertar una ronda completa de 6. Si hay errores, se repite la ronda en otro orden.
**Nota para Leo:** casi siempre la clase acierta todo en la primera ronda, y eso es parte del hallazgo (se comenta en el
paso 14).
:::

:::consigna
**Aprendan ◈**

¿Esta frase es verdadera o falsa?
:::

:::fase Paso 9 · Pregunta a la clase: DAX ◈ manzana
**Qué se ve:** "DAX ◈ (dibujo de manzana)". Debajo: "¿Qué pueden decir ahora de un DAX?".
**Nota para Leo:** dejar unos segundos y no recoger respuestas: es solo para anticipar. La ronda siguiente les pregunta
cosas concretas.
:::

:::consigna
**Una sola frase nueva**

DAX ◈ manzana

¿Qué pueden decir ahora de un DAX?
:::

:::fase Paso 10 · Ronda de prueba con ◈
**Qué se hace:** arriba, fija toda la ronda, la frase "DAX ◈ (dibujo de manzana)". Cada ensayo agrega una pregunta y tres
opciones. La clase elige y Leo marca 1, 2 o 3.
**Ensayos (4):**

| # | Pregunta | Opciones | Respuesta consistente con ◈ | Qué prueba |
|---|---|---|---|---|
| 1 | manzana ◈ DAX | Verdadero · Falso · No se puede saber | Verdadero | Implicación mutua (la frase al revés) |
| 2 | Se agrega: "ZEMO ◈ DAX". ¿ZEMO ◈ manzana? | Verdadero · Falso · No se puede saber | Verdadero | Implicación combinatoria (dos frases combinadas) |
| 3 | DAX ◈ perro | Verdadero · Falso · No se puede saber | Falso | Combinatoria con lo que ya saben (una manzana no es un perro) |
| 4 | ¿Un DAX se puede comer? | Sí · No · No se puede saber | Sí | Transformación de funciones (lo que vale para manzana vale para DAX) |

Siempre en este orden (el 2 introduce ZEMO). La posición de "No se puede saber" es siempre la tercera; la de las otras dos
opciones cambia.
**Retroalimentación:** ninguna durante la ronda. No se reintenta.
**Nota para Leo:** antes de empezar, decir: "aquí no hay respuestas correctas ni incorrectas: digan lo que les parezca".
:::

:::consigna
**Ronda de prueba**

DAX ◈ manzana

Respondan lo que les parezca. Al final veremos qué pasó.
:::

:::fase Paso 11 · Resultados con ◈
**Qué se ve:** la lista de las 4 respuestas de la clase, cada una con su tipo. Después, una red que se enciende por clics:
1. Línea sólida azul: DAX ◈ manzana ("la única frase que les dimos").
2. Flecha naranja de vuelta: manzana ◈ DAX ("implicación mutua").
3. ZEMO se suma: ZEMO ◈ DAX (sólida) y ZEMO ◈ manzana (naranja, "implicación combinatoria").
4. Línea roja cortada entre DAX y perro ("no es").
5. Alrededor de manzana aparecen sus funciones ("se come", "es una fruta", "crece en árboles") y se copian, una por una,
   alrededor de DAX y de ZEMO ("transformación de funciones").
**Nota para Leo:** "Les dimos dos frases. Y de cada una sacaron varias cosas que nadie les dijo". Si la clase eligió "No se
puede saber" en alguna, también vale: comentarlo en la página 2 (bloque `resultado`).
:::

:::cifra
**2 frases con ◈ → todo lo que saben de las manzanas, ahora vale para DAX y para ZEMO**
:::

### Parte 3 · Contraste

:::fase Paso 12 · Ronda de prueba con ⧉
**Qué se ve:** "Ahora otro símbolo". Arriba, fija: "LUFI ⧉ (dibujo de perro)". ⧉ **nunca** se entrenó.
**Ensayos (2):**

| # | Pregunta | Opciones |
|---|---|---|
| 1 | perro ⧉ LUFI | Verdadero · Falso · No se puede saber |
| 2 | ¿Un LUFI ladra? | Sí · No · No se puede saber |

**Retroalimentación:** ninguna. Sin reintento.
**Nota para Leo:** hacer la misma pregunta que antes, con el mismo tono. No decir nada sobre ⧉.
:::

:::consigna
**Otro símbolo**

LUFI ⧉ perro

Respondan lo que les parezca.
:::

:::fase Paso 13 · ◈ y ⧉ lado a lado
**Qué se ve:** dos columnas. Izquierda: "DAX ◈ manzana" con las respuestas de la clase (verdadero, sí se come). Derecha:
"LUFI ⧉ perro" con las respuestas de la clase. Debajo de cada columna, la red: la de ◈ con sus flechas naranjas; la de ⧉
con una sola línea gris y un "?".
**Nota para Leo:** dos resultados posibles, los dos sirven:
- **La clase eligió "No se puede saber" con ⧉:** la diferencia entre las dos columnas es solo la historia con el símbolo.
  Los estímulos eran del mismo tipo; lo único distinto era la clave.
- **La clase eligió "Verdadero" o "Sí" también con ⧉:** generalizaron la función de ◈ a otro símbolo que aparece en el
  mismo lugar de la frase. Eso también es control contextual: la posición entre dos palabras ya funciona como clave.
  Preguntar: "¿por qué supusieron que ⧉ significaba lo mismo?".
:::

### Cierre

:::fase Paso 14 · ◈ es una clave relacional
**Qué se ve:** en tres clics:
1. "Hace cinco minutos, ◈ no significaba nada."
2. "Ahora ◈ les dice **cómo relacionar** dos cosas que nunca vieron juntas."
3. "◈ = «es»". Al lado, la frase del paso 2, "Un DAX **es** una manzana", con sus respuestas de entonces.
Al final, el nombre del concepto: **Clave relacional (Crel)**.
**Nota para Leo:** dos ideas. Primera: «es» funciona igual que ◈, solo que lo aprendieron hace años, como Nico. Segunda:
a ustedes les bastaron seis ensayos porque ya tenían el marco de coordinación; ◈ solo tuvo que **entrar en la misma
clase que «es»**. A Nico le llevó miles de ejemplos.
:::

:::consigna
**◈ = «es»**

Hace cinco minutos, ◈ no significaba nada. Ahora les dice cómo relacionar dos cosas que nunca vieron juntas.

Eso es una **clave relacional**.
:::

:::fase Paso 15 · «Soy un fracaso»
**Qué se ve:** la frase "Yo ◈ fracaso". Después, por clics, la misma red que con DAX: el yo en el lugar de DAX, "fracaso"
en el lugar de manzana. Alrededor de "fracaso" aparecen sus funciones ("da vergüenza", "hay que esconderlo", "no sirve") y
se copian alrededor de "yo". Al final, ◈ cambia por «es» y la frase queda: **«Soy un fracaso»**.
**Nota para Leo:** "Lo mismo que hicieron con DAX, lo hace un consultante consigo mismo". Una sola frase, y todo lo que
la persona sabe de los fracasos ahora vale para ella. No profundizar: se trabaja en la página 5.
:::

:::consigna
**La misma clave, en consulta**

Yo es fracaso → **soy un fracaso**.

Todo lo que sabes de un fracaso, ahora vale para ti.
:::

:::fase Paso 16 · Adelanto: ¿y si ◈ significara lo opuesto?
**Qué se hace:** "Imaginen que les hubiéramos enseñado ◈ con frases como 'frío ◈ caliente' y 'día ◈ noche'". Luego: "DAX ◈
manzana. ¿Un DAX se puede comer?". La clase responde (opciones: Sí · No · No se puede saber) y Leo marca. No se comenta
el resultado.
**Para qué:** un gancho breve hacia el laboratorio 03 (otras claves y otros marcos). No se explica aquí.
:::

:::consigna
**¿Y si ◈ significara lo opuesto?**

La misma frase, otra clave, otra red. Lo veremos en el laboratorio 03.
:::

:::nota-desarrollo Fallos del experimento original (para la sesión de código)
Revisión de `laboratorio-crel-es.html` y `js/crel-es.js` en el repo `RFT-Web-Leo`. Se conserva la historia del niño y su
papá y la idea de pasar de la palabra al objeto y del objeto a la palabra. Se corrigen estos fallos:

1. **La "derivación" de la fase 3 no es una derivación.** "Árbol" nunca se enseña en ninguna dirección: la fase 3
   simplemente pregunta 🌳 → "árbol". Un adulto acierta porque ya conoce la palabra, no porque la derive. En el
   rediseño, la palabra nueva se enseña en una sola dirección (paso 4) y se prueba en la otra (paso 6).
2. **El árbol aparece como distractor en el entrenamiento.** `todosEmojis` y `todasPalabras` incluyen 🌳 y "árbol", que
   salen como opciones incorrectas en las fases 1 y 2. Antes de la "prueba", el alumno ya vio el árbol muchas veces como
   respuesta incorrecta: se puede acertar por descarte.
3. **El alumno no aprende nada.** Las fases 1 y 2 piden al alumno (un adulto) emparejar "limón" con 🍋: lo que se dice es
   que "el niño aprende", pero el que responde ya sabe la respuesta. No hay ningún aprendizaje que observar. En el
   rediseño la parte del niño es una animación que se mira, y la clase aprende algo que de verdad no sabía: el símbolo ◈.
4. **La clave «es» no se ve en la fase 1.** El papá solo dice «limón». «Es» aparece recién en la fase 2 y nunca se
   compara con una situación sin la clave. Por eso el laboratorio no muestra que la clave controle algo. En el rediseño,
   el contraste con ⧉ (pasos 12 y 13) cumple esa función.
5. **Los errores también reciben un mensaje de éxito.** En la fase 3, si el alumno se equivoca, el texto dice "el niño
   terminaría respondiendo correctamente gracias a la clave «es»". En la prueba no debe haber retroalimentación, ni de
   acierto ni de error.
6. **Las pruebas no tienen la opción "no se puede saber".** Con tres palabras conocidas como opciones, siempre hay una
   que "encaja". El rediseño agrega "No se puede saber", necesaria para que el contraste con ⧉ tenga sentido.
7. **Emojis.** Tienen significado y estilo propios. El rediseño usa dibujos propios y símbolos sin significado (TAREAS.md
   pide "sin emojis").
:::

:::nota-desarrollo Especificaciones (para el prototipo)
- **Reutilizar el motor del lab 01** (`public/js/itaca-lab01-prototipo.js`): pasos declarados con datos, modo
  presentación con teclado, índice, notas, `data-modo="clase|alumno"`, helper `t(clase, alumno)`. Lo nuevo de este lab:
  1. **Escenas de animación** (pasos 3, 4 y 6): cada clic avanza una escena; sin respuestas. Las animaciones se apagan con
     `prefers-reduced-motion` (se muestra la escena final directamente).
  2. **Ensayos de verdadero o falso** (paso 8) con criterio de ronda completa.
  3. **Ensayos de prueba con tres opciones fijas**, una de ellas "No se puede saber" (pasos 10, 12 y 16), sin
     retroalimentación.
  4. **Pantalla de comparación** en dos columnas (paso 13).
- **Rutas:** `/itaca/docente/lab-02` (modo presentación, aparte, solo para Leo) y `/itaca/02-clave-es/experimento` (alumno,
  dentro del laboratorio), igual que el lab 01. Motor: `public/js/itaca-lab02-experimento.js`.
- **Estímulos por versión:** según la tabla de "Estímulos". La versión del alumno usa ⟐, ⧈, KORB, NAFI, TEBU y sus objetos.
  La animación del niño es la misma en las dos versiones; la del alumno lleva subtítulos.
- **Registro por ensayo:** paso, tipo (entrenamiento, mutua, combinatoria, función, contraste), frase, elección, acierto
  y tiempo de respuesta en milisegundos.
- **Accesibilidad:** las frases con símbolos tienen un texto alternativo que no revela el significado ("DAX, símbolo
  rombo con punto, manzana"). Las opciones se eligen con 1, 2 y 3.
- **Sin** `onclick`, scripts en línea ni estilos en línea (CSP).
- **Docente: no se guarda nada. Alumno:** se guarda el paso y las respuestas solo en su navegador (localStorage).
- **Pendiente:** el orden del contraste. Hacer ⧉ después de ◈ puede favorecer que se generalice ◈ a ⧉. En un estudio se
  contrabalancearía; aquí se acepta porque es una demostración y el resultado se comenta en los dos casos (paso 13).
:::

---

## 2 · Qué acaba de pasar (en clase)

:::resultado Si la clase respondió según ◈ y eligió "No se puede saber" con ⧉
Les dimos dos frases con ◈ y respondieron a varias relaciones que nunca les dijimos: al revés, combinadas y con las
funciones de la manzana. Con ⧉, en cambio, no se atrevieron. Los estímulos eran del mismo tipo: palabras sin sentido y
dibujos conocidos. Lo único distinto era la historia con el símbolo. A eso que hizo la diferencia lo llamamos **clave
relacional**.
:::

:::resultado Si la clase respondió según ◈ y también con ⧉
Respondieron con ⧉ como si fuera ◈, aunque ⧉ nunca se entrenó. Esto no arruina el experimento: muestra algo más. ⧉
apareció en el mismo lugar de la frase que ◈, entre dos palabras, justo después de aprender ◈. Ese lugar ya funcionaba
como clave. En el lenguaje pasa todo el tiempo: si alguien dice "un DAX, o sea, una manzana", entiendes la relación aunque
nunca te hayan enseñado "o sea" con DAX. Las claves relacionales no son solo palabras sueltas: también lo son las
posiciones, los gestos y los tonos.
:::

:::resultado Si la clase no respondió según ◈
Si la clase dudó o se dividió con ◈, lo primero que se revisa es el entrenamiento: seis ensayos es poco, y quizás alguien
entendió ◈ como "parecido a" o "va con" en vez de "es". Cualquiera de las dos lecturas da respuestas distintas en la
prueba. En los estudios con claves arbitrarias, el entrenamiento suele ser mucho más largo, con criterios de acierto
estrictos y muchos ejemplos. [verificar: Steele y Hayes, 1991]
:::

### Lo que hizo ◈

:::definicion Clave relacional (Crel)
Un estímulo que indica **qué tipo de relación** derivar entre otros estímulos. No es uno de los estímulos que se
relacionan: está entre ellos y le dice a la conducta cómo relacionarlos. En la RFT se abrevia **Crel** (del inglés
*relational context*).
:::

En "DAX ◈ manzana", DAX y manzana son los estímulos relacionados; ◈ es la clave. Con otra clave ("DAX es **lo opuesto
de** una manzana", "DAX es **más grande que** una manzana") los mismos estímulos producen otra red.

:::definicion Marco de coordinación
El patrón de responder a dos estímulos como "lo mismo que", "igual a" o "equivalente a". Sus claves más habituales en
español son «es», «se llama», «significa», «igual a», «o sea». La equivalencia del lab 01 es, para la RFT, un caso de este
marco.
:::

### Lo que derivaron

Con una sola frase con ◈, respondieron a tres tipos de relaciones que nadie les enseñó. Las dos primeras ya las vieron
en el lab 01 con otro nombre:

:::definicion Implicación mutua
Si A se relaciona con B, B se relaciona con A (en coordinación, de la misma forma). En el experimento: de "DAX ◈ manzana"
a "manzana ◈ DAX". En el lab 01 se llamaba **simetría**.
:::

:::definicion Implicación combinatoria
Dos relaciones se combinan para producir una tercera. En el experimento: de "ZEMO ◈ DAX" y "DAX ◈ manzana" a "ZEMO ◈
manzana"; y de "DAX ◈ manzana" con lo que ya saben de manzanas y perros, a "DAX no es un perro". En el lab 01 eran la
**transitividad** y la **equivalencia**.
:::

:::definicion Transformación de funciones
Las funciones de un estímulo pasan a los estímulos relacionados con él, según el tipo de relación. En el experimento: si
la manzana se come, el DAX también. Se estudia a fondo en el lab 04.
:::

:::red Su red, explicada
La red al final de la parte 2:

- Lo que les dijimos (azul): DAX ◈ manzana · ZEMO ◈ DAX.
- Lo que derivaron (naranja): manzana ◈ DAX (mutua) · ZEMO ◈ manzana y manzana ◈ ZEMO (combinatoria) · DAX no es perro
  (combinatoria con lo que ya sabían).
- Lo que se transformó: "se come", "es una fruta", "crece en árboles" pasaron de manzana a DAX y a ZEMO.
- Con ⧉: una sola línea, LUFI ⧉ perro, sin nada derivado (o, si la clase generalizó, las mismas flechas que con ◈).
:::

### Por qué ◈ funcionó tan rápido

:::teoria
A Nico, aprender «es» le llevó años y miles de ejemplos. A ustedes, ◈ les llevó seis ensayos. No es porque sean más
inteligentes que un niño de dos años: es porque ustedes **ya tenían** el marco de coordinación. ◈ no tuvo que crear una
forma de relacionar: solo tuvo que entrar en la misma clase que «es», «igual a» y «significa». Y eso es, otra vez, una
relación de coordinación: "◈ es lo mismo que «es»".

Esto dice algo importante sobre cómo funciona el lenguaje adulto: casi nada se aprende desde cero. Cada palabra nueva, y
cada clave nueva, se conecta con una red enorme que ya existe.
:::

### Arbitrario y no arbitrario

:::teoria
En el lab 01 se juntaron figuras y sílabas que no se parecían en nada. Hoy pasó lo mismo: DAX no se parece a una
manzana. Lo único que las une es ◈. A eso la RFT lo llama **responder relacional arbitrariamente aplicable**: la relación
no depende de las propiedades físicas de los estímulos, sino de una clave, y por eso se puede aplicar a cualquier par de
cosas.

Lo opuesto es el responder relacional **no arbitrario**: elegir la más grande de dos piedras, o la que tiene el mismo
color. Ahí la relación está en los objetos mismos. Muchos animales lo aprenden. Responder de forma arbitrariamente
aplicable, en cambio, es lo que hace posible el lenguaje humano. [verificar: discusión sobre resultados en otras
especies]
:::

:::ejemplo En la vida cotidiana
Lees en una nota: "El rambután es una fruta del sudeste asiático". Nunca viste un rambután. Pero ya sabes que se come, que
crece en una planta, que probablemente es dulce y que lo encontrarías en una frutería y no en una ferretería. Una sola
frase con «es» y todo lo que sabes de las frutas ahora vale para algo que nunca viste.
:::

:::reflexion
En el paso 2, antes del experimento, ¿qué dijiste que sabías de un DAX? ¿De dónde salió eso, si nunca viste un DAX? Ahora
piensa en la última palabra nueva que aprendiste por una definición ("X es un tipo de Y"). ¿Qué supiste de ella sin que
nadie te lo dijera?
:::

:::idea-clave
«Es» no describe una relación que ya está en las cosas: **le dice a tu conducta cómo relacionarlas**. Por eso puede unir
un DAX con una manzana, o a una persona con la palabra "fracaso".
:::

:::puente
En el **laboratorio 03 · Formación de clases relacionales** verás otras claves (opuesto, más que, distinto) y cómo los
mismos estímulos forman redes muy distintas según la clave.
:::

---

## 3 · Teoría y video (después de clase)

### De la equivalencia a la clave

:::linea-tiempo
- **1986 · Devany, Hayes y Nelson.** Los niños con lenguaje forman clases de equivalencia; los que no tienen lenguaje
  funcional, no (lab 01). Queda abierta la pregunta: ¿qué del lenguaje hace posible la equivalencia?
- **1991 · Steele y Hayes.** Entrenan estímulos arbitrarios como claves de "igual", "opuesto" y "distinto" con
  múltiples ejemplares. Después, esos mismos símbolos controlan qué relaciones derivan los participantes con estímulos
  nuevos. Es lo que hicieron ustedes con ◈. [verificar: diseño y participantes]
- **1993 · Lipkens, Hayes y Hayes.** Siguen a una niña durante varios meses de su segundo año de vida y registran cuándo
  aparecen las respuestas en dirección inversa a lo enseñado. [verificar: edades y relaciones estudiadas]
- **1996 · Horne y Lowe.** Proponen que la equivalencia se explica por el **nombrar**: aprender a la vez a escuchar y a
  decir el nombre de las cosas (lo que vivió Nico).
- **2001 · Hayes, Barnes-Holmes y Roche.** *Relational Frame Theory*: el responder relacional es una conducta operante
  generalizada, aprendida con múltiples ejemplares y controlada por claves contextuales.
- **2004 en adelante · Entrenar marcos.** Estudios con niños pequeños muestran que se puede **enseñar** a responder según
  claves como "más que" y "menos que" con entrenamiento de múltiples ejemplares (Barnes-Holmes et al., 2004). [verificar]
- **2007 · Luciano, Gómez Becerra y Rodríguez Valverde.** Con una bebé, muestran que el entrenamiento con múltiples
  ejemplares en las dos direcciones permite que aparezcan relaciones derivadas que antes no aparecían. [verificar: edad
  y procedimiento]
:::

:::comparacion Responder relacional no arbitrario y arbitrariamente aplicable
| | No arbitrario | Arbitrariamente aplicable |
|---|---|---|
| **¿Qué controla la relación?** | Las propiedades físicas de los estímulos (tamaño, color, forma) | Una clave contextual (Crel), aprendida en la comunidad verbal |
| **Ejemplo** | Elegir la piedra más grande de dos | "Esta moneda pequeña vale más que esa grande" (el valor no está en el tamaño) [verificar: adaptar a la moneda local] |
| **¿Se puede aplicar a cualquier par de cosas?** | No: solo a las que tienen esa propiedad | Sí: DAX y manzana, yo y fracaso |
| **¿Quién lo muestra?** | Muchas especies | Sobre todo, los seres humanos con lenguaje [verificar] |
| **En el experimento** | — | Todo lo que se derivó con ◈ |
:::

:::teoria Qué es una clave relacional
Para la RFT, cualquier relación derivada tiene tres piezas: los estímulos que se relacionan, la relación que se deriva y
el **contexto** que indica qué relación derivar. Ese contexto es la clave relacional (Crel).

Tres cosas para no confundir:

1. **La clave no es un estímulo relacionado.** En "Juan es médico", Juan y médico son los relacionados; «es» es la clave.
2. **La clave no trae la relación consigo.** «Es» no tiene nada en su forma que signifique "igual". Funciona como clave por
   una historia: miles de interacciones en las que la comunidad verbal reforzó responder de cierta forma en su presencia.
   Por eso ◈ pudo aprender la misma función en seis ensayos.
3. **Una clave puede ser casi cualquier cosa.** Una palabra («es», «como», «o sea»), un signo (=), la posición en una
   frase, un gesto de señalar, un tono de voz. Lo que la define es su función, no su forma.

Las claves no actúan solas. Una misma frase puede controlar relaciones distintas según el resto del contexto: "mi jefe es
un león" no lleva a pensar que el jefe tiene melena. Qué funciones se transforman, y cuáles no, depende de otro tipo de
contexto (el **Cfunc**), que se estudia en el laboratorio 05.
:::

:::teoria Cómo se aprende «es»: entrenamiento con múltiples ejemplares
La animación de Nico resume en un minuto lo que, según la RFT, pasa durante los primeros años de vida:

- El niño escucha una palabra y se le refuerza orientarse al objeto ("¿dónde está la pelota?").
- Ve un objeto y se le refuerza decir la palabra ("¿qué es esto?").
- Esto ocurre con cientos de objetos y en miles de interacciones.

Con suficientes ejemplos, el niño deja de aprender pares sueltos y aprende **un patrón**: si en presencia de «es» A va con
B, B va con A. A partir de ahí, una palabra nueva enseñada en una dirección se usa en la otra sin enseñanza (paso 6). Es
lo que se llama **operante generalizada**: una forma de responder que se aplica a estímulos nuevos.

La teoría del nombrar de Horne y Lowe describe un proceso parecido para el nombre de los objetos. La RFT lo amplía: el
mismo tipo de historia establece claves para muchas relaciones, no solo para "esto se llama así".
:::

:::idea-clave
Una clave relacional es contexto aprendido. «Es» funciona porque tienes una historia con «es», no porque «es» tenga algo
especial. Y lo que se aprende, se puede analizar, enseñar y cambiar.
:::

### Video

:::video La clave «es»: la palabra que te dice cómo relacionar
**Duración:** 3 minutos y medio aprox.
**Resumen:** cómo un niño aprende «es», qué pasó con ◈ en clase, qué es una clave relacional y por qué «soy un fracaso»
funciona igual que «DAX es una manzana».
:::

:::guion Guion para que Leo grabe (no se publica)
**Duración total:** 3:20 a 3:45. Tono: cercano y preciso. Formato: pantalla dividida, arriba la **animación de la clase
grabada en pantalla** (los mismos pasos del modo presentación), abajo Leo a cámara. Así no hay que producir imágenes
nuevas: todo sale del prototipo. Lo que se reutiliza está marcado con **[paso N]**.

**0:00 – 0:20 · Gancho**
"Si te digo que un DAX es una manzana, ¿qué sabes de un DAX? Que se come, que es una fruta, que crece en un árbol. Nunca
viste un DAX. Todo eso lo sacaste de una sola palabra: «es»."
*Visual: [paso 2] la frase y las respuestas apareciendo alrededor de DAX.*

**0:20 – 1:05 · Cómo se aprende «es»**
"Ningún niño nace sabiendo usar «es». Lo aprende así: ¿dónde está la pelota?, y señala. ¿Qué es esto?, y dice 'perro'.
Con muchos objetos, en las dos direcciones, miles de veces. Y un día pasa algo: le enseñan a señalar el árbol cuando oye
'árbol', y sin que nadie se lo enseñe, ve un árbol y dice 'árbol'. Ya no aprende pares sueltos: aprendió un patrón."
*Visual: [pasos 3, 4 y 6] la animación de Nico, acelerada en el paso 3.*

**1:05 – 1:45 · Lo que hicieron en clase**
"En clase hicimos lo mismo, pero con un símbolo que no significaba nada: este. Seis frases verdaderas o falsas. Y
después, una sola frase: DAX, símbolo, manzana. Respondieron que la manzana era un DAX, que otra palabra nueva también era
una manzana, que el DAX se come. Nadie les dijo nada de eso. Con otro símbolo que nunca entrenamos, en cambio, no pudieron
decir nada."
*Visual: [pasos 8, 11 y 13] un ensayo de entrenamiento, la red encendiéndose y las dos columnas.*

**1:45 – 2:30 · Qué es una clave relacional**
"A eso lo llamamos clave relacional. No es una de las cosas que se relacionan: está entre ellas y le dice a tu conducta
cómo relacionarlas. «Es», «igual a», «significa». Y no tiene nada de mágico: funciona por una historia. Por eso un
símbolo inventado aprendió la misma función en dos minutos. Ustedes ya tenían el patrón; el símbolo solo tuvo que entrar
en él."
*Visual: [paso 14] "◈ = «es»".*

**2:30 – 3:15 · Por qué importa en consulta**
"Ahora cambia DAX por 'yo' y manzana por 'fracaso'. Yo soy un fracaso. Una sola frase, y todo lo que sabes de los
fracasos —que dan vergüenza, que hay que esconderlos, que no sirven— ahora vale para ti. No porque lo hayas comprobado:
porque «es» lo trajo."
*Visual: [paso 15] la red del yo.*

**3:15 – 3:35 · Cierre**
"Y si el símbolo hubiera significado lo opuesto, la red habría sido otra. Eso es el laboratorio tres. Antes, en la
próxima página, tienes preguntas para repasar."
*Visual: [paso 16].*
:::

### Glosario

:::glosario
- **Clave relacional (Crel):** estímulo que indica qué tipo de relación derivar entre otros estímulos («es», «opuesto
  de», «más que»).
- **Clave funcional (Cfunc):** contexto que indica qué funciones de un estímulo se transforman a través de una relación.
  Se estudia en el lab 05.
- **Marco relacional:** patrón aprendido de responder a estímulos según un tipo de relación, controlado por claves.
- **Marco de coordinación:** el marco de "es", "igual a", "lo mismo que". La equivalencia es un caso de este marco.
- **Responder relacional no arbitrario:** relacionar estímulos por sus propiedades físicas (más grande, mismo color).
- **Responder relacional arbitrariamente aplicable:** relacionar estímulos según una clave, independientemente de sus
  propiedades físicas.
- **Implicación mutua:** si A se relaciona con B, B se relaciona con A de una forma que se deriva de la primera.
- **Implicación combinatoria:** dos o más relaciones se combinan y producen una nueva.
- **Transformación de funciones:** las funciones de un estímulo pasan a otros relacionados con él, según el tipo de
  relación.
- **Entrenamiento con múltiples ejemplares (MET):** historia de aprendizaje con muchos casos distintos de una misma
  relación, en distintas direcciones, que da lugar a la respuesta relacional generalizada.
- **Operante generalizada:** forma de responder que, tras muchos ejemplos, se aplica a estímulos nuevos sin entrenamiento
  directo.
- **Nombrar (*naming*):** en la teoría de Horne y Lowe, la relación bidireccional entre escuchar un nombre y decirlo.
- **Generalización de la clave:** responder ante un estímulo nuevo como ante una clave aprendida, porque comparte algo con
  ella (la posición en la frase, la forma, el momento).
:::

---

## 4 · Práctica (después de clase)

### Preguntas de repaso

:::pregunta 1
En la frase "Un pangolín es un mamífero", ¿cuál es la clave relacional?

- a) Pangolín
- b) Mamífero
- c) «Es»
- d) La frase completa

**Respuesta: c) «Es».**
Pangolín y mamífero son los estímulos que se relacionan. «Es» indica qué tipo de relación derivar entre ellos (de
coordinación). Si se cambiara la clave ("un pangolín es **distinto de** un mamífero"), los mismos estímulos formarían otra
red.
:::

:::pregunta 2
En la animación, a Nico se le enseñó a señalar el árbol al oír «árbol». ¿Por qué era importante **no** enseñarle a decir
"árbol" al ver un árbol?

- a) Porque es más difícil de enseñar.
- b) Porque así se puede probar si responde en la dirección inversa sin que se la hayan enseñado.
- c) Porque los niños aprenden primero a escuchar y después a hablar.
- d) No era importante: el resultado habría sido el mismo.

**Respuesta: b).**
Si se enseñan las dos direcciones, no se puede saber si la segunda se derivó o se aprendió. Enseñar una sola dirección y
probar la otra, sin retroalimentación, es la única forma de mostrar una relación derivada. Este era justamente el fallo
del laboratorio original: el árbol se "probaba" sin haber enseñado nada.
:::

:::pregunta 3
Se le dice a una persona: "Un GORP es un BLIC" y "Un BLIC es un perro". Responde que un GORP ladra. ¿Qué procesos están en
juego?

- a) Solo implicación mutua.
- b) Implicación combinatoria y transformación de funciones.
- c) Solo transformación de funciones.
- d) Responder relacional no arbitrario.

**Respuesta: b).**
Primero combina dos relaciones (GORP es BLIC, BLIC es perro → GORP es perro): implicación combinatoria. Después, una
función del perro (ladrar) pasa a GORP: transformación de funciones. No es responder no arbitrario porque GORP y BLIC no
tienen ninguna propiedad física en común con un perro.
:::

:::pregunta 4
¿Por qué a la clase le bastaron seis ensayos para aprender ◈, y a un niño le lleva años aprender «es»?

**Respuesta comentada:**
Porque los adultos ya tienen el marco de coordinación. ◈ no tuvo que establecer una forma nueva de relacionar: solo tuvo
que entrar en la clase de claves que ya controlan ese marco («es», «igual a», «significa»). Eso, a su vez, es una
relación de coordinación entre claves. El niño, en cambio, tiene que construir el patrón desde cero, con muchos
ejemplares en las dos direcciones. Este contraste muestra que el lenguaje adulto casi nunca aprende desde cero: cada cosa
nueva se apoya en una red enorme que ya existe.
:::

:::pregunta 5
¿Cuál de estos es un ejemplo de responder relacional **arbitrariamente aplicable**?

- a) Un mono elige siempre el más grande de dos estímulos.
- b) Un niño elige la moneda que "vale más" aunque sea más pequeña.
- c) Una paloma picotea la luz que tiene el mismo color que la muestra.
- d) Un perro se acerca al plato más lleno.

**Respuesta: b).**
El valor de una moneda no depende de su tamaño: es una relación establecida por la comunidad verbal y controlada por
claves ("vale más que"). En a), c) y d) la relación está en las propiedades físicas de los estímulos (tamaño, color,
cantidad): es responder relacional no arbitrario.
:::

:::pregunta 6
En el contraste del experimento, algunos alumnos respondieron con ⧉ igual que con ◈, aunque ⧉ nunca se entrenó. ¿Cuál es
la interpretación más adecuada?

- a) El experimento falló.
- b) Esos alumnos no entendieron la consigna.
- c) Generalizaron la función de ◈ a ⧉, probablemente porque ⧉ aparecía en el mismo lugar de la frase y justo después de
  ◈.
- d) ⧉ ya significaba "es" antes del experimento.

**Respuesta: c).**
Una clave no es solo su forma: su posición en la frase y el momento en que aparece también son contexto. ⧉ estaba entre
dos palabras, como ◈, justo después de una ronda con ◈. Que se haya generalizado muestra que el control contextual es más
amplio que una palabra suelta. La opción d) es poco probable: ⧉ es un símbolo sin uso habitual en español.
:::

:::pregunta 7
Verdadero o falso: "«Es» siempre establece una relación de coordinación".

**Respuesta: falso, o por lo menos depende del contexto.**
"Juan es más alto que Pedro" usa «es», pero la relación es de comparación: la clave real es "más alto que". "Mi jefe es un
león" usa «es», pero no lleva a pensar que el jefe tiene melena: el resto del contexto selecciona qué funciones se
transforman (valentía, fiereza) y cuáles no. Las claves funcionan dentro de un contexto más amplio, no solas. Esto se
desarrolla en los labs 03 y 05.
:::

:::pregunta 8
En el laboratorio original, el alumno emparejaba "limón" con 🍋 y "el niño aprendía". ¿Qué problema tiene esto como
demostración?

**Respuesta comentada:**
El que responde es un adulto que ya sabe que "limón" va con 🍋: no aprende nada y no hay nada que observar. Además, el
árbol aparecía como opción incorrecta antes de la "prueba", y la prueba no tenía ninguna enseñanza previa: un adulto la
acierta porque conoce la palabra. Para demostrar una relación derivada hace falta que el que responde aprenda algo que no
sabía (en el rediseño, ◈) y que se pruebe una relación que nunca se enseñó, sin retroalimentación.
:::

### Ejercicios aplicados

:::ejercicio 1 · Encuentra las claves
Subraya las claves relacionales en estas frases e indica qué tipo de relación establece cada una (coordinación, oposición,
comparación, distinción u otra):

1. "Mi hermano es igual a mi papá."
2. "Esta casa es más grande que la anterior."
3. "Lo contrario de valiente es cobarde."
4. "O sea, que soy un desastre."
5. "Ella no es como yo."

**Solución:**
1. «Es igual a»: coordinación.
2. «Es más grande que»: comparación. «Es» forma parte de la clave, pero no basta para definirla.
3. «Lo contrario de… es»: oposición.
4. «O sea» y «soy»: coordinación. "O sea" funciona como clave de coordinación aunque no lo parezca.
5. «No es como»: distinción. La negación cambia la relación que indica «es como».
:::

:::ejercicio 2 · Diseña tu propio ◈
Quieres enseñar a un grupo de adultos un símbolo nuevo, ✶, como clave de **oposición** (lo contrario de), usando el mismo
formato del experimento.

1. Escribe 6 frases de entrenamiento con ✶ y objetos o palabras conocidas (3 verdaderas y 3 falsas). Que la mitad vaya en
   cada dirección.
2. Escribe una frase de prueba con una palabra sin sentido y dos preguntas: una de implicación mutua y una de
   transformación de funciones.
3. ¿Qué respuesta esperarías en cada pregunta?

**Solución (una posible):**
1. Verdaderas: "frío ✶ caliente", "noche ✶ día", "abajo ✶ arriba". Falsas: "alto ✶ largo", "lleno ✶ grande", "rápido ✶
   veloz". (Las falsas son pares que no son opuestos: así ✶ no se confunde con "distinto de").
2. Prueba: "TRUM ✶ caliente". Preguntas: "caliente ✶ TRUM: ¿verdadero o falso?" y "¿Un TRUM quema?".
3. Verdadero (la oposición también es mutua: si TRUM es lo contrario de caliente, caliente es lo contrario de TRUM). Y "no
   quema": la función de caliente pasa a TRUM, pero **invertida**. Esto es lo nuevo frente a ◈: la transformación de
   funciones depende del tipo de relación. Lo verás en el lab 03.
:::

---

## 5 · En sesión clínica y lecturas (después de clase)

:::teoria
En el laboratorio, ◈ unió un DAX con una manzana. En consulta, «es» une a una persona con palabras que sí tienen historia:
"fracaso", "débil", "loca", "un caso perdido". Una sola frase basta para que todo lo que la persona sabe de esas palabras
pase a ella misma o a alguien que quiere. Y como en el experimento, nadie tuvo que comprobarlo: la clave hace el trabajo.

Estas viñetas son ilustrativas: no corresponden a personas reales.
:::

:::vineta-clinica 1 · «Soy un fracaso»
**Situación.** Tomás, de 29 años, consulta después de que no lo renovaran en su trabajo. Dice "soy un fracaso" varias
veces por sesión. Desde hace dos meses no responde mensajes de sus amigos y no se presentó a dos entrevistas.

**Lo que se ve desde la clave «es».** "Yo es fracaso" funciona como "DAX ◈ manzana": todo lo que Tomás sabe de los
fracasos pasa al yo. Los fracasos dan vergüenza, se esconden, no merecen oportunidades. Esconderse de los amigos y no ir
a las entrevistas es coherente con esa red, aunque nadie le haya dicho que lo haga. Además hay implicación mutua: cuando
algo sale mal en cualquier ámbito, "eso" y "yo" quedan coordinados ("ves, otra prueba").

**Implicaciones para la intervención.**
- Discutir si Tomás "es o no es" un fracaso mantiene la misma clave: la conversación sigue siendo sobre qué **es** él.
- Desde ACT, en lugar de cambiar el contenido, se trabaja sobre el contexto de la frase. Por ejemplo: "estoy teniendo el
  pensamiento de que soy un fracaso" agrega una clave distinta (la de observar un pensamiento) y cambia qué funciones se
  transforman. Esto se desarrolla en los labs 05 (contexto funcional) y 09 (el yo).
- Validar: la reacción de Tomás tiene sentido dada la red; no es "exagerada".
:::

:::vineta-clinica 2 · «Mi hijo es un caso perdido»
**Situación.** Elena, de 45 años, consulta por la relación con su hijo de 16. En la primera sesión dice "es un caso
perdido". Cuenta que ya no le pregunta cómo le fue en el colegio y que, cuando el hijo ordena su cuarto, piensa "seguro
quiere algo".

**Lo que se ve desde la clave «es».** "Hijo es caso perdido" coordina al hijo con todo lo que Elena sabe de los casos
perdidos: no vale la pena invertir en ellos, lo bueno que hacen es casualidad o interés. Ese es el contexto en el que lee
cada conducta del hijo, incluso las que irían en la dirección que ella quiere. La frase no describe al hijo: organiza cómo
Elena responde ante él.

**Implicaciones para la intervención.**
- Hacer visible la clave: "cuando dices que **es** un caso perdido, ¿qué pasa con lo que él hace bien?".
- Distinguir lo que el hijo **hace** (conducta, en situaciones concretas) de lo que el hijo **es** (coordinación con una
  categoría). Describir conductas abre relaciones que la categoría cierra.
- Explorar qué le importa a Elena de la relación con su hijo (anticipa el lab 08).
:::

:::vineta-clinica 3 · Usar la clave a favor: las metáforas
**Situación.** Rocío, de 33 años, tiene crisis de ansiedad y vive cada sensación corporal como una señal de peligro. El
terapeuta le propone: "La ansiedad es como una alarma de humo muy sensible: suena con el pan tostado igual que con un
incendio".

**Lo que se ve desde la clave «es».** Una metáfora es una frase con una clave de coordinación («es como») entre dos redes.
Todo lo que Rocío sabe de las alarmas de humo (que suenan de más, que su sonido no indica cuánto fuego hay, que se puede
mirar antes de salir corriendo) puede pasar a la ansiedad. Es el mismo proceso que con DAX y la manzana, usado a favor.

**Implicaciones para la intervención.**
- Elegir metáforas cuyas funciones se quiere que se transformen, y comprobar en la conducta de la persona cuáles se
  transformaron de verdad.
- Una metáfora también puede traer funciones no deseadas ("una alarma hay que apagarla"). Conviene preguntar qué entendió
  la persona.
- Las metáforas de ACT funcionan así: su efecto depende de las redes que la persona ya tiene. [verificar: literatura RFT
  sobre metáfora, p. ej. Stewart y Barnes-Holmes, 2001]
:::

:::advertencia Límites del modelo
- La clave «es» explica **cómo** una frase relaciona a la persona con una categoría, pero no por qué esa frase tiene tanto
  peso en esa persona y no en otra. Eso depende de su historia y del contexto funcional (lab 05).
- No toda frase con «es» es un problema. "Soy psicóloga" o "es mi hermano" también son coordinaciones. El análisis se hace
  sobre la función de la frase en la vida de la persona, no sobre la gramática.
- Cambiar la palabra («soy» por «me siento») no cambia la red por sí solo. Lo que importa es el contexto que se construye
  alrededor, no la forma de la frase.
:::

:::reflexion
Piensa en una frase con «soy» que digas sobre ti con frecuencia. ¿Qué cosas que sabes de esa palabra pasan, sin que lo
notes, a ti? ¿Y qué cambia si la dices como "a veces hago…" en lugar de "soy…"?
:::

:::puente
- **Lab 03 · Formación de clases relacionales:** otras claves además de «es» (opuesto, más que, distinto) y cómo cambian
  la red.
- **Lab 04 · Transformación de funciones:** por qué el DAX "se come" y el yo "da vergüenza".
- **Lab 05 · Contexto relacional y funcional:** por qué "mi jefe es un león" no lleva a pensar que tiene melena.
:::

### Lecturas y referencias

:::referencias
**Para empezar**

- Törneke, N. (2010). *Learning RFT: An introduction to relational frame theory and its clinical application*. New
  Harbinger. [verificar: existe traducción al español; comprobar editorial y año]
- Gómez-Martín, S., López-Ríos, F., & Mesa-Manjón, H. (2007). Teoría de los marcos relacionales: Algunas implicaciones
  para la psicopatología y la psicoterapia. *International Journal of Clinical and Health Psychology, 7*(2), 491–507.
  [verificar páginas]

**Los estudios clásicos**

- Steele, D., & Hayes, S. C. (1991). Stimulus equivalence and arbitrarily applicable relational responding. *Journal of
  the Experimental Analysis of Behavior, 56*(3), 519–555.
- Lipkens, R., Hayes, S. C., & Hayes, L. J. (1993). Longitudinal study of the development of derived relations in an
  infant. *Journal of Experimental Child Psychology, 56*(2), 201–239.
- Luciano, C., Gómez-Becerra, I., & Rodríguez-Valverde, M. (2007). The role of multiple-exemplar training and naming in
  establishing derived equivalence in an infant. *Journal of the Experimental Analysis of Behavior, 87*(3), 349–365.
- Barnes-Holmes, Y., Barnes-Holmes, D., Smeets, P. M., Strand, P., & Friman, P. (2004). Establishing relational
  responding in accordance with more-than and less-than as generalized operant behavior in young children.
  *International Journal of Psychology and Psychological Therapy, 4*(3), 531–558. [verificar páginas]

**Para profundizar**

- Hayes, S. C., Barnes-Holmes, D., & Roche, B. (Eds.). (2001). *Relational frame theory: A post-Skinnerian account of
  human language and cognition*. Kluwer Academic/Plenum.
- Horne, P. J., & Lowe, C. F. (1996). On the origins of naming and other symbolic behavior. *Journal of the Experimental
  Analysis of Behavior, 65*(1), 185–241.
- Barnes-Holmes, Y., Barnes-Holmes, D., & Cullinan, V. (2000). Relational frame theory and Skinner's *Verbal Behavior*: A
  possible synthesis. *The Behavior Analyst, 23*(1), 69–84.
- Barnes-Holmes, D., Hayes, S. C., Dymond, S., & O'Hora, D. (2001). Multiple stimulus relations and the transformation of
  stimulus functions. En S. C. Hayes, D. Barnes-Holmes, & B. Roche (Eds.), *Relational frame theory* (pp. 51–71).
  Kluwer Academic/Plenum. [verificar: título y páginas del capítulo]

**Claves, metáforas y clínica**

- Stewart, I., & Barnes-Holmes, D. (2001). Understanding metaphor: A relational frame perspective. *The Behavior Analyst,
  24*(2), 191–199.
- Törneke, N. (2017). *Metaphor in practice: A professional's guide to using the science of language in psychotherapy*.
  Context Press/New Harbinger.
- Hayes, S. C., Strosahl, K. D., & Wilson, K. G. (2012). *Acceptance and commitment therapy: The process and practice of
  mindful change* (2nd ed.). Guilford Press.
:::
