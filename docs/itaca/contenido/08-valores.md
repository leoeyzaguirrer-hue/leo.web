# Laboratorio 08 · Valores y jerarquía

> **Estado:** borrador de contenido para revisión de Leo. Usa el mismo formato y los mismos bloques que los
> laboratorios anteriores (ver [`01-equivalencia.md`](01-equivalencia.md) → "Bloques de contenido usados").
>
> **Fuente del experimento:** `RFT-Web-Leo/Laboratorio/valores.html` (+ `js/valores.js`). Se **conserva su idea** (la
> pirámide valor → direcciones → acciones, construida desde arriba y desde abajo) y **sus ejemplos** ("Contribuir al
> bienestar de otros", "Vivir con honestidad", sus direcciones y sus acciones), pero se **rediseña** como experimento.
> Los fallos del original están en las notas de desarrollo de la página 1.
>
> **Diseño elegido por Leo (9 de diciembre de 2026):** opción A, "Un «es» que solo baja". Primero el marco de jerarquía
> con palabras sin sentido; después la pirámide del original como prueba de augmenting; al final, la asimetría en
> clínica y la diferencia entre meta y valor.
>
> **Lugar en la serie:** el lab 03 dejó la jerarquía para este laboratorio ("1 es menor que 10" es comparación, no
> jerarquía). El lab 07 mostró el augmenting: una frase cambia lo que vale una consecuencia. Este lab muestra **cómo se
> organiza** ese valor: una red jerárquica en la que lo de arriba le da su función a lo de abajo.
>
> **Línea de clase:** sigue las diapositivas de Leo sobre valores (págs. 121 a 139, hoy dentro del paso 3 de la
> Matrix): el augmenting que trae consecuencias lejanas al presente, la definición de valor (Olaz, 2022), los valores
> como **cualidades de acción en la cima de una red jerárquica** (Villatte, 2016), las preguntas por marco ("¿de qué es
> parte esta acción? ¿a qué contribuye?") y la pirámide "Ser buen padre → responsable, atento, honesto → acciones".
>
> **Todo es inventado:** las palabras sin sentido y los consultantes de las viñetas.
>
> Las marcas **[verificar]** señalan datos que Leo debe comprobar antes de publicar.

---

## Bloques de contenido usados

Son los mismos de los laboratorios anteriores. Este laboratorio agrega un uso nuevo de un bloque que ya existe:

| Bloque | Uso nuevo en este lab | Dónde aparece |
|---|---|---|
| `red` | Un **árbol** (red jerárquica) que se dibuja con las respuestas de la clase, con flechas de propiedades que bajan y una flecha que no sube | Página 1, pasos 8 y 11 |

---

## Portada del laboratorio

# Valores y jerarquía

**Lavar los platos no vale nada. Hasta que pertenece a algo.**

:::ficha
- **Duración en clase:** 35 a 40 minutos aprox. (experimento: 22 min · "Qué acaba de pasar": 15 min)
- **Duración después de clase:** 60 minutos aprox. (teoría y video: 20 min · práctica: 20 min · sesión clínica y lecturas: 20 min)
- **Requisitos:** laboratorios 03 (clases relacionales), 04 (transformación de funciones) y 07 (reglas y augmenting).
- **Necesitas:** un computador o un teléfono, y pensar en una persona que te importe (no hace falta decir quién).
:::

:::objetivos
Al terminar este laboratorio podrás:

1. Definir el **marco de jerarquía** (inclusión o pertenencia) y reconocer sus tres propiedades: una implicación mutua
   **asimétrica**, la implicación combinatoria y una transformación de funciones que **baja** de la categoría a sus
   miembros, pero no **sube**.
2. Distinguir la jerarquía de la coordinación aunque las dos usen la palabra «es» ("Toby es Pancho" y "Toby es un perro").
3. Explicar un valor desde la RFT: una consecuencia construida con palabras (augmenting) que ocupa la cima de una red
   jerárquica y le da su función a las acciones que le pertenecen.
4. Distinguir una **meta** (un miembro que se cumple y se tacha) de un **valor** (una categoría que nunca se termina), y
   un valor de una **regla** que se sigue para cumplir.
5. Reconocer en consulta la asimetría rota: cuando lo que pasó en una acción "sube" hasta el valor o hasta el yo ("no fui
   → soy un mal hijo").
:::

:::conceptos
Marco de jerarquía · Inclusión y pertenencia · Implicación mutua asimétrica · Transformación de funciones en la
jerarquía · Augmenting · Valor · Meta · Dirección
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
Leo proyecta el experimento y lo conduce. Tiene tres partes. En la primera, la clase aprende cuatro frases sobre unas
criaturas inventadas y descubre qué se puede deducir de ellas, y qué no. En la segunda, la misma lógica se aplica a algo
que sí importa: una acción pequeña y un valor. En la tercera, se ve qué pasa en consulta cuando esa lógica se rompe.

La clase responde en voz alta y Leo marca la respuesta que dice la mayoría. En la parte 2, cada uno piensa en una persona
que le importa, en silencio: nadie tiene que decir quién es.
:::

### Estímulos

| Papel | Versión de clase | Versión del alumno |
|---|---|---|
| Categoría de arriba | ZIMA | FASU |
| Categorías del medio | VORK y PELT (dos tipos de ZIMA) | NOLK y DIRP (dos tipos de FASU) |
| Miembros de abajo | LUSO y NIRA (dos tipos de VORK) | WEMA y YOTI (dos tipos de NOLK) |
| Propiedad que baja | "Todos los ZIMA brillan en la oscuridad" | "Todos los FASU flotan en el agua" |
| Propiedad que no sube | "Este LUSO tiene alas" | "Este WEMA tiene púas" |
| Valor (del original) | Contribuir al bienestar de otros | Vivir con honestidad |
| Direcciones (del original) | Cuidar · Acompañar · Formar | Decir la verdad · Ser consistente · Responsabilidad personal |
| Acción que se puntúa | Pasar dos horas en una sala de espera, acompañando a alguien a una cita médica | Decirle a tu equipo que el error del informe fue tuyo |
| Acción nueva (se ubica sola) | Repasar la tarea con un sobrino sin darle la respuesta | Decir "no sé" en una reunión en la que todos parecen saber |
| Lo que falla | Te quedaste dormido y no fuiste a la cita | Por miedo, dejaste que culparan a otro |

Las palabras no son del español ni coinciden con las de los labs 01 a 07. Las acciones vienen del original (`valores.js`):
"Acompañar a una persona a una cita", "Enseñar una habilidad" y "Explicar con paciencia"; "Reconocer errores", "Decir
'no sé'" y "Asumir consecuencias". Se eligen a propósito las que **cuestan**: si la acción ya es agradable, no se ve qué
le agrega el valor.

### Cómo funciona

1. **El marco de jerarquía (parte 1):** se enseñan cuatro frases ("un VORK es un tipo de ZIMA", etc.), solo como texto.
   La clase deriva lo que no se enseñó y prueba hacia dónde viajan las propiedades: una que se le da a la categoría de
   arriba y otra que se le da a un miembro de abajo. Al final, el árbol se dibuja con sus respuestas.
2. **La pirámide del valor (parte 2):** la clase puntúa de 1 a 5 cuántas ganas tiene de hacer una acción costosa, sola.
   Después la misma acción se coloca dentro de la pirámide del original (acción → dirección → valor, pensando en una
   persona concreta), y se vuelve a puntuar. Luego aparece una acción nueva que la clase ubica sola en la pirámide.
3. **Lo que no sube (parte 3):** una acción que falla, y la pregunta de si eso cambia el valor. La meta frente al valor.
   La pregunta de apertura del lab: "si nadie fuera a enterarse nunca…".

### Dos versiones: la de clase y la del alumno

- **Modo presentación** (`/itaca/docente/lab-08`, zona docente): Leo lo proyecta y conduce.
- **Versión del alumno** (`/itaca/08-valores/experimento`, dentro del laboratorio): otros estímulos (columna "Versión
  del alumno"), y el **otro valor del original**, "Vivir con honestidad". Así el alumno no repite lo de clase y, además,
  ve que la misma estructura sirve para un valor que no es "hacia otros".

Cambios de la versión del alumno: textos en segunda persona del singular, carteles "Antes de seguir, piénsalo", sin
índice ni notas, botón **Siguiente**, botón para empezar de nuevo al final. En la parte 2 se le pide que piense en una
situación propia, sin escribirla: la web no guarda ningún texto.

### Modo presentación

Las mismas teclas que en los labs anteriores. Escala de 1 a 5 con las teclas 1 a 5, como en los labs 04 y 05. Las
preguntas de tres opciones (Sí · No · No se puede saber) con las teclas S, N y X.

### Los 16 pasos

| # | Parte | Paso |
|---|---|---|
| 1 | Inicio | Portada |
| 2 | Inicio | Pregunta a la clase: si nadie fuera a enterarse nunca… |
| 3 | Inicio | El mismo «es», dos veces |
| 4 | El marco de jerarquía | Cuatro frases sobre los ZIMA |
| 5 | El marco de jerarquía | ¿Qué se deduce? |
| 6 | El marco de jerarquía | Una propiedad para los ZIMA |
| 7 | El marco de jerarquía | Una propiedad para un LUSO |
| 8 | El marco de jerarquía | Resultados: el árbol y las flechas que solo bajan |
| 9 | La pirámide del valor | Una acción sola |
| 10 | La pirámide del valor | La misma acción, dentro de la pirámide |
| 11 | La pirámide del valor | Resultados: la acción cambió de valor |
| 12 | La pirámide del valor | Desde abajo: una acción nueva |
| 13 | Lo que no sube | Hoy no fuiste |
| 14 | Lo que no sube | La meta se tacha, el valor no |
| 15 | Lo que no sube | Si nadie fuera a enterarse nunca (otra vez) |
| 16 | Cierre | Adelanto: ¿dónde estás tú en la pirámide? |

### Inicio

:::fase Paso 1 · Portada
**Qué se ve:** el título "Valores y jerarquía" y, debajo, una pirámide vacía de tres niveles, apenas dibujada.
**Nota para Leo:** unir con el lab 07 en una frase: "En el lab anterior vimos que una frase puede cambiar cuánto vale
algo. Hoy vemos **dónde** se guarda ese valor, y por qué una acción pequeña puede valer tanto".
:::

:::consigna
**Valores y jerarquía**

Una acción pequeña, una palabra grande. ¿Qué las une?
:::

:::fase Paso 2 · Pregunta a la clase: si nadie fuera a enterarse nunca…
**Qué se ve:** "Si nadie fuera a enterarse nunca, ¿qué seguirías haciendo igual?" (la pregunta de apertura del lab en la
web).
**Nota para Leo:** dejar unos segundos en silencio. Que no respondan en voz alta: es una pregunta para cada uno. Decir
solo: "Guárdenla. Volvemos a ella al final".
:::

:::fase Paso 3 · El mismo «es», dos veces
**Qué se ve:** dos frases, una al lado de la otra:
- "**Toby es Pancho.**" (Debajo, en pequeño: "el perro de la vecina tiene dos nombres".)
- "**Toby es un perro.**"
Por clics, dos preguntas, una para cada frase:
1. "Entonces, ¿Pancho es Toby?" Opciones: Sí · No · No se puede saber.
2. "Entonces, ¿un perro es Toby?" Opciones: Sí · No · No se puede saber.
Después: "La misma palabra, «es». En la primera, se puede dar vuelta. En la segunda, no: no todo perro es Toby".
**Nota para Leo:** recordar el lab 02, donde «es» funcionaba como coordinación (va y vuelve igual). Aquí la misma palabra
hace otra cosa. Mencionar el fallo del original del lab 05 ("SILAC es un tipo de perro" no es coordinación). Es la
pregunta del laboratorio: **¿qué hace el «es» cuando significa "es un tipo de"?**
:::

:::consigna
**Pregunta a la clase**

"Toby es Pancho" se puede dar vuelta. "Toby es un perro", no. ¿Qué más cambia?
:::

### Parte 1 · El marco de jerarquía

:::fase Paso 4 · Cuatro frases sobre los ZIMA
**Qué se ve:** cuatro frases, una por clic, solo como texto (sin dibujo, para que la clase tenga que derivar):
1. "Un **VORK** es un tipo de **ZIMA**."
2. "Un **PELT** es un tipo de **ZIMA**."
3. "Un **LUSO** es un tipo de **VORK**."
4. "Un **NIRA** es un tipo de **VORK**."
Después, un repaso de dos ensayos de verdadero o falso con retroalimentación: "Un LUSO es un tipo de VORK" (V) y "Un
VORK es un tipo de LUSO" (F).
**Nota para Leo:** leerlas una vez, sin dibujar nada en la pizarra. El árbol lo construye la clase en el paso 8.
:::

:::fase Paso 5 · ¿Qué se deduce?
**Qué se ve:** las cuatro frases quedan arriba, en pequeño. Tres preguntas, una por pantalla, con las opciones Sí · No ·
No se puede saber:
1. "¿Un **ZIMA** es un tipo de **VORK**?" (Esperado: **No**. Un ZIMA *contiene* a los VORK.)
2. "¿Un **LUSO** es un tipo de **ZIMA**?" (Esperado: **Sí**. Nunca se enseñó.)
3. "¿Todo **ZIMA** es un **VORK**?" (Esperado: **No**. También hay PELT.)
Después de cada una se muestra la respuesta de la clase, sin corregir todavía.
**Nota para Leo:** la pregunta 2 es la implicación combinatoria (LUSO → VORK → ZIMA). La 1 y la 3 son la asimetría: la
relación vuelve, pero **como otra relación** ("pertenece a" vuelve como "contiene"), no como la misma.
:::

:::fase Paso 6 · Una propiedad para los ZIMA
**Qué se ve:** una frase nueva: "**Todos los ZIMA brillan en la oscuridad.**" Dos preguntas (Sí · No · No se puede saber):
1. "¿Un **NIRA** brilla en la oscuridad?" (Esperado: **Sí**.)
2. "¿Un **PELT** brilla en la oscuridad?" (Esperado: **Sí**.)
**Nota para Leo:** la propiedad se le dio solo a ZIMA, y la clase se la da a NIRA, que está dos niveles más abajo y nunca
se relacionó con el brillo. Es transformación de funciones (lab 04), pero con una dirección.
:::

:::fase Paso 7 · Una propiedad para un LUSO
**Qué se ve:** otra frase: "**Este LUSO tiene alas.**" Tres preguntas (Sí · No · No se puede saber):
1. "¿Los **VORK** tienen alas?" (Esperado: **No se puede saber**.)
2. "¿Los **ZIMA** tienen alas?" (Esperado: **No se puede saber**.)
3. "¿Un **NIRA** tiene alas?" (Esperado: **No se puede saber**.)
**Nota para Leo:** es el paso clave del laboratorio. Si alguien dice "sí" a la 2, no corregir aún: se ve en el paso 8. Si
la clase duda, mejor: la duda es justo lo que la jerarquía produce cuando se mira hacia arriba.
:::

:::fase Paso 8 · Resultados: el árbol y las flechas que solo bajan
**Qué se ve:** el árbol se dibuja con las respuestas de la clase: ZIMA arriba; VORK y PELT al medio; LUSO y NIRA abajo,
colgando de VORK. Por clics:
1. "Les enseñé **4 frases**. Ustedes respondieron **8 preguntas** que nadie les enseñó."
2. **Implicación mutua asimétrica:** "LUSO **pertenece a** VORK" vuelve como "VORK **contiene** a LUSO". No como "VORK es
   un tipo de LUSO".
3. **Implicación combinatoria:** LUSO → VORK → ZIMA. "Un LUSO es un tipo de ZIMA" salió sola.
4. **Transformación de funciones:** una flecha verde que baja desde ZIMA ("brilla") hasta todos los de abajo. Una flecha
   que intenta subir desde LUSO ("alas") y se detiene con un signo de pregunta.
5. Una tabla pequeña:

| | Coordinación (lab 02) | Jerarquía (hoy) |
|---|---|---|
| Ejemplo | "Toby es Pancho" | "Toby es un perro" |
| ¿Se da vuelta igual? | Sí | No: vuelve como "contiene" |
| ¿Hacia dónde viajan las funciones? | En las dos direcciones | De la categoría a sus miembros. Lo de un miembro **no sube** |

El nombre: **marco de jerarquía** (o de inclusión, o de pertenencia).
**Patrón esperado:** "sí" en los pasos 5.2, 6.1 y 6.2; "no se puede saber" en todo el paso 7.
**Nota para Leo:** precisión para quien pregunte: "1 es menor que 10" es **comparación**, no jerarquía (lab 03). Y la
jerarquía de "tipo de" (clase y miembro) no es lo mismo que la de "parte de" (todo y parte): las dos son jerarquía, pero
la de "parte de" es menos clara (Stewart et al., 2018). Hoy usamos la de "tipo de".
:::

:::cifra
**4 frases enseñadas · 8 respuestas derivadas · 1 flecha que no sube**
:::

### Parte 2 · La pirámide del valor

:::fase Paso 9 · Una acción sola
**Qué se ve:** una tarjeta, sola, en el centro de la pantalla: "**Pasar dos horas en una sala de espera, acompañando a
alguien a una cita médica.**" Pregunta: "Si tuvieran que hacerlo mañana, ¿cuántas ganas tendrían?" **1** Ninguna ·
**2** Pocas · **3** Algunas · **4** Bastantes · **5** Muchas.
**Nota para Leo:** tono neutro. No dar más contexto: es una acción sin red. Suele salir 1 o 2. Si alguien pregunta "¿a
quién?", decir "a alguien" y seguir.
:::

:::fase Paso 10 · La misma acción, dentro de la pirámide
**Qué se ve:** Leo pide: "Piensen en una persona concreta que les importe mucho. No digan quién". Pausa de 5 segundos.
Después, la pirámide del original se arma de arriba abajo, una frase por clic:
1. Arriba: "**Contribuir al bienestar de otros.**" (El valor.)
2. Al medio: "Una forma de contribuir es **acompañar**." (La dirección; al lado, en gris, las otras dos del original:
   cuidar y formar.)
3. Abajo, la misma tarjeta del paso 9: "**Pasar dos horas en una sala de espera, acompañando a esa persona a una cita
   médica.**" Una línea la une con "acompañar".
4. Debajo: "Dos horas de sala de espera son una forma de acompañar a esa persona. Acompañarla es una forma de contribuir
   a su bienestar."
La misma escala de 1 a 5.
**Nota para Leo:** las dos horas no cambiaron. No hay premio nuevo ni nadie que mire. Lo único que cambió es **a qué
pertenece** la acción. Es la misma estructura que los ZIMA: la acción es un LUSO; el valor, un ZIMA.
:::

:::fase Paso 11 · Resultados: la acción cambió de valor
**Qué se ve:** dos barras: la acción sola (paso 9) y la acción dentro de la pirámide (paso 10). Al lado, en pequeño, el
árbol de los ZIMA del paso 8. Por clics:
1. "Las dos horas de espera fueron las mismas."
2. "En el paso 10 la acción pasó a **pertenecer** a algo que les importa."
3. "Lo que vale el valor **bajó** hasta la acción, como el brillo de los ZIMA bajó hasta NIRA." La flecha verde del paso
   8 se superpone a la pirámide, de arriba abajo.
4. "Y el valor no se ganó con puntos: es una consecuencia **construida con palabras**. Eso es el **augmenting** del lab
   07, organizado en una jerarquía."
**Patrón esperado:** la barra del paso 10 es más alta que la del paso 9.
**Nota para Leo:** citar a Luciano (2017): la función "de arriba" (la que integra) transforma la función de lo que está
en los niveles de abajo. Por eso, en ACT, el trabajo con valores no busca que la acción sea agradable, sino que tenga
**sentido**: que pertenezca.
:::

:::consigna
**La acción no cambió. Cambió a qué pertenece.**

Lo que vale el valor baja hasta la acción, como el brillo de los ZIMA bajó hasta NIRA.
:::

:::fase Paso 12 · Desde abajo: una acción nueva
**Qué se ve:** la pirámide del paso 10, completa, con sus tres direcciones (cuidar, acompañar, formar). Aparece una
tarjeta nueva, que nunca estuvo en la pirámide: "**Repasar la tarea con un sobrino sin darle la respuesta.**" Dos
preguntas:
1. "¿A qué dirección pertenece?" Opciones: Cuidar · Acompañar · Formar · A más de una.
2. "Entonces, ¿es una forma de contribuir al bienestar de otros?" Opciones: Sí · No · No se puede saber.
Después, la tarjeta se coloca donde dijo la clase y la flecha verde baja hasta ella.
**Nota para Leo:** es la fase 5 del original ("desde abajo"), pero ahora la clase **deriva**: nadie le dijo que repasar
la tarea fuera contribuir. Si eligen "a más de una", mejor todavía: una acción puede pertenecer a varias direcciones; la
pirámide es una red, no un árbol con una sola rama por hoja.
:::

### Parte 3 · Lo que no sube

:::fase Paso 13 · Hoy no fuiste
**Qué se ve:** la pirámide. La tarjeta de la sala de espera se tacha con una línea roja. Texto: "El jueves te quedaste
dormido y no fuiste a la cita." Pregunta: "¿Dejó de importarte contribuir al bienestar de otros?" Opciones: Sí · No · No
se puede saber.
Después, por clics:
1. El recuerdo del paso 7: "Este LUSO tiene alas → ¿los ZIMA tienen alas? No se puede saber". "Lo que le pasa a un
   miembro no sube."
2. Una flecha roja que intenta subir desde la tarjeta tachada hasta la cima, con la frase que dice mucha gente: "**No
   fui. Soy un desastre. En verdad no me importa nadie.**"
3. "Eso es tratar la jerarquía como si fuera **coordinación**: la falla de una acción se vuelve el valor, o el yo."
**Nota para Leo:** casi toda la clase dirá "no". Remarcar que es fácil responder bien sobre los ZIMA y sobre un
desconocido, y muy difícil cuando la acción es propia y la persona importa. Es el puente al lab 09.
:::

:::fase Paso 14 · La meta se tacha, el valor no
**Qué se ve:** dos tarjetas, una al lado de la otra:
- "**Acompañar a mamá a la cita del jueves.**" Con una casilla que se marca: hecho.
- "**Contribuir al bienestar de otros.**" Con una casilla que no se puede marcar.
Pregunta: "¿Cuándo terminan de contribuir al bienestar de otros?" Opciones: Cuando haga todas las acciones · Nunca:
siempre hay una acción más · No se puede saber.
Después: "Una **meta** es un miembro: se cumple y se tacha. Un **valor** es una categoría: no se termina sumando
miembros".
**Nota para Leo:** es lo que dice el árbol de los ZIMA: nadie diría que "terminó" los ZIMA por haber visto un LUSO y un
NIRA. Por eso, en consulta, cumplir una meta no agota un valor, y fallar una meta tampoco lo anula.
:::

:::fase Paso 15 · Si nadie fuera a enterarse nunca (otra vez)
**Qué se ve:** vuelve la pregunta del paso 2: "Si nadie fuera a enterarse nunca, ¿seguirías pasando esas dos horas en la
sala de espera?". Opciones: Sí · No · No sé. Debajo, dos pirámides pequeñas, por clics:
1. La acción que pertenece a "**que me vean como buena persona**": si nadie se entera, la cima desaparece, y con ella lo
   que valía la acción. Es **pliance** (lab 07).
2. La acción que pertenece a "**contribuir al bienestar de esa persona**": si nadie se entera, la cima sigue ahí. La
   consecuencia está **en hacer la acción**.
**Nota para Leo:** la misma acción, con dos cimas distintas, tiene funciones distintas. Esto conecta con el lab 06: algo
que importa más que tener razón puede cambiar una elección. Y advertir la trampa: "debo contribuir al bienestar de otros"
dicho como obligación pone un "debo" en la cima; ya no es un valor, es una regla (se vuelve a ver en la página 5).
:::

:::consigna
**¿Qué hay en la cima?**

Si en la cima está "que me vean", la acción vale mientras alguien mira. Si está lo que te importa, vale aunque nadie se
entere.
:::

### Cierre

:::fase Paso 16 · Adelanto: ¿dónde estás tú en la pirámide?
**Qué se hace:** dos frases en pantalla:
- "**Soy un fracaso.**"
- "**Tengo el pensamiento de que soy un fracaso.**"
Pregunta: "¿En cuál el pensamiento es **una parte de ti** y no **todo tú**?" Opciones: En la primera · En la segunda · No
se puede saber. La clase responde y Leo marca. No se comenta.
**Para qué:** un gancho hacia el laboratorio 09 (la fábrica del yo): el yo como la cima de una jerarquía que contiene
pensamientos, en lugar de estar coordinado con ellos. No se explica aquí.
:::

:::consigna
**¿Dónde estás tú en la pirámide?**

Lo veremos en el laboratorio 09.
:::

:::nota-desarrollo Fallos del experimento original (para la sesión de código)
Revisión de `valores.html` y `js/valores.js` en el repo `RFT-Web-Leo`. Se conservan la pirámide valor → direcciones →
acciones, los dos valores, sus direcciones y sus acciones, y la idea de construir la red desde arriba y desde abajo. Se
corrigen estos fallos:

1. **El alumno no deriva nada.** Elige un valor, elige direcciones de una lista y elige acciones de otra lista. Todas las
   relaciones vienen dadas; no hay una sola pregunta cuya respuesta no se haya mostrado antes. El marco de jerarquía
   nunca se pone a prueba.
2. **No muestra ninguna propiedad de la jerarquía.** Ni la asimetría (pertenece a / contiene), ni la combinatoria (acción
   → dirección → valor), ni que las funciones bajen y no suban.
3. **Dice que hay augmenting, pero no lo muestra.** La fase 4 explica que los valores son "nudos augmenting" que "hacen
   que ciertas acciones sean preferibles", pero en ningún momento se mide si una acción cambió de función al entrar en
   la pirámide. El efecto se afirma; no se vive.
4. **La fase "desde abajo" es una búsqueda en una tabla.** La fase 5 toma las acciones elegidas y busca en `valoresData`
   a qué dirección y valor pertenecen. El sistema "reconstruye" el valor; el alumno no hace nada.
5. **Las acciones son siempre agradables o neutras.** "Escuchar sin interrumpir" o "Recordar fechas importantes" ya
   valen algo por sí mismas: no hay forma de ver qué agrega el valor. Se eligen acciones que **cuestan**.
6. **Falta lo clínico.** No distingue meta de valor, ni valor de regla ("debo"), ni lo que pasa cuando una acción falla.
   Es justo donde la jerarquía importa en consulta.
7. **Emojis** (🤝, 🧭, ✨, 🔄) y lenguaje vago ("nudos augmenting", "la red se reorganiza"). La nueva versión no usa
   emojis y nombra cada propiedad.
:::

:::nota-desarrollo Especificaciones (para el prototipo)
- **Reutilizar el motor del lab 02** (`public/js/itaca-lab02-experimento.js`), la escala de 1 a 5 de los labs 04 y 05, y
  las preguntas de tres opciones del lab 03 (Sí · No · No se puede saber). Lo nuevo de este lab:
  1. **Árbol que se dibuja** (paso 8) a partir de las cuatro frases enseñadas, con las respuestas de la clase en cada
     nodo. Dos tipos de flecha: verde que baja (propiedad que se transforma) y una que sube y se detiene con "?" (propiedad
     que no se transforma).
  2. **Pirámide de tres niveles** (pasos 10 a 15) que se arma de arriba abajo, una frase por clic. Las direcciones que no
     se usan quedan en gris. La tarjeta nueva del paso 12 se coloca donde votó la clase (o en dos direcciones, si votó
     "a más de una").
  3. **Tarjeta tachada** (paso 13) y flecha roja que intenta subir.
  4. **Casilla que se marca y casilla que no se puede marcar** (paso 14): la segunda no responde al clic (con un texto
     alternativo que lo diga, para lectores de pantalla).
  5. **Dos pirámides pequeñas** lado a lado (paso 15).
- **Regla de Leo para el modo presentación (9 de diciembre de 2026, vale para todos los labs):** cada paso cabe
  **entero en una pantalla, sin scroll**, también en los pasos más cargados (el árbol del paso 8, la pirámide de los
  pasos 10 a 15 y las dos pirámides del paso 15). La barra superior se oculta y aparece solo al pasar el mouse por
  arriba. El indicador "Paso N" de abajo desaparece o queda mínimo. Hay una opción de pantalla completa (tecla F). Si un
  paso no cabe, se reparte en más clics; no se achica la letra por debajo de lo legible en un proyector.
- **Rutas:** `/itaca/docente/lab-08` (modo presentación) y `/itaca/08-valores/experimento` (alumno). Las dos con
  `sinWhatsApp`.
- **Registro por ensayo:** paso, tipo de pregunta (derivación, propiedad que baja, propiedad que sube, escala), respuesta
  y tiempo de respuesta en milisegundos.
- **Privacidad:** en la parte 2 **no hay campo de texto**. Nadie escribe el nombre de la persona en la que piensa.
- **Accesibilidad:** el árbol y la pirámide tienen una descripción en texto; las animaciones de flechas se apagan con
  `prefers-reduced-motion`.
- **Sin** `onclick`, scripts en línea ni estilos en línea (CSP).
- **Docente: no se guarda nada. Alumno:** se guarda el paso y las respuestas solo en su navegador (localStorage).
- **Pendiente:** el orden de la parte 2 es fijo (primero la acción sola, después en la pirámide). En un estudio se usarían
  grupos distintos; aquí la diferencia puede deberse en parte a pensar en una persona querida, no solo a la jerarquía. Se
  comenta en la página 2.
:::

---

## 2 · Qué acaba de pasar (en clase)

:::resultado Si la clase respondió "no se puede saber" en el paso 7
Les di una propiedad a los ZIMA, y la bajaron sin dudar hasta NIRA. Les di una propiedad a un LUSO, y no la subieron a los
ZIMA. Nadie les enseñó esa regla con estas palabras: la trajeron de toda una vida diciendo "Toby es un perro" sin pensar
que todos los perros se llaman Toby. Eso es el **marco de jerarquía**.
:::

:::resultado Si alguien respondió "sí" a "¿los ZIMA tienen alas?"
Es muy común, y es justo el error que interesa. Responder "sí" es tratar "es un tipo de" como si fuera "es igual a": la
propiedad viaja en las dos direcciones, como en la coordinación. En la investigación pasa sobre todo con la jerarquía de
"parte de", que es menos clara en la vida diaria (Stewart et al., 2018). Y en consulta pasa todo el tiempo: "fallé en
esto" sube hasta "soy un fracaso".
:::

:::resultado Si las ganas subieron en el paso 10
La sala de espera fue la misma. Lo que cambió es que la acción pasó a pertenecer a algo que les importa. Lo que vale el
valor bajó hasta la acción, igual que el brillo de los ZIMA bajó hasta NIRA. Eso es el augmenting del lab 07 organizado en
una jerarquía: un valor.
:::

:::resultado Si las ganas no subieron, o subieron poco
También enseña algo. Puede que la pirámide se sintiera como impuesta ("contribuir al bienestar de otros" no es lo que a
mí me importa), y un valor que no es propio no tiene nada que hacer bajar. O puede que pensar en una persona querida haya
subido las ganas por sí solo, sin la pirámide. El experimento de clase no separa las dos cosas: es una demostración, no
una medida.
:::

### Las tres propiedades, en jerarquía

:::definicion Marco de jerarquía
Responder a un estímulo como **perteneciente a** otro, o **incluido en** otro: "es un tipo de", "es parte de", "pertenece
a". En el experimento: "un LUSO es un tipo de VORK". También se le llama marco de inclusión o de pertenencia.
:::

:::definicion Implicación mutua asimétrica
En la jerarquía, la relación vuelve, pero como **otra** relación: si A pertenece a B, entonces B **contiene** a A (no "B
pertenece a A"). En la coordinación, en cambio, vuelve la misma ("Toby es Pancho" → "Pancho es Toby").
:::

:::definicion Implicación combinatoria en jerarquía
Si A pertenece a B y B pertenece a C, entonces A pertenece a C. En el experimento: LUSO → VORK → ZIMA. Y también lo que
no se puede derivar: de "LUSO pertenece a VORK" y "PELT pertenece a ZIMA" no sale ninguna relación entre LUSO y PELT.
:::

:::definicion Transformación de funciones en jerarquía
Las propiedades de la categoría pasan a todos sus miembros ("todos los ZIMA brillan" → NIRA brilla). Las de un miembro
**no** pasan a la categoría ni a los otros miembros ("este LUSO tiene alas" → no se puede saber si los ZIMA tienen alas).
:::

:::definicion Valor (desde la RFT)
Una consecuencia construida con palabras (augmenting) que está en la **cima** de una red jerárquica de acciones. Como está
arriba, le da su función a todo lo que le pertenece: una acción costosa pasa a valer algo porque es "una forma de"
aquello que importa. En las diapositivas de Leo, con Villatte (2016): "cualidades de acción amplias y estables que se
ubican en la cima de una red jerárquica de relaciones", cuya función augmental "establece funciones apetitivas" en las
conductas enmarcadas en esa jerarquía.
:::

:::red Lo que pasó, explicado
- **Parte 1:** cuatro frases de "es un tipo de" formaron un árbol de tres niveles. La clase derivó la asimetría
  (ZIMA no es un tipo de VORK) y la combinatoria (LUSO es un tipo de ZIMA). Una propiedad de la cima bajó a todos; una
  propiedad de abajo no subió.
- **Parte 2:** una acción costosa, sola, valió poco. Dentro de la pirámide (acción → acompañar → contribuir al bienestar
  de alguien concreto), la misma acción valió más. La función de la cima bajó hasta ella. Después, una acción nueva se
  ubicó sola en la pirámide (derivación) y recibió la misma función.
- **Parte 3:** una acción que falla no cambia el valor, porque lo de abajo no sube. Una meta se tacha; un valor no se
  termina. Y la misma acción vale distinto según qué haya en la cima: "que me vean" o lo que importa.
:::

### Por qué importa

:::teoria
En el lab 07 vimos el augmenting: unas palabras ("cada punto es un minuto antes para la pausa") cambian cuánto vale una
consecuencia. Pero en la vida nadie nos dice, acción por acción, cuánto vale. ¿Cómo es que lavar los platos, sentarse en
una sala de espera o decir "no sé" pueden valer tanto para alguien?

La respuesta de este lab: porque **pertenecen** a algo. Cuando una acción entra en una red jerárquica bajo una
consecuencia construida verbalmente ("contribuir al bienestar de los que quiero"), recibe su función, como NIRA recibió el
brillo de los ZIMA. No hace falta un premio para cada acción: alcanza con que pertenezca. Eso es un valor.

Y la jerarquía explica también lo que pasa cuando algo falla. Si "no fui a la cita" se trata como un miembro, no sube: el
valor sigue ahí, y la próxima acción también le pertenece. Si se trata como coordinación ("no fui = no me importa = soy un
desastre"), la falla sube hasta la cima y la contamina.
:::

:::ejemplo En la vida cotidiana
Un corredor aficionado se levanta a las 6 de la mañana en invierno. Levantarse con frío no tiene nada de agradable. Pero
"levantarme a las 6" es una forma de "entrenar para la maratón", que es una forma de "cuidar mi salud", que es una forma
de "estar bien para mis hijos". La función de arriba baja hasta el despertador. Y un día que se queda dormido, si la
jerarquía se mantiene, es eso: un día. No es "no sirvo para esto".
:::

:::reflexion
Piensa en algo que haces aunque no te guste, y pregúntate: ¿a qué pertenece? Si la respuesta es "a que nadie me diga
nada", ¿qué pasaría si nadie dijera nada nunca más?
:::

:::idea-clave
En la jerarquía, las funciones **bajan** de la categoría a sus miembros, pero **no suben**. Un valor es una categoría
construida con palabras: le da su función a las acciones que le pertenecen, y no se termina ni se rompe cuando una acción
se cumple o falla.
:::

:::puente
En el **laboratorio 09 · La fábrica del yo** verás qué pasa cuando en la cima de la pirámide estás tú: el yo como
contexto que contiene pensamientos, en lugar de ser cada uno de ellos.
:::

---

## 3 · Teoría y video (después de clase)

### Valores y jerarquía en la investigación

:::linea-tiempo
- **1999 · Hayes, Strosahl y Wilson.** La primera edición de *Acceptance and commitment therapy* pone los valores en el
  centro del tratamiento: direcciones elegidas que dan sentido a la conducta.
- **2001 · Hayes, Barnes-Holmes y Roche.** *Relational Frame Theory* describe el marco de jerarquía como una familia de
  marcos y define el augmenting como seguimiento de reglas que cambia el valor de las consecuencias.
- **2009 · Plumb, Stewart, Dahl y Lundgren.** Revisan el concepto de valor en el análisis de conducta clínico y lo
  explican con la RFT. [verificar: título y revista]
- **2009 · Wilson y DuFrene.** Definen los valores como consecuencias elegidas y construidas verbalmente, de patrones de
  actividad que no se terminan, cuyo refuerzo está en la propia actividad.
- **2011 · Luciano y colaboradores.** Un estudio con adolescentes compara intervenciones de defusión con y sin marco
  jerárquico (yo que contiene los pensamientos), conectadas con los valores.
- **2012 · Gil, Luciano, Ruiz y Valdivia-Salas.** Primera demostración experimental de transformación de funciones a
  través de relaciones jerárquicas (frío, pesado, dulce) en una red de estímulos arbitrarios. Es la base de la parte 1 de
  este lab. (La tesis de Enrique Gil, de 2011, está en la biblioteca de Leo.)
- **2014 · Slattery y Stewart.** Muestran la clasificación jerárquica como un marco relacional: implicación mutua
  asimétrica, combinatoria y transformación de funciones en categorías arbitrarias. [verificar: detalles del
  procedimiento]
- **2016 · Törneke, Luciano, Barnes-Holmes y Bond.** Los tres pasos de la RFT para la clínica; el tercero es construir
  jerarquías con lo que la persona valora.
- **2017 · Luciano.** La jerarquía y la coherencia como las claves del yo y de responder a la propia conducta: la función
  "de arriba" transforma la de todo lo que está debajo.
- **2018 · Stewart, Slattery, Chambers y Dymond.** Con la jerarquía de "parte de", la asimetría aparece, pero la
  transformación de funciones no es tan ordenada: muchos participantes transfieren hacia arriba también.
:::

:::comparacion Coordinación, jerarquía y comparación
| | Coordinación | Jerarquía | Comparación |
|---|---|---|---|
| **Ejemplo** | "Toby es Pancho" | "Toby es un perro" | "1 es menor que 10" |
| **Implicación mutua** | Vuelve igual | Vuelve como otra relación ("contiene") | Vuelve como la opuesta ("mayor que") |
| **Implicación combinatoria** | A = B, B = C → A = C | A ⊂ B, B ⊂ C → A ⊂ C | A < B, B < C → A < C |
| **Transformación de funciones** | En las dos direcciones, igual | De la categoría a sus miembros; no sube | Más o menos intensa según el orden |
| **Dónde se vio** | Labs 01 y 02 | Hoy | Labs 03 y 04 |
:::

:::comparacion Meta, valor y regla
| | Meta | Valor | Regla ("debo") |
|---|---|---|---|
| **Lugar en la pirámide** | Un miembro de abajo | La cima | Una cima que en realidad es "que me aprueben" o "no fallar" |
| **¿Se termina?** | Sí: se cumple y se tacha | No: siempre hay una acción más | Se cumple, pero vuelve a exigir |
| **Si falla una acción** | Se falló esa meta | El valor sigue | Se vive como haber fallado la regla, o a quien la dio |
| **Qué mantiene la conducta** | Llegar | Hacer la acción (la consecuencia está en ella) | La aprobación o evitar el reproche (pliance) |
| **Ejemplo** | "Acompañar a mamá a la cita del jueves" | "Contribuir al bienestar de los que quiero" | "Un buen hijo siempre acompaña a su madre" |
:::

:::teoria Qué es un valor, desde la RFT
Desde la RFT, un valor no es un sentimiento ni una creencia. Es una **conducta verbal** con dos ingredientes que ya
conocemos:

1. **Augmenting (lab 07).** Las palabras construyen una consecuencia, o cambian cuánto vale una que ya existe.
   "Contribuir al bienestar de los que quiero" no es algo que se pueda tocar, pero puede funcionar como reforzador.
2. **Jerarquía (este lab).** Esa consecuencia se pone en la cima de una red: direcciones ("acompañar", "cuidar",
   "formar") y, debajo, acciones concretas. Como las funciones bajan, cada acción que entra en la red recibe la función
   de la cima.

Por eso los valores tienen tres características que se vieron en el experimento:

- **Son generativos:** una acción nueva, que nunca se relacionó con el valor, recibe su función apenas se la ubica en la
  pirámide (paso 12). No hace falta un premio para cada acción.
- **No se terminan:** una categoría no se completa sumando miembros (paso 14). Por eso, en ACT, el valor es una
  dirección y la meta es un punto del camino.
- **Resisten las fallas:** lo de un miembro no sube (paso 13). Un día malo no anula el valor, si la jerarquía se
  mantiene.

**Cualidad de acción, no estado.** Las diapositivas de Leo (con Villatte, 2016) ponen en la cima una **cualidad de
acción**: "atento", "honesto", "responsable". Es más que una cuestión de estilo: "ser un buen padre" se parece a una
meta o a un juicio (se puede "no ser"), y lo que se puede no ser invita a que las fallas suban. "Criar de forma atenta"
es una cualidad que cada acción puede tener o no, sin que la cima se derrumbe.

Lo que el experimento de clase **no** muestra: que estos efectos duren, ni que se puedan separar del efecto de pensar en
una persona querida. Para eso están los estudios de la línea de tiempo.
:::

:::teoria Por qué importa en clínica
En consulta, la jerarquía aparece en tres lugares:

1. **Cuando algo falla.** "No fui a la cita, soy un mal hijo." Lo de abajo subió a la cima. La intervención no es
   discutir si es buen o mal hijo (eso agrega relaciones a la red, lab 05), sino **restituir la jerarquía**: "No fuiste
   a esa cita. ¿Te sigue importando acompañarla? ¿Cuál es la próxima forma de hacerlo?".
2. **Cuando el valor es una regla.** "Debo ser buena hija" pone en la cima la aprobación o el miedo al reproche. La
   conducta puede ser la misma (ir a la cita), pero se sostiene por pliance, con la rigidez que vimos en el lab 07. La
   pregunta de apertura ("si nadie fuera a enterarse nunca…") ayuda a distinguirlo.
3. **Cuando el malestar entra en la pirámide.** Si "pasar dos horas en una sala de espera con angustia" se ubica debajo
   de "acompañar a mamá", la angustia también pertenece a algo que importa. Es lo que en ACT se llama **disposición**: no
   se elige la angustia, se elige la acción que la incluye. Los tres pasos de Törneke et al. (2016) terminan justamente
   en construir esas jerarquías con la persona.

Las diapositivas de Leo resumen qué marco usar para cada pregunta al explorar valores (Villatte et al., 2016):

| Marco | Para qué | Pregunta |
|---|---|---|
| Coordinación | Encontrar lo común | "¿Qué tienen en común todas estas acciones, metas o intereses?" |
| Distinción | Encontrar lo propio | "¿Por qué este objetivo y no otro?" |
| **Jerarquía** | **Encontrar el propósito superior** | **"¿De qué es parte esta acción? ¿A qué contribuye?"** |
| Deíctico | Encontrar fuentes de significado | "Si le preguntaras a tu mejor amigo qué es lo más importante para ti, ¿qué diría?" |

El terapeuta evoca la transformación de funciones construyendo jerarquías donde la cima es una cualidad de acción, y
evalúa qué tan consistente y fuerte es esa jerarquía (diapositiva 138).
:::

:::idea-clave
Un valor es augmenting organizado en una jerarquía: una consecuencia construida con palabras, en la cima, que le da su
función a cada acción que le pertenece. La jerarquía explica por qué una acción pequeña puede valer tanto, por qué un
valor no se termina y por qué una falla no tendría que subir hasta la cima.
:::

### Video

:::video Un «es» que solo baja: valores y jerarquía
**Duración:** 4 minutos aprox.
**Resumen:** qué hizo la clase con los ZIMA, las tres propiedades de la jerarquía, cómo una sala de espera cambia de
valor al entrar en una pirámide, y por qué "no fui" no tendría que volverse "soy un mal hijo".
:::

:::guion Guion para que Leo grabe (no se publica)
**Duración total:** 3:45 a 4:10. Tono: cercano y preciso. Formato: pantalla dividida, arriba la animación de la clase
grabada en pantalla, abajo Leo a cámara. Lo que se reutiliza está marcado con **[paso N]**.

**0:00 – 0:25 · Gancho**
"Toby es Pancho. Entonces Pancho es Toby. Toby es un perro. Entonces… ¿un perro es Toby? No. La misma palabra, 'es', y
hace dos cosas completamente distintas. Una de ellas explica por qué haces cosas que no te gustan."
*Visual: [paso 3] las dos frases.*

**0:25 – 1:15 · Los ZIMA**
"Te enseñé cuatro frases: un VORK es un tipo de ZIMA, un LUSO es un tipo de VORK… Y respondiste ocho preguntas que nadie
te enseñó. Un LUSO es un tipo de ZIMA: sí. Un ZIMA es un tipo de VORK: no, un ZIMA contiene a los VORK. Después te dije
que todos los ZIMA brillan, y le diste el brillo a NIRA sin dudar. Y cuando te dije que un LUSO tenía alas, no se las
diste a los ZIMA. Las propiedades bajan; no suben. Eso es el marco de jerarquía."
*Visual: [paso 8] el árbol con la flecha verde y la que se detiene.*

**1:15 – 2:05 · La sala de espera**
"Ahora, algo que importa. Pasar dos horas en una sala de espera. ¿Ganas? Pocas. Ahora piensa en alguien que quieres.
Esas dos horas son una forma de acompañarla. Acompañarla es una forma de contribuir a su bienestar. ¿Ganas? Las dos
horas son las mismas. Lo que cambió es a qué pertenecen. Lo que vale la cima bajó hasta la acción, como el brillo de los
ZIMA. Eso es un valor: el augmenting del laboratorio anterior, organizado en una jerarquía."
*Visual: [pasos 9 a 11] la tarjeta sola, la pirámide, las dos barras.*

**2:05 – 2:50 · Lo que no sube**
"Ahora, el jueves te quedaste dormido y no fuiste. ¿Dejó de importarte? No. Lo que le pasa a un miembro no sube, igual
que las alas del LUSO. Pero mira lo que dice mucha gente: 'no fui, soy un desastre, en verdad no me importa nadie'. La
falla subió hasta la cima. Es tratar la jerarquía como si fuera coordinación."
*Visual: [paso 13] la tarjeta tachada y la flecha roja.*

**2:50 – 3:35 · Meta, valor y regla**
"Acompañar a tu mamá el jueves es una meta: se cumple y se tacha. Contribuir al bienestar de los que quieres no se tacha
nunca: siempre hay una acción más. Y una última pregunta: si nadie fuera a enterarse nunca, ¿lo seguirías haciendo? Si
en la cima está 'que me vean', no. Si está lo que te importa, sí. La acción es la misma; lo que hay en la cima, no."
*Visual: [pasos 14 y 15].*

**3:35 – 4:00 · Cierre**
"Y si en la cima de la pirámide estuvieras tú… ¿los pensamientos serían tú, o algo que tú tienes? Eso es el laboratorio
nueve."
*Visual: [paso 16].*
:::

### Glosario

:::glosario
- **Marco de jerarquía:** responder a un estímulo como perteneciente a otro o incluido en otro ("es un tipo de", "es parte
  de"). También: marco de inclusión o de pertenencia.
- **Clase y miembro:** la jerarquía de "es un tipo de" (un LUSO es un tipo de VORK).
- **Todo y parte:** la jerarquía de "es parte de" (una rueda es parte de un auto).
- **Implicación mutua asimétrica:** la relación vuelve como otra relación ("pertenece a" → "contiene").
- **Transformación de funciones en jerarquía:** las propiedades de la categoría pasan a sus miembros; las de un miembro no
  pasan a la categoría.
- **Augmenting:** seguir una regla que cambia cuánto vale una consecuencia, o que construye una nueva (lab 07).
- **Valor:** consecuencia construida verbalmente que está en la cima de una red jerárquica de acciones y les da su
  función.
- **Dirección:** nivel intermedio de la pirámide: una forma amplia de vivir un valor ("acompañar", "decir la verdad").
- **Meta:** un resultado concreto que se puede cumplir y tachar; un miembro de la pirámide.
- **Disposición (willingness):** elegir una acción valiosa que incluye malestar, sin esperar a que el malestar se vaya.
- **Pliance:** seguir una regla por las consecuencias que da quien la dio (aprobación, evitar el reproche) (lab 07).
:::

---

## 4 · Práctica (después de clase)

### Preguntas de repaso

:::pregunta 1
Te enseñan que "un BRAK es un tipo de MOLE". ¿Qué se deriva?

- a) Un MOLE es un tipo de BRAK.
- b) Un MOLE contiene a los BRAK.
- c) Un BRAK es igual a un MOLE.
- d) Nada.

**Respuesta: b).**
En la jerarquía, la relación vuelve, pero como otra relación: "pertenece a" vuelve como "contiene". La a) es el error de
tratar la jerarquía como coordinación; la c) también.
:::

