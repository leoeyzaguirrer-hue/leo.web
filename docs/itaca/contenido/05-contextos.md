# Laboratorio 05 · Contexto relacional y funcional

> **Estado:** borrador de contenido para revisión de Leo. Usa el mismo formato y los mismos bloques que los
> laboratorios anteriores (ver [`01-equivalencia.md`](01-equivalencia.md) → "Bloques de contenido usados").
>
> **Fuente del experimento:** `RFT-Web-Leo/Laboratorio/laboratorio-contextos.html` (+ `js/laboratorio-contextos.js`).
> El experimento se **rediseña**; los fallos del original están en las notas de desarrollo de la página 1.
>
> **Línea de clase:** sigue las diapositivas de Leo sobre contexto relacional y contexto funcional (págs. 80 a 85 del PDF
> de diciembre de 2026), y su ejemplo clínico "fracasar es ser inútil" / "fracasar se parece más a aprender".
>
> **Lugar en la serie:** el lab 03 mostró **qué relación** se deriva según la clave; el lab 04, **cómo viaja** una
> función por esa relación. Este lab muestra **qué función viaja**, y le pone nombre a los dos contextos: Crel y Cfunc.
>
> **Todo es inventado:** las palabras sin sentido y los consultantes de las viñetas.
>
> Las marcas **[verificar]** señalan datos que Leo debe comprobar antes de publicar.

---

## Bloques de contenido usados

Son los mismos de los laboratorios anteriores. Este laboratorio agrega un uso nuevo de un bloque que ya existe:

| Bloque | Uso nuevo en este lab | Dónde aparece |
|---|---|---|
| `fase` | Un paso de **imaginación guiada**: Leo lee un texto breve con la clase en silencio, y después se responde con la escala de 1 a 5 del lab 04 | Página 1 |

---

## Portada del laboratorio

# Contexto relacional y funcional

**La misma frase. Una vez te hace agua la boca, otra vez no te hace nada.**

:::ficha
- **Duración en clase:** 35 a 40 minutos aprox. (experimento: 20 min · "Qué acaba de pasar": 15 a 20 min)
- **Duración después de clase:** 60 minutos aprox. (teoría y video: 20 min · práctica: 20 min · sesión clínica y lecturas: 20 min)
- **Requisitos:** laboratorios 02 (la clave «es»), 03 (clases relacionales) y 04 (transformación de funciones).
- **Necesitas:** un computador o un teléfono, y un minuto de silencio para imaginar.
:::

:::objetivos
Al terminar este laboratorio podrás:

1. Definir el **contexto relacional (Crel)** y el **contexto funcional (Cfunc)** y distinguirlos en un ejemplo concreto.
2. Explicar por qué una misma relación ("un KIBO es un limón") puede transformar funciones distintas, o ninguna, según
   el contexto funcional.
3. Predecir qué cambia si se modifica el Crel (cambia la red) y qué cambia si se modifica el Cfunc (cambia qué función
   viaja por la red).
4. Explicar por qué en ACT se interviene sobre el contexto de un pensamiento y no solo sobre su contenido, y reconocer
   la defusión como un cambio de contexto funcional.
:::

:::conceptos
Contexto relacional (Crel) · Contexto funcional (Cfunc) · Control contextual · Transformación de funciones · Defusión ·
Contenido y contexto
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
Leo proyecta el experimento y lo conduce. Hay una sola frase, "Un KIBO es un limón", que no cambia en toda la primera
parte. Lo que cambia es lo que se le pide a la clase que haga con ella: anotarla, describirla o imaginarla. Después de
cada vez, la clase dice cuánto se le hizo agua la boca.

La clase responde en voz alta y Leo marca la respuesta que dice la mayoría.
:::

### Estímulos

| Papel | Versión de clase | Versión del alumno |
|---|---|---|
| Palabra coordinada con limón | KIBO ("Un KIBO es un limón") | ROSKI ("Un ROSKI es un limón") |
| Palabra opuesta a limón | DUFE ("Un DUFE es lo opuesto de un limón") | TAMBE ("Un TAMBE es lo opuesto de un limón") |
| Frase con dos contextos | "Mi jefe es un león" | "Mi tía es un huracán" |

Las palabras no son del español ni coinciden con las de los labs 01 a 04. El limón se elige a propósito: es uno de los
pocos estímulos que provoca una respuesta física (salivación) con solo imaginarlo, y casi todos la reconocen en sí mismos.

### Cómo funciona

1. **Una relación, tres contextos (parte 1):** "Un KIBO es un limón" queda fija en pantalla. La clase hace tres cosas
   con ella, en este orden: anotarla en una lista del supermercado, describir cómo es, imaginar que lo muerde. Después de
   cada una, dice de 1 a 5 cuánta agua se le hizo la boca. El orden va de menos a más, para que lo imaginado no "contamine"
   las tareas anteriores.
2. **Mismo contexto, otra relación (parte 2):** la misma tarea de imaginar, pero con "Un DUFE es lo opuesto de un limón".
3. **La misma frase en dos lugares (parte 3):** "Mi jefe es un león", primero en una reunión de trabajo y después en una
   fiesta de disfraces.
4. **Nombres:** la tabla de cuatro casillas, Crel y Cfunc.

### Dos versiones: la de clase y la del alumno

- **Modo presentación** (`/itaca/docente/lab-05`, zona docente): Leo lo proyecta, lee en voz alta el texto de la
  imaginación guiada y conduce.
- **Versión del alumno** (`/itaca/05-contextos/experimento`, dentro del laboratorio): otros estímulos (columna "Versión
  del alumno"). El texto de la imaginación guiada aparece frase por frase, a ritmo lento, con un aviso para leerlo
  despacio y cerrar los ojos al final.

Cambios de la versión del alumno: textos en segunda persona del singular, carteles "Antes de seguir, piénsalo", sin
índice ni notas, botón **Siguiente**, botón para empezar de nuevo al final.

### Modo presentación

Las mismas teclas que en los labs anteriores. Escala de 1 a 5 con las teclas 1 a 5, como en el lab 04.

### Los 16 pasos

| # | Parte | Paso |
|---|---|---|
| 1 | Inicio | Portada |
| 2 | Inicio | Pregunta a la clase: ¿«limón» en una receta y en tu boca? |
| 3 | Inicio | ¿Viaja todo? |
| 4 | Una relación, tres contextos | "Un KIBO es un limón" |
| 5 | Una relación, tres contextos | Contexto 1: la lista del supermercado |
| 6 | Una relación, tres contextos | Contexto 2: ¿cómo es un KIBO? |
| 7 | Una relación, tres contextos | Contexto 3: imaginen que lo muerden |
| 8 | Una relación, tres contextos | Resultados: la misma frase, tres respuestas |
| 9 | Mismo contexto, otra relación | "Un DUFE es lo opuesto de un limón" |
| 10 | Mismo contexto, otra relación | Resultados: cambió la red |
| 11 | La misma frase en dos lugares | Mi jefe es un león: en la reunión |
| 12 | La misma frase en dos lugares | Mi jefe es un león: en la fiesta de disfraces |
| 13 | Cierre | Crel y Cfunc: la tabla de cuatro casillas |
| 14 | Cierre | En consulta: cambiar el contenido o cambiar el contexto |
| 15 | Cierre | «Estoy teniendo el pensamiento de que…» |
| 16 | Cierre | Adelanto: ¿por qué cuesta tanto soltar una frase? |

### Inicio

:::fase Paso 1 · Portada
**Qué se ve:** el título y la frase "Un KIBO es un limón", en grande.
**Nota para Leo:** unir los tres labs anteriores en una línea: "En el lab 03 vimos qué relación se deriva. En el 04,
cómo viaja una función. Hoy: **qué función** viaja".
:::

:::consigna
**Contexto relacional y funcional**

Una sola frase. Vamos a ver cuántas cosas distintas puede hacer.
:::

:::fase Paso 2 · Pregunta a la clase: ¿«limón» en una receta y en tu boca?
**Qué se ve:** "¿Te pasa lo mismo al leer «limón» en una receta que al imaginarlo en tu boca?" (la pregunta de apertura
del lab en la web).
**Nota para Leo:** dejar que respondan. Casi todos dicen que no. Preguntar: "Pero la palabra es la misma, ¿qué cambió?".
No explicar.
:::

:::fase Paso 3 · ¿Viaja todo?
**Qué se ve:** dos recuerdos breves, uno al lado del otro: el del lab 04 ("KESU es igual a BRIM, y molestó como BRIM") y
el adelanto con el que cerró ("Mi jefe es un león. ¿Tiene melena?"). Debajo: "Si una relación hace viajar las funciones,
¿por qué no viaja todo?".
**Nota para Leo:** esta es la pregunta del laboratorio.
:::

:::consigna
**Pregunta a la clase**

Si una relación hace viajar las funciones, ¿por qué no viaja todo?
:::

### Parte 1 · Una relación, tres contextos

:::fase Paso 4 · "Un KIBO es un limón"
**Qué se ve:** la frase "Un KIBO es un limón" en la parte de arriba de la pantalla. Se queda fija en los pasos 5, 6 y 7.
**Nota para Leo:** leerla una vez. Decir: "Esta frase no va a cambiar. Fíjense en qué cambia".
:::

:::fase Paso 5 · Contexto 1: la lista del supermercado
**Qué se ve:** una lista del supermercado dibujada: "pan, leche, arroz, …". Texto: "Agreguen KIBO a la lista. ¿Lo
anotarían antes o después del arroz?". Opciones: Antes · Después · Da igual (solo para que la clase haga la tarea).
Después, la escala: "¿Cuánta agua se les hizo la boca?" **1** Nada · **2** Poco · **3** Algo · **4** Bastante ·
**5** Mucho.
**Nota para Leo:** tono neutro y rápido, como quien hace una lista de verdad.
:::

:::fase Paso 6 · Contexto 2: ¿cómo es un KIBO?
**Qué se ve:** "¿De qué color es un KIBO?" Opciones: Amarillo o verde · Rojo · No se puede saber. Después: "¿Qué forma
tiene?" Opciones: Ovalada · Cuadrada · No se puede saber. Después, la misma escala de 1 a 5.
**Nota para Leo:** la clase responde "amarillo" y "ovalada" sin dudar: funciones visuales que viajaron por la relación.
Pero casi nadie saliva.
:::

:::fase Paso 7 · Contexto 3: imaginen que lo muerden
**Qué se ve:** la pantalla se oscurece y aparece el texto de la imaginación guiada, frase por frase (Leo lo lee en voz
alta, despacio, unos 30 segundos):

> "Cierren los ojos. Tienen un KIBO en la mano. Lo sienten frío. Lo cortan por la mitad con un cuchillo, y una gota les
> salta al dedo. Huelen el KIBO. Se acercan la mitad a la boca… y lo muerden. El jugo les llena la boca."

Después de una pausa de 3 segundos: "Abran los ojos". Y la misma escala de 1 a 5.
**Nota para Leo:** leer sin apuro, con voz tranquila. Es el único paso en el que el ritmo importa. Si alguien se ríe,
mejor: suele ser porque lo sintió.
:::

:::fase Paso 8 · Resultados: la misma frase, tres respuestas
**Qué se ve:** tres barras con la salivación que marcó la clase: lista, cómo es, imaginar. Arriba, fija, la frase "Un
KIBO es un limón". Por clics:
1. "La frase fue la misma las tres veces."
2. "En la lista, viajó casi nada. Al describirlo, viajaron el color y la forma. Al imaginarlo, viajó el sabor, y llegó al
   cuerpo."
3. "Lo que cambió fue el **contexto**: lo que se les pidió hacer con la frase."
4. El nombre: **Contexto funcional (Cfunc)**: lo que selecciona **qué función** viaja por una relación.
**Patrón esperado:** lista ≈ cómo es < imaginar.
:::

:::cifra
**1 relación · 3 contextos · 3 respuestas distintas**
:::

### Parte 2 · Mismo contexto, otra relación

:::fase Paso 9 · "Un DUFE es lo opuesto de un limón"
**Qué se ve:** "Ahora otra palabra". La frase "Un DUFE es lo opuesto de un limón". Después, la misma imaginación guiada
del paso 7, con DUFE en lugar de KIBO (más breve, 15 segundos). Al abrir los ojos, dos preguntas:
1. "¿A qué sabía?" Opciones: Ácido · Dulce o suave · No se puede saber.
2. La escala de salivación de 1 a 5.
**Nota para Leo:** mismo tono, misma tarea. Lo único que cambió es la relación.
:::

:::fase Paso 10 · Resultados: cambió la red
**Qué se ve:** dos barras al lado: KIBO imaginado (paso 7) y DUFE imaginado (paso 9). Debajo de cada una, el sabor que
marcó la clase. Por clics:
1. "Mismo contexto: imaginar que lo muerden."
2. "Otra relación: 'es' y 'lo opuesto de'."
3. "Cambió la **red**: el sabor ácido llegó a KIBO y se invirtió en DUFE (como VUNE en el lab 04)."
4. El nombre: **Contexto relacional (Crel)**: lo que selecciona **qué relación** se deriva.
**Nota para Leo:** si la clase eligió "no se puede saber" para DUFE, también sirve: "lo opuesto de ácido" no es algo tan
claro como "lo opuesto de caliente". Comentar que la oposición funciona mejor en dimensiones con dos polos claros.
:::

### Parte 3 · La misma frase en dos lugares

:::fase Paso 11 · Mi jefe es un león: en la reunión
**Qué se ve:** una escena dibujada: una sala de reuniones, una presentación de números en rojo. Un globo de diálogo:
"Cuidado en la reunión de hoy. **Mi jefe es un león.**" Pregunta: "¿Qué esperas del jefe?". Opciones: Que grite y ataque
las ideas · Que tenga melena · No se puede saber.
**Nota para Leo:** casi todos eligen la primera.
:::

:::fase Paso 12 · Mi jefe es un león: en la fiesta de disfraces
**Qué se ve:** otra escena: una fiesta de disfraces, guirnaldas, música. El mismo globo: "Vas a reconocerlo enseguida.
**Mi jefe es un león.**" La misma pregunta y las mismas opciones (en otro orden).
Después, por clics: las dos escenas una al lado de la otra, con la misma frase y la respuesta de la clase debajo de cada
una. Texto: "La misma frase, la misma relación. En la reunión viajó la fiereza; en la fiesta, la melena".
**Nota para Leo:** es la respuesta al adelanto del lab 04. La relación de coordinación no cambió: cambió qué función
selecciona el contexto.
:::

:::consigna
**La misma frase en dos lugares**

En la reunión, viajó la fiereza. En la fiesta, la melena. La frase no cambió.
:::

### Cierre

:::fase Paso 13 · Crel y Cfunc: la tabla de cuatro casillas
**Qué se ve:** una tabla de dos por dos que se llena por clics con los ejemplos de la clase:

| | **Mismo Cfunc** | **Otro Cfunc** |
|---|---|---|
| **Mismo Crel** | (la frase sola) | KIBO: lista, color, mordida · el jefe en la reunión y en la fiesta |
| **Otro Crel** | KIBO y DUFE al imaginar | — |

Debajo, las dos definiciones:
- **Crel:** decide **qué relación** se deriva ("es", "lo opuesto de", "más que"). Cambiarlo cambia la red.
- **Cfunc:** decide **qué función** viaja por esa red (el sabor, el color, la fiereza, la melena). Cambiarlo cambia qué
  se transforma, sin tocar la red.
**Nota para Leo:** remarcar que los dos son **contexto**: no están en los estímulos ni en la persona. Por eso se pueden
cambiar.
:::

:::consigna
**Crel y Cfunc**

El Crel decide qué relación. El Cfunc decide qué función viaja.
:::

:::fase Paso 14 · En consulta: cambiar el contenido o cambiar el contexto
**Qué se ve:** el ejemplo de las diapositivas de Leo, en dos columnas:
- Consultante: "**Fracasar es ser inútil.**"
- Terapeuta: "**Fracasar se parece más a aprender.**"
Por clics: "El terapeuta propone **otra relación** para fracasar: cambia el contenido de la red". Y después: "Pero la
frase 'fracasar es ser inútil' sigue ahí. ¿Se puede trabajar sin discutirla?".
**Nota para Leo:** distinguir dos formas de intervenir: cambiar la red (agregar relaciones nuevas, como en el ejemplo) o
cambiar el contexto en el que la red controla la conducta. Las dos son válidas; la segunda es la que el lab de hoy
permite entender.
:::

:::fase Paso 15 · «Estoy teniendo el pensamiento de que…»
**Qué se ve:** tres versiones de la misma frase, una por clic:
1. "Soy un fracaso."
2. "Estoy pensando que soy un fracaso."
3. "Estoy teniendo el pensamiento de que soy un fracaso."
Al lado, una pregunta para la clase después de cada una: "¿Cuánto pesa esta frase?" (escala de 1 a 5). Al final: "La
relación 'yo es fracaso' sigue ahí. Cambió el contexto: ahora es un **pensamiento que se observa**. Eso es la
**defusión**".
**Nota para Leo:** es la misma lógica que con KIBO: la red no se borra, cambia qué función viaja. Se desarrolla en el lab
09 (el yo como contexto).
:::

:::consigna
**La misma frase, otro contexto**

"Estoy teniendo el pensamiento de que soy un fracaso". La relación sigue ahí. Cambió qué hace contigo.
:::

:::fase Paso 16 · Adelanto: ¿por qué cuesta tanto soltar una frase?
**Qué se hace:** "Si «soy un fracaso» no ayuda, ¿por qué cuesta tanto dejar de creerla?". Opciones: Porque es verdad ·
Porque encaja con todo lo demás que pienso · No se puede saber. La clase responde y Leo marca. No se comenta.
**Para qué:** un gancho hacia el laboratorio 06 (coherencia). No se explica aquí.
:::

:::consigna
**¿Por qué cuesta tanto soltar una frase?**

Lo veremos en el laboratorio 06.
:::

:::nota-desarrollo Fallos del experimento original (para la sesión de código)
Revisión de `laboratorio-contextos.html` y `js/laboratorio-contextos.js` en el repo `RFT-Web-Leo`. Se conserva la idea
de llegar a la clínica, y se corrigen estos fallos:

1. **No muestra el contexto funcional, que es el tema del laboratorio.** En ningún momento la misma relación transforma
   funciones distintas según el contexto. Las dos partes (SILAC y A > B > C) muestran que una función viaja por una
   relación: eso es el lab 04.
2. **Repite los labs 02, 03 y 04.** "SILAC es un tipo de perro" repite la demostración de "DAX es una manzana" y "KESU es
   igual a BRIM". "A > B > C" repite la comparación del lab 03.
3. **"Un tipo de perro" no es coordinación.** El texto dice que se establece "una clave de coordinación: SILAC se
   relaciona como igual que un perro", pero "es un tipo de" es una relación **jerárquica** (lab 08).
4. **La predicción de la fase 7 se contradice.** Con A > B > C y C aversivo, dice que B será "menos" desagradable que C y
   A "más" que B y C. Si "mayor que" es en desagrado, B es más desagradable que C, no menos; y si C es el más aversivo,
   el orden debería ser C > B > A. La dimensión nunca se define.
5. **Mezcla el Crel con el Cfunc sin nombrarlos.** "Puedes leerlo como más intenso, más fuerte o más desagradable" pone
   la función dentro de la clave relacional, que es justo la distinción que el laboratorio tendría que enseñar.
6. **El alumno no responde nada.** Las reacciones de la fobia y las reglas se agregan con botones ("Añadir reacción",
   "Añadir regla relacional"). No hay ninguna respuesta que el alumno pueda observar en sí mismo.
7. **Texto confuso en la fase 2:** "Para el amigo, SILAC es solo una palabra. Aún no sabe qué significa", cuando es el
   amigo quien después explica qué es un SILAC. Y emojis (🧍‍♂️, 🐶, 🚪).
:::

:::nota-desarrollo Especificaciones (para el prototipo)
- **Reutilizar el motor del lab 02** (`public/js/itaca-lab02-experimento.js`) y la escala de 1 a 5 del lab 04. Lo nuevo
  de este lab:
  1. **Imaginación guiada** (pasos 7 y 9): pantalla oscura, texto frase por frase (una cada 4 a 5 segundos), sin botones
     durante la lectura; termina con "Abran los ojos" y la escala. En el modo presentación avanza con un clic de Leo, para
     que siga su voz; en la del alumno, solo.
  2. **Frase fija arriba** durante los pasos 5 a 7.
  3. **Escenas dibujadas** (pasos 5, 11 y 12): una lista, una sala de reuniones y una fiesta. Ilustraciones simples, sin
     personas reconocibles.
  4. **Tabla de cuatro casillas** que se llena por clics (paso 13).
- **Rutas:** `/itaca/docente/lab-05` (modo presentación) y `/itaca/05-contextos/experimento` (alumno). Las dos con
  `sinWhatsApp`.
- **Registro por ensayo:** paso, contexto (lista, descripción, imaginar), relación (coordinación, oposición), respuesta
  (escala u opción) y tiempo de respuesta en milisegundos.
- **Accesibilidad:** el texto de la imaginación guiada se puede leer completo con un lector de pantalla; las animaciones
  de oscurecer se apagan con `prefers-reduced-motion`.
- **Sin** `onclick`, scripts en línea ni estilos en línea (CSP).
- **Docente: no se guarda nada. Alumno:** se guarda el paso y las respuestas solo en su navegador (localStorage).
- **Pendiente:** el orden de los contextos es fijo (lista → descripción → imaginar) para evitar que lo imaginado
  "contamine" lo demás. En un estudio se contrabalancearía con grupos distintos.
:::

---

## 2 · Qué acaba de pasar (en clase)

:::resultado Si la salivación subió solo al imaginar
La frase fue la misma las tres veces: "Un KIBO es un limón". En la lista no pasó nada; al describirlo apareció el color;
al imaginarlo, se les hizo agua la boca. No cambió la relación: cambió lo que se les pidió hacer con ella. A eso lo
llamamos **contexto funcional**.
:::

:::resultado Si la salivación también subió en la lista o en la descripción
Puede pasar: la palabra "limón" tiene tanta historia que a algunos les basta leerla para salivar un poco, sobre todo
después de hablar de limones en el paso 2. Lo importante es la **diferencia**: ¿subió más al imaginarlo? Si subió igual en
los tres, es un buen ejemplo de que el contexto funcional no es solo la consigna: también es todo lo que vino antes.
:::

:::resultado Si con DUFE la clase eligió "no se puede saber"
"Lo opuesto de un limón" no es tan claro como "lo opuesto de caliente". La oposición funciona mejor cuando hay una
dimensión con dos polos evidentes. Que la clase dudara muestra algo importante: el Crel dice qué relación derivar, pero
el resultado también depende de lo que ya sabemos de los estímulos.
:::

### Los dos contextos

:::definicion Contexto relacional (Crel)
El aspecto del contexto que indica **qué relación** derivar entre estímulos: "es", "lo opuesto de", "más que". Cambiar
el Crel cambia la red. En el experimento: KIBO "es" un limón y DUFE "es lo opuesto de" un limón produjeron sabores
distintos con la misma tarea de imaginar.
:::

:::definicion Contexto funcional (Cfunc)
El aspecto del contexto que indica **qué función** de los estímulos se transforma a través de la red. Cambiar el Cfunc no
toca la red: cambia qué viaja por ella. En el experimento: con la misma frase sobre KIBO, la lista no transformó casi
nada, la descripción transformó el color y la forma, e imaginar transformó el sabor.
:::

:::definicion Control contextual
Que una conducta (derivar una relación, responder con una función) ocurra o no según el contexto. Para la RFT, tanto
el responder relacional como la transformación de funciones están bajo control contextual: no ocurren "siempre", sino en
los contextos en los que se aprendieron.
:::

:::red Lo que pasó, explicado
- **Parte 1:** una red fija, KIBO = limón. Tres Cfunc distintos (anotar, describir, imaginar) seleccionaron tres funciones
  distintas del limón para KIBO: ninguna, las visuales, las gustativas.
- **Parte 2:** el mismo Cfunc (imaginar), dos Crel distintos (es, lo opuesto de). Cambió la red, y con ella el sabor.
- **Parte 3:** una red fija, jefe = león. Dos Cfunc (una reunión, una fiesta) seleccionaron la fiereza o la melena.
:::

### Por qué no viaja todo

:::teoria
En el lab 04 vimos que una relación hace viajar las funciones. Si viajara todo, el lenguaje sería inútil: cada vez que
alguien dijera "mi jefe es un león" tendríamos que imaginarle melena, garras y cola. No pasa porque el contexto
**selecciona**: de todas las funciones que tiene un león, solo viajan las que el contexto hace relevantes.

Esto también explica la pregunta del paso 2. La palabra "limón" en una receta y en tu boca imaginada es la misma, con la
misma red. Lo que cambia es el Cfunc: en la receta, el contexto es de planificar (cuánto, cuándo); al imaginar, es de
sentir. Por eso una palabra no "significa" siempre lo mismo: su función depende de dónde aparece.
:::

:::ejemplo En la vida cotidiana
"Esa película es una bomba." Si te lo dice un amigo saliendo del cine, viaja lo explosivo como algo bueno: la película es
emocionante. Si te lo dice alguien en el aeropuerto, mirando un bolso olvidado, la misma frase te paraliza. La relación es
la misma; el contexto decide qué función viaja.
:::

:::reflexion
Piensa en una frase que alguien te dijo una vez y te dolió, y que en otro momento, dicha por otra persona o en otro
lugar, no te habría afectado. ¿Qué cambió: la relación o el contexto?
:::

:::idea-clave
El Crel decide **qué relación** se deriva. El Cfunc decide **qué función** viaja por esa relación. Los dos son contexto:
no están en las palabras ni en la persona. Y lo que es contexto se puede cambiar.
:::

:::puente
En el **laboratorio 06 · Coherencia** verás por qué algunas redes se mantienen aunque no ayuden: porque encajan con todo
lo demás.
:::

---

## 3 · Teoría y video (después de clase)

### Contenido y contexto

:::linea-tiempo
- **1988 · Wulfert y Hayes.** Muestran que la transferencia de una función a través de clases de equivalencia puede
  quedar bajo control de un estímulo contextual: la misma red transfiere una función u otra según el contexto.
  [verificar: detalles del procedimiento]
- **2001 · Hayes, Barnes-Holmes y Roche.** *Relational Frame Theory* distingue formalmente el contexto relacional (Crel)
  del contexto funcional (Cfunc).
- **2004 · Masuda, Hayes, Sackett y Twohig.** Repetir en voz alta una palabra negativa sobre uno mismo durante unos
  segundos reduce su malestar y lo creíble que resulta: un primer estudio experimental de la defusión.
- **2007 · Blackledge.** Analiza la defusión desde la RFT como una forma de alterar el contexto funcional en el que los
  pensamientos controlan la conducta, sin cambiar su contenido.
- **2007 · Perkins, Dougher y Greenway.** Estudian en el laboratorio cómo el contexto controla qué funciones se transfieren
  por una red relacional. [verificar: detalles]
- **2016 · Villatte, Villatte y Hayes.** *Mastering the clinical conversation*: el uso clínico del Crel y del Cfunc en la
  conversación terapéutica, citado en las diapositivas de Leo.
:::

:::comparacion Cambiar el contenido o cambiar el contexto
| | Cambiar el contenido (Crel, red) | Cambiar el contexto (Cfunc) |
|---|---|---|
| **Qué se busca** | Que la persona relacione de otra forma ("fracasar se parece más a aprender") | Que la misma relación tenga otra función ("estoy teniendo el pensamiento de que…") |
| **Qué pasa con la red de antes** | Sigue ahí: se le agregan relaciones nuevas | Sigue ahí, intacta |
| **Ejemplos** | Reestructuración cognitiva, reencuadre, psicoeducación | Defusión, distanciamiento, metáforas de ACT (las hojas en el río, los pasajeros del autobús) |
| **Riesgo** | Discutir el contenido mantiene activa la red que se discute | Puede vivirse como "no me toman en serio" si se hace sin validar |
| **En el experimento** | KIBO "es" y DUFE "es lo opuesto de" | La lista, la descripción y la mordida; la reunión y la fiesta |
:::

:::teoria Los dos contextos, con más detalle
**El Crel** es lo que se estudió en los labs 02 y 03. Puede ser una palabra («es», «lo opuesto de»), un signo (=), la
posición en una frase o un gesto. Su función es decir **qué tipo de red** se forma.

**El Cfunc** es todo lo que, en una situación, hace relevante una función y no otra. Puede ser:

- **Una consigna:** "imagina", "anota", "describe".
- **El lugar o la situación:** la reunión, la fiesta, el aeropuerto.
- **La persona que habla:** "eres un desastre" dicho por un amigo en broma o por un padre enojado.
- **El estado del que escucha:** la misma frase pesa distinto cansado que descansado.
- **Lo que vino antes:** después de hablar de limones, "KIBO" ya hace salivar un poco.

En la práctica, Crel y Cfunc no siempre se pueden separar: muchas veces el mismo estímulo cumple las dos funciones. La
distinción es analítica: sirve para preguntarse, ante una reacción, **qué relación** está en juego y **qué contexto** hace
que esa relación controle la conducta.
:::

:::teoria Por qué importa en clínica
La RFT y ACT llegan aquí a una idea central: **no hace falta cambiar lo que una persona piensa para cambiar lo que ese
pensamiento hace con ella**. Las redes relacionales son difíciles de deshacer (lab 01: es más fácil agregar relaciones
que eliminarlas; Wilson y Hayes, 1996). Discutir "soy un fracaso" suele agregar relaciones a la red ("no soy un fracaso
porque…") sin quitar la original.

Cambiar el Cfunc, en cambio, deja la red intacta pero cambia qué función viaja. "Soy un fracaso" dicho desde la fusión
transforma las funciones de "fracaso" (vergüenza, esconderse) en el yo. "Estoy teniendo el pensamiento de que soy un
fracaso" pone la misma frase en otro contexto: el de algo que se observa. La red sigue ahí; la función, menos.

Esto no significa que cambiar el contenido esté mal. El ejemplo de las diapositivas de Leo ("fracasar se parece más a
aprender") agrega una relación útil a la red. Las dos estrategias pueden combinarse. Lo importante es saber cuál se está
usando y por qué.
:::

:::idea-clave
Lo que una frase hace contigo depende de dos contextos: el que decide **qué relación** (Crel) y el que decide **qué
función** viaja (Cfunc). En consulta, muchas veces es más fácil y más útil cambiar el segundo que discutir el primero.
:::

### Video

:::video La misma frase, otra función: Crel y Cfunc
**Duración:** 3 minutos y medio aprox.
**Resumen:** qué pasó con KIBO en clase, la diferencia entre contexto relacional y funcional, por qué "mi jefe es un
león" no lleva a imaginarle melena, y qué tiene que ver todo esto con la defusión.
:::

:::guion Guion para que Leo grabe (no se publica)
**Duración total:** 3:20 a 3:45. Tono: cercano y preciso. Formato: pantalla dividida, arriba la animación de la clase
grabada en pantalla, abajo Leo a cámara. Lo que se reutiliza está marcado con **[paso N]**.

**0:00 – 0:25 · Gancho**
"Un KIBO es un limón. Anota KIBO en tu lista del supermercado. … Nada. Ahora cierra los ojos e imagina que muerdes un
KIBO. … ¿Lo sentiste? La frase es la misma. Lo que cambió es el contexto."
*Visual: [pasos 5 y 7] la lista, y la pantalla oscura de la imaginación guiada.*

**0:25 – 1:05 · Qué viajó cada vez**
"En la lista, casi nada. Al preguntarte de qué color es, viajó el amarillo. Al imaginarlo, viajó el sabor, y llegó hasta
tu boca. Una sola relación, 'KIBO es un limón', y tres funciones distintas, según lo que hiciste con ella. A eso lo
llamamos contexto funcional."
*Visual: [paso 8] las tres barras.*

**1:05 – 1:45 · El otro contexto**
"Ahora cambia la relación: un DUFE es lo opuesto de un limón. Imagina que lo muerdes. Ya no es ácido. La tarea fue la
misma; cambió la red. A lo que decide qué relación se forma lo llamamos contexto relacional. El Crel decide qué relación.
El Cfunc decide qué función viaja."
*Visual: [pasos 10 y 13] las dos barras y la tabla de cuatro casillas.*

**1:45 – 2:20 · El jefe león**
"Por eso, cuando alguien te dice 'mi jefe es un león' antes de una reunión, piensas en gritos, no en melena. Y si te lo
dice antes de una fiesta de disfraces, piensas en melena. La frase es la misma. El contexto elige."
*Visual: [pasos 11 y 12] las dos escenas.*

**2:20 – 3:15 · Por qué importa en consulta**
"Un consultante dice 'soy un fracaso'. Podemos discutirlo: 'no eres un fracaso, mira todo lo que lograste'. Pero eso
mantiene la conversación sobre si es o no es un fracaso. Otra opción es cambiar el contexto: 'estoy teniendo el
pensamiento de que soy un fracaso'. La frase sigue ahí, igual que KIBO sigue siendo un limón. Pero ahora es algo que
observas, no algo que eres. Eso es la defusión, vista desde la RFT."
*Visual: [paso 15] las tres versiones de la frase.*

**3:15 – 3:35 · Cierre**
"Y si una frase como 'soy un fracaso' no ayuda, ¿por qué cuesta tanto soltarla? Porque encaja. Eso es el laboratorio seis:
la coherencia."
*Visual: [paso 16].*
:::

### Glosario

:::glosario
- **Contexto relacional (Crel):** lo que indica qué relación derivar entre estímulos ("es", "lo opuesto de", "más que").
- **Contexto funcional (Cfunc):** lo que indica qué función de los estímulos se transforma a través de la red.
- **Control contextual:** que una conducta ocurra o no según el contexto.
- **Transformación de funciones:** cambio en las funciones de un estímulo según su relación con otro (lab 04).
- **Contenido:** lo que dice un pensamiento o una frase (la red de relaciones).
- **Contexto (en clínica):** las condiciones en las que ese contenido controla la conducta.
- **Fusión:** responder a un pensamiento como si fuera lo que dice: las funciones de su contenido dominan la conducta.
- **Defusión:** cambiar el contexto en el que se responde a un pensamiento para que sus funciones dominen menos, sin
  cambiar su contenido.
- **Reestructuración cognitiva:** intervención que busca cambiar el contenido de un pensamiento (agregar o modificar
  relaciones).
- **Imaginación guiada:** consigna que pide imaginar una situación con detalle sensorial; funciona como Cfunc para las
  funciones perceptivas.
:::

---

## 4 · Práctica (después de clase)

### Preguntas de repaso

:::pregunta 1
En "Un KIBO es un limón", ¿qué es el Crel?

- a) KIBO
- b) Limón
- c) «Es»
- d) La consigna "imagina que lo muerdes"