:::pregunta 2
"Todos los MOLE son venenosos." "Un BRAK es un tipo de MOLE." ¿Un BRAK es venenoso?

- a) Sí.
- b) No.
- c) No se puede saber.

**Respuesta: a) Sí.**
Las propiedades de la categoría bajan a sus miembros. Es transformación de funciones a través de la jerarquía, como el
brillo de los ZIMA que llegó a NIRA.
:::

:::pregunta 3
"Este BRAK es azul." "Un BRAK es un tipo de MOLE." ¿Los MOLE son azules?

- a) Sí.
- b) No.
- c) No se puede saber.

**Respuesta: c) No se puede saber.**
Lo de un miembro no sube a la categoría. Responder "sí" es tratar "es un tipo de" como "es igual a".
:::

:::pregunta 4
¿Por qué "1 es menor que 10" no es un ejemplo de jerarquía?

**Respuesta comentada:**
Porque 1 no **pertenece** a 10 ni es **un tipo de** 10: los dos están en una misma dimensión (cantidad) y uno tiene menos
que el otro. Eso es comparación (lab 03). Un ejemplo de jerarquía con números sería "el 7 es un número primo": el 7
pertenece a la categoría de los primos, y lo que vale para todos los primos (solo se dividen por 1 y por sí mismos) vale
para el 7.
:::