**Respuesta: c) «Es».**
«Es» indica qué relación derivar (coordinación). KIBO y limón son los estímulos relacionados. La consigna "imagina que lo
muerdes" es un Cfunc: no cambia la relación, selecciona qué función viaja.
:::

:::pregunta 2
"Mi jefe es un león", dicho antes de una reunión difícil. ¿Qué cumple la función de Cfunc?

- a) «Es»
- b) "León"
- c) La situación de la reunión difícil
- d) "Jefe"

**Respuesta: c).**
La situación hace relevantes ciertas funciones del león (fiereza, ataque) y no otras (melena, cola). En una fiesta de
disfraces, la misma frase selecciona otras funciones. «Es» es el Crel; "jefe" y "león" son los estímulos relacionados.
:::

:::pregunta 3
Una persona dice "soy un fracaso". El terapeuta le pide que diga en voz alta "estoy teniendo el pensamiento de que soy un
fracaso". ¿Qué cambia, según la RFT?

- a) La red: "yo" ya no está coordinado con "fracaso".
- b) El Cfunc: la misma relación queda en un contexto en el que se observa como pensamiento.
- c) El Crel: «es» se cambia por «tengo».
- d) Nada: es solo una forma de hablar.

**Respuesta: b).**
La relación "yo – fracaso" no desaparece; sigue en la frase. Lo que cambia es el contexto en el que esa relación controla
la conducta: ahora es un evento que se observa, no una descripción de quién se es. Por eso es un cambio de Cfunc. La
opción c) es tentadora, pero "estoy teniendo el pensamiento de que" no cambia la relación entre "yo" y "fracaso" dentro
del pensamiento.
:::