:::pregunta 5
En el paso 10, las ganas de pasar dos horas en la sala de espera subieron. ¿Qué explica la subida, según la RFT?

- a) Que la acción se volvió más agradable.
- b) Que apareció un premio por hacerla.
- c) Que la acción pasó a pertenecer a una consecuencia construida verbalmente, y su función bajó hasta ella.
- d) Que alguien iba a mirar.

**Respuesta: c).**
Las dos horas siguen siendo dos horas, sin premio ni público. Lo que cambió es su lugar en una red jerárquica. La
función de la cima (el valor) se transformó en la acción. Es augmenting organizado en una jerarquía.
:::

:::pregunta 6
¿Cuál es la diferencia entre una meta y un valor, en términos de jerarquía?

**Respuesta comentada:**
Una meta es un **miembro** de la pirámide: algo concreto que se cumple y se tacha ("acompañar a mamá el jueves"). Un
valor es la **categoría** de arriba: no se termina sumando miembros, porque siempre puede haber una acción más que le
pertenezca. Por eso cumplir una meta no agota un valor, y fallar una meta no lo anula.
:::

:::pregunta 7
Una consultante dice: "Debo ser una buena madre". Sus acciones se parecen a las de alguien que valora cuidar a sus hijos.
¿Qué pregunta ayuda a distinguir si funciona como valor o como regla?