:::pregunta 4
¿Por qué discutir el contenido de un pensamiento ("no eres un fracaso, mira tus logros") puede no reducir su efecto?

**Respuesta comentada:**
Porque agrega relaciones a la red sin quitar la original. "No soy un fracaso porque…" mantiene "fracaso" en la
conversación y en relación con el yo. Las redes relacionales son difíciles de eliminar: se agregan relaciones con
facilidad, se borran con dificultad. Además, el contexto de discutir ("hay que demostrar que no es cierto") puede reforzar
que la frase importa y debe ser respondida. Esto no significa que nunca sirva: a veces una relación nueva útil compite
bien con la anterior.
:::

:::pregunta 5
En la parte 1 del experimento, ¿por qué se hizo primero la lista, después la descripción y al final la imaginación?

- a) Por casualidad.
- b) Para que la salivación de imaginar no se arrastrara a las tareas anteriores.
- c) Porque la lista es la tarea más importante.
- d) Para que la clase se cansara.

**Respuesta: b).**
Si se imaginara primero, el sabor ya "activado" podría aparecer también en la lista o en la descripción: el Cfunc
incluye lo que vino antes. Ordenar de menos a más evita ese arrastre. En un estudio se usarían grupos distintos con
órdenes distintos.
:::

:::pregunta 6
Verdadero o falso: "Si una relación de coordinación está bien establecida, todas las funciones de un estímulo pasan al
otro".