**Respuesta comentada:**
Preguntas que cambien la consecuencia social: "Si nadie fuera a enterarse nunca de lo que haces por tus hijos, ¿qué
seguirías haciendo igual?" o "¿Qué pasa por dentro cuando no lo haces?". Si la conducta depende de la mirada de otros, o
si fallar se vive como culpa ante alguien, la cima probablemente es la aprobación (pliance). Si la conducta se sostiene
sin público y fallar se vive como "quiero volver a intentarlo", se parece más a un valor. Ojo: no es una cosa o la otra;
la misma acción puede estar bajo varias cimas a la vez.
:::

:::pregunta 8
Verdadero o falso: "Si una persona valora contribuir al bienestar de otros, todas las acciones que le pertenecen serán
agradables".

**Respuesta: falso.**
El valor no hace agradable la acción; le da **sentido** (le transforma la función). Las dos horas de sala de espera
pueden seguir siendo aburridas o angustiosas. Lo que cambia es que pertenecen a algo que importa, y por eso se eligen
igual. En ACT, eso es la disposición.
:::

### Ejercicios aplicados

:::ejercicio 1 · ¿Coordinación, jerarquía o comparación?
Para cada frase, di qué marco es y qué se deriva al darla vuelta.

1. "Lucía es mi hermana."
2. "La ansiedad es una emoción."
3. "Mi hermana es más responsable que yo."
4. "Esta discusión es parte de nuestra relación."
5. "Soy un fracaso."

**Solución:**
1. **Coordinación** (si "mi hermana" nombra a una sola persona): "mi hermana es Lucía".
2. **Jerarquía** (clase y miembro): "las emociones incluyen a la ansiedad", no "las emociones son ansiedad".
3. **Comparación:** "yo soy menos responsable que mi hermana".
4. **Jerarquía** (todo y parte): "nuestra relación incluye esta discusión", no "nuestra relación es esta discusión". Es
   una forma útil de hablar de una pelea en terapia de pareja.
5. Depende de cómo funcione. Dicha desde la fusión, es **coordinación** ("yo = fracaso": todo lo del fracaso pasa al yo).
   Si se trabaja como "tengo el pensamiento de que soy un fracaso", se acerca a la **jerarquía** (el pensamiento es una
   parte de mí). Es el tema del lab 09.
:::

:::ejercicio 2 · Arma una pirámide con un consultante
Un consultante, Bruno, dice: "Odio mi trabajo. Lo único bueno es el sueldo, que me sirve para pagar el colegio de mi hija
y que tenga las oportunidades que yo no tuve".

1. Dibuja una pirámide de tres niveles con lo que dice Bruno (valor, dirección, acciones).
2. ¿Qué acción de su trabajo, hoy vivida como "odiosa", podría recibir otra función al ubicarse en la pirámide?
3. ¿Qué pasaría si un día comete un error en el trabajo y dice "no sirvo para nada, soy un mal padre"?