**Respuesta: falso.**
El Cfunc selecciona qué funciones se transforman. KIBO es un limón, pero en la lista del supermercado casi nada del limón
pasó a KIBO. Si todo pasara siempre, el lenguaje sería imposible de usar: no podríamos decir "mi jefe es un león" sin
imaginarle melena.
:::

:::pregunta 7
Da un ejemplo propio en el que la **misma persona** diga la **misma frase** y tenga funciones distintas según el
contexto.

**Respuesta comentada (ejemplo):**
Una madre dice "eres igual a tu padre". En una reunión familiar, riéndose, mientras el hijo cuenta un chiste, viaja lo
gracioso del padre. En una discusión, después de que el hijo se fue dando un portazo, viaja lo que la madre critica del
padre. La relación ("hijo es igual a padre") es la misma; el contexto selecciona qué funciones del padre se transforman
en el hijo.
:::

:::pregunta 8
¿Cuál es la diferencia entre el ejemplo de las diapositivas "fracasar se parece más a aprender" y "estoy teniendo el
pensamiento de que fracasar es ser inútil"?

**Respuesta comentada:**
El primero cambia el **contenido**: propone otra relación para "fracasar" (coordinación con "aprender"), que compite con
"fracasar es ser inútil". El segundo cambia el **contexto**: deja la relación original intacta, pero la pone en un
contexto de observación, donde sus funciones dominan menos. Los dos pueden ser útiles; son estrategias distintas.
:::