**Solución (una posible):**
1. **Valor:** "darle a mi hija oportunidades" (o "cuidar el futuro de mi hija"). **Dirección:** "sostener a mi familia".
   **Acciones:** levantarse temprano, aguantar una reunión larga, terminar un informe.
2. "Aguantar una reunión larga" sola es solo aburrida. Como "una forma de sostener a mi familia, que es una forma de
   darle oportunidades a mi hija", recibe la función de la cima. Sigue siendo aburrida, pero tiene sentido. Ojo: no se
   trata de convencerlo de que le guste su trabajo.
3. El error es un miembro que falla, y subió hasta el valor y hasta el yo ("mal padre"). La intervención es restituir la
   jerarquía: "Cometiste un error en el informe. ¿Te sigue importando el futuro de tu hija? ¿Cuál es la próxima acción
   que le pertenece?".
:::

---

## 5 · En sesión clínica y lecturas (después de clase)

:::teoria
En el laboratorio, el brillo de los ZIMA bajó hasta NIRA, pero las alas del LUSO no subieron. Y una sala de espera
aburrida cambió de valor al entrar en una pirámide. En consulta, las dos cosas aparecen todo el tiempo: personas que
sostienen acciones costosas porque pertenecen a algo, y personas en las que una sola falla sube hasta la cima y la
derrumba.