### Ejercicios aplicados

:::ejercicio 1 · ¿Crel o Cfunc?
Para cada situación, indica si cambió el Crel, el Cfunc o los dos.

1. "Ese examen es un trámite" frente a "ese examen es una montaña".
2. "Eres un genio", dicho por tu jefe después de que resolviste un problema, o dicho por tu hermano después de que se te
   quemó la comida.
3. "Leer «limón» en una receta" frente a "imaginar que muerdes un limón".
4. "Mi madre es más estricta que mi padre" frente a "mi madre es lo opuesto de mi padre".

**Solución:**
1. **Crel** (y la red): cambia con qué se coordina el examen (un trámite o una montaña). Ojo: en los dos casos la clave es
   «es»; lo que cambia es el otro estímulo, y por lo tanto la red.
2. **Cfunc:** la frase y la relación son las mismas; el contexto (logro o desastre) hace que viaje la admiración o la
   ironía.
3. **Cfunc:** la palabra y su red son las mismas; la tarea selecciona qué función viaja.
4. **Crel:** cambia el tipo de relación (comparación u oposición), y con él la red.
:::

:::ejercicio 2 · Diseña dos intervenciones
Un consultante dice: "**Si me pongo nervioso, es que soy débil.**"

1. Escribe una intervención que cambie el **contenido** (agregue o proponga otra relación).
2. Escribe una intervención que cambie el **contexto funcional** (deje la frase intacta).
3. ¿Qué riesgo tiene cada una?