Estas viñetas son ilustrativas: no corresponden a personas reales.
:::

:::vineta-clinica 1 · «Soy un mal padre»
**Situación.** Andrés, de 38 años, llega a la sesión abatido. El sábado le gritó a su hijo de 6 años porque tardaba en
ponerse los zapatos. "Soy un mal padre. Mi padre me gritaba, y yo hago lo mismo. No sirvo para esto."

**Lo que se ve desde la jerarquía.** Una acción (gritar el sábado) subió hasta la cima: el valor ("criar de forma presente
y cariñosa") y el yo ("soy un mal padre"). Es tratar la jerarquía como coordinación: grito = mal padre = yo. Como en el
paso 13, lo que le pasa a un miembro no tendría que subir.

**Implicaciones para la intervención.**
- No discutir si es buen o mal padre: eso mantiene activa la pregunta y agrega relaciones a la red (lab 05).
- Restituir la jerarquía: "El sábado le gritaste. Y te duele, ¿verdad? ¿Qué dice ese dolor de lo que te importa?". El
  dolor pertenece al valor, no lo contradice.
- Volver a la próxima acción que le pertenece: "¿Qué podrías hacer hoy que sea una forma de ser el padre que quieres
  ser?" (por ejemplo, reparar con su hijo).
:::

:::vineta-clinica 2 · «Debo ser buena hija»
**Situación.** Valeria, de 45 años, cuida a su madre todos los fines de semana. Dice que "la familia es lo más
importante" y que "una buena hija nunca deja sola a su madre". Está agotada y resentida, y siente culpa cada vez que
piensa en descansar un sábado.

**Lo que se ve desde la jerarquía.** Las acciones parecen de un valor (cuidar a su madre), pero en la cima hay un "debo":
la aprobación de la familia y el miedo a ser "mala hija" (pliance, lab 07). Ante la pregunta "si nadie fuera a enterarse
nunca de lo que haces, ¿qué seguirías haciendo igual?", Valeria se queda callada y después dice: "Algunos sábados, iría
igual. Otros, no".

**Implicaciones para la intervención.**
- No se trata de que deje de cuidar a su madre, sino de **qué hay en la cima** cuando lo hace.
- Explorar qué le importa de verdad en la relación con su madre. Quizás "estar presente" o "que mi madre no se sienta
  sola" admite acciones que no son todos los sábados.
- Descansar también puede pertenecer al valor: cuidarse es una forma de poder seguir cuidando. Ojo: si se presenta como
  una regla nueva ("debes descansar"), solo se cambia un "debo" por otro.
:::

:::vineta-clinica 3 · «Ya lo logré, ¿y ahora?»
**Situación.** Tomás, de 30 años, terminó la tesis doctoral después de seis años. Esperaba sentirse feliz, y se siente
vacío. "Era lo que quería, y ahora no tengo nada que hacer. Es como si se hubiera acabado algo."

**Lo que se ve desde la jerarquía.** La tesis funcionaba como la cima de su pirámide, pero era una **meta**: un miembro
que se cumple y se tacha. Al tacharla, no quedó nada arriba que le diera función a las acciones de todos los días. Es el
paso 14: la meta se tacha; el valor no.

**Implicaciones para la intervención.**
- Preguntar a qué pertenecía la tesis: "¿Qué te importaba de hacerla? ¿Qué te hacía levantarte esos seis años?". Quizás
  "aprender cosas nuevas" o "contribuir a mi campo".
- Si aparece un valor, la tesis pasa a ser un miembro de esa pirámide, y la pirámide no se acabó: hay más acciones que le
  pertenecen.
- Validar el vacío: no es un error ni un síntoma, es lo que pasa cuando una meta ocupaba el lugar de un valor.
:::

:::advertencia Límites del modelo
- La explicación de los valores como augmenting en una jerarquía es una **interpretación** de la RFT con apoyo
  experimental creciente, pero los estudios de transformación de funciones a través de la jerarquía todavía son pocos y
  con muestras chicas (Gil et al., 2012; Slattery y Stewart, 2014). Con la jerarquía de "parte de", el patrón es menos
  ordenado (Stewart et al., 2018).
- El experimento de clase no separa el efecto de la jerarquía del de pensar en una persona querida. Es una demostración,
  no una medida.
- En consulta, "restituir la jerarquía" no es una técnica que se aplica igual a todos. Hay que comprobar su efecto en la
  conducta de cada persona: ¿vuelve a hacer acciones que le pertenecen a su valor?
- Hablar de valores con alguien que está muy fusionado con un "debo" puede generar más reglas ("debo tener valores"). Por
  eso, en ACT, los valores suelen trabajarse junto con la defusión y la aceptación, no solos.
:::

:::reflexion
Elige una acción que haces casi todos los días y que no te gusta. Dibuja su pirámide: ¿a qué dirección pertenece? ¿Y esa
dirección, a qué? Si llegas a la cima, pregúntate: ¿es algo que te importa, o algo que no quieres que te digan?
:::

:::puente
- **Lab 07 · Reglas:** el augmenting, la base de los valores, y el pliance, lo que pasa cuando en la cima hay un "debo".
- **Lab 06 · Coherencia:** algo que importa más que tener razón puede cambiar una elección.
- **Lab 09 · La fábrica del yo:** el yo como la cima de una jerarquía que contiene pensamientos.
- **Lab 03:** el mapa de las familias de marcos, ahora con la jerarquía.
:::

### Lecturas y referencias

:::referencias
**Para empezar**

- Törneke, N. (2010). *Learning RFT: An introduction to relational frame theory and its clinical application*. New
  Harbinger. [verificar: existe traducción al español; comprobar editorial y año]
- Villatte, M., Villatte, J. L., & Hayes, S. C. (2016). *Mastering the clinical conversation: Language as
  intervention*. Guilford Press. [verificar: traducción al español citada en las diapositivas de Leo como *Dominando la
  conversación clínica*, 2020]
- Olaz, F. O. (2022). [verificar: obra citada en las diapositivas de Leo para la definición de valor; la definición
  original es de Wilson y DuFrene, 2009]
- Wilson, K. G., & DuFrene, T. (2009). *Mindfulness for two: An acceptance and commitment therapy approach to
  mindfulness in psychotherapy*. New Harbinger.
- Dahl, J. C., Plumb, J. C., Stewart, I., & Lundgren, T. (2009). *The art and science of valuing in psychotherapy:
  Helping clients discover, explore, and commit to valued action using acceptance and commitment therapy*. New
  Harbinger. [verificar]

**Los estudios de jerarquía**

- Gil, E., Luciano, C., Ruiz, F. J., & Valdivia-Salas, S. (2012). A preliminary demonstration of transformation of
  functions through hierarchical relations. *International Journal of Psychology and Psychological Therapy, 12*(1),
  1–19.
- Gil, E. (2011). *Transformación de funciones a través del marco relacional de jerarquía* [Tesis doctoral, Universidad
  de Almería]. (Está en la biblioteca de Leo como "jerarquia rft.pdf".)
- Slattery, B., & Stewart, I. (2014). Hierarchical classification as relational framing. *Journal of the Experimental
  Analysis of Behavior, 101*(1), 61–75. [verificar: páginas]
- Stewart, I., Slattery, B., Chambers, M., & Dymond, S. (2018). An empirical investigation of part-whole hierarchical
  relations. *European Journal of Behavior Analysis, 19*(1), 1–20. [verificar: volumen y número]

**Valores y clínica**

- Plumb, J. C., Stewart, I., Dahl, J., & Lundgren, T. (2009). In search of meaning: Values in modern clinical behavior
  analysis. *The Behavior Analyst, 32*(1), 85–103. [verificar: páginas]
- Luciano, C. (2017). The self and responding to the own's behavior: Implications of coherence and hierarchical framing.
  *International Journal of Psychology and Psychological Therapy, 17*(3), 267–275. (Está en la biblioteca de Leo.)
- Luciano, C., Ruiz, F. J., Vizcaíno-Torres, R. M., Sánchez-Martín, V., Gutiérrez-Martínez, O., & López-López, J. C.
  (2011). A relational frame analysis of defusion interactions in acceptance and commitment therapy: A preliminary and
  quasi-experimental study with at-risk adolescents. *International Journal of Psychology and Psychological Therapy,
  11*(2), 165–182.
- Törneke, N., Luciano, C., Barnes-Holmes, Y., & Bond, F. W. (2016). RFT for clinical practice: Three core strategies in
  understanding and treating human suffering. En R. D. Zettle, S. C. Hayes, D. Barnes-Holmes, & A. Biglan (Eds.), *The
  Wiley handbook of contextual behavioral science* (pp. 254–273). Wiley-Blackwell.

**Para profundizar**

- Hayes, S. C., Barnes-Holmes, D., & Roche, B. (Eds.). (2001). *Relational frame theory: A post-Skinnerian account of
  human language and cognition*. Kluwer Academic/Plenum.
- Hayes, S. C., Strosahl, K. D., & Wilson, K. G. (2012). *Acceptance and commitment therapy: The process and practice of
  mindful change* (2nd ed.). Guilford Press.
:::