**Solución (una posible):**
1. **Contenido:** "Ponerse nervioso antes de algo importante se parece más a que te importa que a ser débil. ¿Qué
   personas que admiras se ponen nerviosas?". Agrega una relación de coordinación (nervios = importar).
2. **Contexto:** "Notemos esa frase. ¿Qué tono de voz tiene cuando aparece? Dígala como si la leyera en un cartel: 'Mi
   mente dice: si me pongo nervioso, es que soy débil'". La frase queda; cambia el contexto en el que se responde a ella.
3. **Riesgos:** la primera puede volverse una discusión ("pero los fuertes no se ponen nerviosos") y mantener activa la
   red de debilidad. La segunda puede vivirse como que no se toma en serio lo que siente, si no se valida primero.
:::

---

## 5 · En sesión clínica y lecturas (después de clase)

:::teoria
En el laboratorio, la misma frase sobre KIBO no hizo nada, mostró un color o hizo agua la boca, según lo que se pidió
hacer con ella. En consulta, las frases que más pesan ("soy un fracaso", "no puedo con esto", "algo malo va a pasar")
también tienen funciones distintas según el contexto. Muchas veces no hace falta cambiar la frase: hace falta cambiar el
contexto en el que la persona responde a ella.

Estas viñetas son ilustrativas: no corresponden a personas reales.
:::

:::vineta-clinica 1 · «No puedo con esto»
**Situación.** Carla, de 40 años, cuida a su madre con demencia. Dice "no puedo con esto" varias veces al día. Lo dice
cuando está agotada, pero también cuando la cosa va bien, y entonces se queda paralizada aunque podría seguir.

**Lo que se ve desde Crel y Cfunc.** La frase, y la relación que contiene, son siempre las mismas. Pero el contexto
cambia qué función viaja: cuando está agotada, la frase describe un límite real y la lleva a pedir ayuda (útil);
en un momento tranquilo, la misma frase transforma las funciones de "no poder" en el presente, y la paraliza.

**Implicaciones para la intervención.**
- No discutir si "puede o no puede": la relación no es el problema; el contexto en el que controla la conducta, sí.
- Ayudar a Carla a notar **cuándo** aparece la frase y qué hace después: un análisis funcional del pensamiento, no de su
  verdad.
- En los momentos en que la paraliza, practicar otro contexto: "aparece el 'no puedo con esto'… y sigo con lo que estaba
  haciendo".
:::

:::vineta-clinica 2 · La misma palabra en dos sesiones
**Situación.** Diego, de 23 años, llega furioso a la sesión porque su padre le dijo "vago". La semana anterior había contado
riéndose que su mejor amigo le dice "vago" todo el tiempo, "y es nuestro chiste".

**Lo que se ve desde Crel y Cfunc.** La relación es idéntica: "Diego es vago". Pero el Cfunc (quién lo dice, con qué
historia, en qué situación) selecciona funciones opuestas: complicidad con el amigo, humillación con el padre. La palabra no
tiene una función fija.

**Implicaciones para la intervención.**
- Usar el contraste para mostrar a Diego que lo que le duele no es solo la palabra, sino el contexto: la historia con su
  padre.
- Explorar qué funciones viajan con el padre (decepción, comparación con un hermano) que no viajan con el amigo.
- Anticipa el lab 06: por qué con el padre la palabra "encaja" en una red más amplia.
:::

:::vineta-clinica 3 · Usar el Cfunc a favor: la sala de espera
**Situación.** Mónica, de 52 años, tiene ataques de pánico y está en tratamiento. En una sesión, el terapeuta le propone un
ejercicio: cada vez que aparezca el pensamiento "me va a dar un infarto", decirlo con la voz de un locutor de fútbol.
Mónica se ríe, al principio a la fuerza y después de verdad.

**Lo que se ve desde Crel y Cfunc.** La relación "esta sensación es un infarto" sigue ahí. Pero el contexto (la voz de un
locutor, la risa) cambia qué función viaja: lo amenazante del infarto pierde fuerza, aparece la distancia. Es un ejercicio
clásico de defusión, entendido como un cambio de Cfunc. [verificar: origen del ejercicio de las voces en la literatura de
ACT]

**Implicaciones para la intervención.**
- La defusión no es burlarse del pensamiento ni de la persona: se propone después de validar el miedo.
- Comprobar en la conducta si funcionó: ¿Mónica sale más? ¿Se queda en situaciones que antes evitaba?
- Si el ejercicio se usa para "hacer desaparecer" el pensamiento, se vuelve otra forma de evitación. El objetivo es que
  la frase pese menos, no que no aparezca.
:::

:::advertencia Límites del modelo
- La distinción entre Crel y Cfunc es **analítica**: en la vida real muchas veces el mismo estímulo cumple las dos
  funciones, y no siempre se pueden separar. Sirve para hacerse preguntas, no para clasificar todo.
- Que la defusión se entienda como un cambio de Cfunc no la convierte en una técnica que funcione igual para todos. Hay
  que comprobar su efecto en la conducta de cada persona.
- El experimento de clase usa salivación imaginada y respuestas de la mayoría. Es una demostración, no una medida.
:::

:::reflexion
Elige una frase sobre ti que te pese. Dila de tres formas: tal cual, como "estoy pensando que…", y como si la leyera un
locutor. ¿Cambió lo que hace contigo? ¿Cambió lo que dice?
:::

:::puente
- **Lab 06 · Coherencia:** por qué cuesta tanto soltar una frase que no ayuda.
- **Lab 09 · La fábrica del yo:** el yo como contexto, la base de la defusión.
- **Lab 02, viñeta 1:** «soy un fracaso», ahora con el análisis del contexto.
:::

### Lecturas y referencias

:::referencias
**Para empezar**

- Törneke, N. (2010). *Learning RFT: An introduction to relational frame theory and its clinical application*. New
  Harbinger. [verificar: existe traducción al español; comprobar editorial y año]
- Villatte, M., Villatte, J. L., & Hayes, S. C. (2016). *Mastering the clinical conversation: Language as intervention*.
  Guilford Press. [verificar: traducción al español citada en las diapositivas de Leo como *Dominando la conversación
  clínica*, 2020]
- Olaz, F. O., & Polk, K. L. (2021). *La Matrix: Manual de usuario*. [verificar: editorial y año; citado en las
  diapositivas de Leo]

**Los estudios clásicos**

- Wulfert, E., & Hayes, S. C. (1988). Transfer of a conditional ordering response through conditional equivalence
  classes. *Journal of the Experimental Analysis of Behavior, 50*(2), 125–144.
- Masuda, A., Hayes, S. C., Sackett, C. F., & Twohig, M. P. (2004). Cognitive defusion and self-relevant negative
  thoughts: Examining the impact of a ninety year old technique. *Behaviour Research and Therapy, 42*(4), 477–485.
- Perkins, D. R., Dougher, M. J., & Greenway, D. E. (2007). Contextual control by function and form of transfer of
  functions. *Journal of the Experimental Analysis of Behavior, 88*(1), 87–102. [verificar: autores, título y páginas]

**Para profundizar**

- Hayes, S. C., Barnes-Holmes, D., & Roche, B. (Eds.). (2001). *Relational frame theory: A post-Skinnerian account of
  human language and cognition*. Kluwer Academic/Plenum.
- Blackledge, J. T. (2007). Disrupting verbal processes: Cognitive defusion in acceptance and commitment therapy and other
  mindfulness-based psychotherapies. *The Psychological Record, 57*(4), 555–576.
- Healy, H.-A., Barnes-Holmes, Y., Barnes-Holmes, D., Keogh, C., Luciano, C., & Wilson, K. (2008). An experimental test of
  a cognitive defusion exercise: Coping with negative and positive self-statements. *The Psychological Record, 58*(4),
  623–640.

**Contexto y clínica**

- Wilson, K. G., & Hayes, S. C. (1996). Resurgence of derived stimulus relations. *Journal of the Experimental Analysis
  of Behavior, 66*(3), 267–281.
- Hayes, S. C., Strosahl, K. D., & Wilson, K. G. (2012). *Acceptance and commitment therapy: The process and practice of
  mindful change* (2nd ed.). Guilford Press.
:::
