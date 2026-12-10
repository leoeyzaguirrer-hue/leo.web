# Página 2 anterior de los laboratorios (archivo, no se publica)

> El 10 dic 2026 la página 2, «Qué acaba de pasar», se reescribió en los 9 labs como un resumen corto para el alumno.
> Aquí queda el texto anterior completo (resultados por caso para el docente, definiciones, redes, teoría, reflexiones),
> por si Leo quiere rescatar algo para la página 3, la guía docente o las notas de la presentación.
> Este archivo está fuera de `contenido/`, así que el lector de la web no lo muestra.

---

# Lab 01 · `01-equivalencia.md`

## Página 2 · Qué acaba de pasar (en clase)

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

# Lab 02 · `02-clave-es.md`

## Página 2 · Qué acaba de pasar (en clase)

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

# Lab 03 · `03-clases-relacionales.md`

## Página 2 · Qué acaba de pasar (en clase)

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

# Lab 04 · `04-transformacion.md`

## Página 2 · Qué acaba de pasar (en clase)

:::resultado Si FOLT molestó tanto o más que BRIM
Solo BRIM sonó. FOLT nunca. Y sin embargo FOLT les incomodó tanto o más que BRIM, y quizás la eligieron para sacarla. No
la escucharon nunca: lo único que sabían de FOLT era una frase, "FOLT es más que BRIM". Eso que pasó se llama
**transformación de funciones**, y es lo que Dougher y colaboradores mostraron en el laboratorio en 2007.
:::

:::resultado Si FOLT molestó, pero menos que BRIM
FOLT nunca sonó y aun así molestó más que TELU, que apareció las mismas veces sin sonido. La relación "más que" no
alcanzó a superar la experiencia directa con BRIM, y eso también es esperable: cuatro sonidos son poco, y una frase
leída una vez es una relación débil. Lo importante es que **algo** de la función viajó hasta una figura que nunca sonó,
y en la dirección que marcaba la relación.
:::

:::resultado Si casi ninguna figura molestó, salvo BRIM
La función se quedó en BRIM. Puede haber varias razones: las relaciones del paso 5 eran nuevas y débiles, el sonido era
suave, o la clase respondió pensando "solo suena BRIM" (una regla). Esto último es interesante en sí mismo: lo veremos en
el lab 07. En el estudio original, no todos los participantes mostraron la transformación; por eso se analizan los
resultados por grupo. [verificar]
:::

### Lo que hizo el sonido

:::definicion Función de estímulo
Lo que un estímulo provoca o controla en la conducta de alguien, por su historia. Un mismo estímulo puede tener
funciones distintas para personas distintas. Antes del experimento, BRIM no tenía ninguna función para la clase. Después
de la parte 2, tenía una: incomodar.
:::

:::definicion Experiencia directa (condicionamiento)
Una función que se adquiere por contacto con el estímulo. En el experimento, BRIM aparecía y después sonaba: es
condicionamiento clásico (respondiente). Es la única experiencia directa que hubo.
:::

### Lo que hicieron las relaciones

:::definicion Transferencia de funciones
La función de un estímulo pasa, sin cambios, a otro relacionado con él. En el experimento: KESU, "igual a" BRIM, molestó
como BRIM. Es lo que pasa en una clase de equivalencia (lab 01).
:::

:::definicion Transformación de funciones
La función de un estímulo cambia la de otro **según el tipo de relación** que los une. En el experimento: FOLT, "más
que" BRIM, molestó más; HOSK, "menos que", molestó menos; VUNE, "opuesto", molestó menos que el control. La
transferencia es el caso particular de la coordinación.
:::

:::red Su red, explicada
- **Experiencia directa (con sonido):** BRIM.
- **Relaciones que les dimos (sin sonido):** FOLT más que BRIM · HOSK menos que BRIM · KESU igual a BRIM · VUNE opuesto
  de BRIM.
- **Lo que se transformó:** la incomodidad de BRIM llegó a KESU (igual), aumentó en FOLT (más), disminuyó en HOSK
  (menos) y se invirtió en VUNE (opuesto).
- **El control:** TELU apareció tantas veces como BRIM, sin sonido y sin relación. Muestra cuánto incomoda una figura por
  el solo hecho de estar en el experimento.
:::

### Por qué no es generalización

:::teoria
La explicación clásica para "algo que molesta sin haber sonado" es la **generalización**: un estímulo provoca una
respuesta parecida a la de otro porque se le **parece físicamente**. Si a un niño le asustó un perro grande, puede
asustarse con otros perros grandes.

En el experimento eso no alcanza por tres razones:

1. **Las figuras no se parecían.** Eran distintas entre sí y del mismo tamaño. No había nada físico que "generalizar".
2. **El orden lo puso la relación, no el parecido.** HOSK y FOLT eran tan distintas de BRIM como TELU, y sin embargo una
   molestó menos y la otra más.
3. **FOLT superó a BRIM.** La generalización siempre produce respuestas **más débiles** cuanto menos se parece un
   estímulo al original. Ningún gradiente de generalización predice que algo moleste más que el estímulo que se emparejó.

Esto es lo que hace tan importante la transformación de funciones para la clínica: el sufrimiento puede llegar a lugares
que no se parecen en nada a lo que pasó, y puede ser **mayor** que lo que pasó.
:::

:::ejemplo En la vida cotidiana
A una persona la mordió un perro pequeño. Desde entonces le dan miedo los perros, pero sobre todo los grandes, que nunca
la mordieron. "Si uno pequeño me hizo esto, uno grande sería peor". Es la relación "más que" haciendo lo mismo que hizo
con FOLT.
:::

:::reflexion
Vuelve a la pregunta del paso 2. Lo que te dio miedo sin que nada malo te pasara, ¿con qué lo relacionaste? ¿Era "igual a"
algo que sí te pasó, o "peor que", o "lo opuesto de" algo que te daba seguridad?
:::

:::idea-clave
Una sola experiencia directa y unas pocas frases bastan para que algo que **nunca** te pasó te afecte, y a veces más que
lo que sí te pasó. La función no se queda donde se aprendió: viaja por las relaciones y cambia según ellas.
:::

:::puente
En el **laboratorio 05 · Contexto relacional y funcional** verás por qué no viaja todo: si "mi jefe es un león", le
damos fiereza, pero no melena.
:::

---

# Lab 05 · `05-contextos.md`

## Página 2 · Qué acaba de pasar (en clase)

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

# Lab 06 · `06-coherencia.md`

## Página 2 · Qué acaba de pasar (en clase)

:::resultado Si casi todos usaron una regla para los dibujos
Nadie les dio una regla, nadie les dijo si acertaban, y aun así ordenaron los dibujos con una, y la mantuvieron. No
eligieron al azar: **dieron sentido**. Es lo que encontraron Bordieri et al. (2016) con 81 personas: 80 usaron alguna
regla. Para un hablante adulto, que algo tenga sentido es tan importante que lo busca aunque no lo pida nadie.
:::

:::resultado Si en la parte 2 algunos eligieron la puerta naranja desde el principio
Es una buena observación: la coherencia no manda en todos igual. En los estudios, la preferencia por el contexto con
sentido aparece en muchas personas, no en todas. Lo importante es el **cambio**: ¿se movió la elección cuando la puerta
naranja pagó más? La coherencia es una consecuencia que pesa, y como toda consecuencia, compite con otras.
:::

:::resultado Si con Ignacio la clase eligió reorganizar
Con un consultante inventado, en una pantalla, reorganizar cuesta poco. Piensa en una frase sobre ti que te acompañe hace
años y en la última vez que pasó algo que no encajaba con ella. ¿La reorganizaste con la misma facilidad? Cuanto más
grande y antigua es una red, y más cosas sostiene, más relaciones habría que mover.
:::

### Qué es la coherencia

:::definicion Coherencia
Responder de forma que **encaje** con las relaciones ya aprendidas. "TAVO es más grande que SEPA" encaja con "TAVO > MIRK"
y "MIRK > SEPA"; "SEPA es más grande que TAVO" no. También es coherente ordenar los dibujos con la misma regla de
principio a fin. Para la RFT, la coherencia es una de las consecuencias que mantienen el responder relacional en los
hablantes adultos.
:::

:::definicion Coherencia como reforzador generalizado
Durante el aprendizaje del lenguaje, la comunidad refuerza una y otra vez que lo que decimos tenga sentido. Con el tiempo,
**que algo tenga sentido** se vuelve un reforzador generalizado: ya no hace falta que alguien lo diga. Como escribe
Törneke (2010), el lenguaje "tiene que ser coherente": una palabra no puede significar una cosa y después otra sin que
la conversación se rompa.
:::

:::definicion Descartar, reinterpretar, reorganizar
Las tres formas de responder a una experiencia que no encaja. **Descartar:** no entra a la red ("fue suerte").
**Reinterpretar:** entra con un sentido que encaja ("lo dicen porque no me conocen"). **Reorganizar:** la red cambia
("quizás no soy tan inútil"). Las dos primeras mantienen la red, y además la agrandan.
:::

:::red Lo que pasó, explicado
- **Parte 1:** una tarea ambigua (los dibujos) y una red simple (TAVO, MIRK, SEPA), sin ninguna corrección. La clase dio
  sentido y respondió de forma coherente. La consecuencia que mantuvo esas respuestas no estaba en la pantalla: era que
  encajaran.
- **Parte 2:** dos contextos, uno con sentido y otro al azar. Con el mismo pago, la clase prefirió el que tenía sentido;
  cuando el otro pagó más, algunos cambiaron. La coherencia pesa, y compite.
- **Parte 3:** la red de Ignacio recibió experiencias positivas y una ambigua. La clase predijo que Ignacio las
  descartaría o reinterpretaría, y que lo ambiguo se ordenaría hacia lo que ya había.
:::

### Por qué cuesta tanto soltar una frase

:::teoria
En los labs 03 y 04 vimos cómo se forma una red y cómo viajan las funciones por ella; en el 05, qué contexto decide qué
relación y qué función. Este lab muestra **qué la mantiene**: cada experiencia nueva se pone en relación con lo que ya
está. Si encaja, es reforzante. Si no encaja, hay tres salidas, y dos de ellas dejan la red igual.

Esto es muy útil. Sin coherencia no podríamos aprender sin que alguien nos corrija todo el tiempo, ni entendernos, ni
notar un error. Pero lo que se refuerza es **encajar**, no acertar con el mundo ni vivir mejor. "Soy inútil" puede ser
tan coherente como "TAVO es más grande que SEPA". Por eso la respuesta al lab 05 es: cuesta soltar una frase que no
ayuda porque encaja con todo lo demás, y que encaje se siente bien.
:::

:::ejemplo En la vida cotidiana
Alguien que cree que "a mi jefe le caigo mal" ve que el jefe lo saluda con una sonrisa. "Lo hace porque hay gente
mirando" (reinterpretar). Al día siguiente, el jefe no lo saluda. "Ves, se lo dije". Cualquier dato termina encajando.
:::

:::reflexion
Piensa en algo bueno que te pasó y que te costó creer. ¿Qué te dijiste? ¿Lo descartaste, lo reinterpretaste o cambió algo
de lo que pensabas sobre ti?
:::

:::idea-clave
Buscamos que las cosas tengan sentido aunque nadie nos lo pida, porque durante años eso fue reforzado. Por eso una red que
hace daño se mantiene con lo mismo que nos permite aprender. Pero la coherencia es una consecuencia más: cuando otra
cosa pesa más, la elección puede cambiar.
:::

:::puente
En el **laboratorio 07 · Reglas** verás cómo esta misma coherencia hace que sigamos reglas que ya no funcionan, como "no
hay que confiar cuando algo parece tranquilo".
:::

---

# Lab 07 · `07-reglas.md`

## Página 2 · Qué acaba de pasar (en clase)

:::resultado Si en la ronda 1 la clase siguió con el botón rojo varios ensayos después del cambio
Es el resultado más frecuente. La regla era cierta y les ahorró explorar: en los primeros ensayos ganaron más rápido
que si hubieran probado al azar. Pero la misma regla hizo que no apretaran el verde, y por eso no vieron que el mundo había
cambiado. Eso es la **insensibilidad a las contingencias**: la regla tapa lo que pasa.
:::

:::resultado Si en la ronda 1 la clase cambió rápido al botón verde
También es interesante: algo en el contexto les hizo desconfiar de la regla. Puede ser la historia del curso (seis
laboratorios con alguna trampa), la caída de puntos en el botón rojo o la simple curiosidad. Fíjense que cambiaron porque **dejó de
funcionar**: eso también es tracking. Y en la vida real, pocas reglas vienen de un profesor que hace experimentos.
:::

:::resultado Si en la ronda 2 el botón rojo bajó con los ojos cerrados
La regla y los pagos no cambiaron. Solo cambió que Leo dejó de mirar. Lo que sostenía elegir el botón rojo con los ojos abiertos
era la mirada y el "bien" de Leo: eso es **pliance**. Si alguien eligió el botón verde para llevarle la contraria a Leo, también
estaba bajo el control de Leo: eso es **contrapliance**.
:::

:::resultado Si en la ronda 2 la clase eligió el botón verde incluso con Leo mirando
La consecuencia social de un profesor en un juego de clase es débil frente a cinco puntos visibles. En la vida, quien
mira es una madre, una pareja, un jefe, un grupo: su aprobación pesa mucho más. El experimento muestra la **prueba** del
pliance (quitar a quien mira), aunque en clase el efecto sea pequeño.
:::

:::resultado Si en la ronda 3 la importancia subió después de la frase
Los pagos no cambiaron. Una frase de Leo convirtió los puntos en segundos de pausa: les dio un valor que no tenían. Eso es
**augmenting formativo**. "Piensen en el café" no agregó nada, pero hizo más presente una consecuencia que ya existía: eso
es **augmenting motivador**.
:::

### Los tres tipos, con sus nombres

:::definicion Regla
Un estímulo verbal (una frase, dicha por otro o por uno mismo) que especifica una relación entre una conducta y sus
consecuencias, a través de marcos de coordinación, temporales y condicionales ("si… entonces"). Por la red de la regla
viajan funciones: la situación cambia de función **antes** de que la persona entre en contacto con sus consecuencias
(Törneke et al., 2008).
:::

:::definicion Pliance
Seguir una regla principalmente por las consecuencias que da quien la dio (o la comunidad) por haber hecho lo que la regla
dice: aprobación, evitar la desaprobación. La regla se llama *ply*. Prueba: si quien da esas consecuencias deja de estar
presente, la conducta cambia.
:::

:::definicion Tracking
Seguir una regla por la coincidencia entre la regla y cómo funciona el mundo: la consecuencia llega por la propia
conducta, no la da otra persona. La regla se llama *track*. Prueba: si el mundo cambia, la conducta se ajusta.
:::

:::definicion Augmenting
Seguir una regla porque cambia el valor de una consecuencia. **Formativo:** crea un valor nuevo ("cada punto es diez
segundos de pausa"). **Motivador:** aumenta o reduce el valor de una consecuencia que ya funcionaba ("piensen en el
café"). La regla se llama *augmental*. No funciona sola: actúa potenciando el pliance o el tracking (Törneke et al.,
2008).
:::

:::definicion Insensibilidad a las contingencias
Cuando una conducta guiada por una regla no se ajusta a un cambio en las consecuencias reales, o se ajusta más tarde que
una conducta aprendida sin regla (Hayes et al., 1986).
:::

:::red Lo que pasó, explicado
- **Ronda 1:** la regla "si aprietan el rojo, ganan 10 puntos" coordinó el botón rojo con los puntos. La función de "da
  puntos" viajó al rojo antes de apretarlo (lab 04). Mientras fue cierta, el tracking funcionó; cuando el mundo cambió, la regla siguió ahí.
- **Ronda 2:** la regla "Aprieten el botón rojo" coordinó el botón rojo con la aprobación de Leo. Al quitar la mirada, se quitó esa
  consecuencia.
- **Ronda 3:** la frase coordinó "10 puntos" con "30 segundos de pausa". La función de la pausa viajó a los puntos. Nada del
  juego cambió: cambió el valor de lo que el juego daba.
:::

### Por qué no se ve mirando la regla

:::teoria
La pregunta del paso 2 era por qué seguimos una regla que ya no sirve. Lo que mostró el experimento es que **"por qué"
tiene tres respuestas distintas**, y que ninguna se lee en la regla. "Botón rojo" fue la misma palabra en las tres rondas, y
"elegir el botón rojo" fue la misma conducta. Lo que cambió es la consecuencia que mantenía esa conducta: lo que paga el mundo, lo
que da quien mira, el valor que le dan las palabras.

Por eso pliance, tracking y augmenting no son tipos de frases, sino tipos de **función**. Para saber cuál es, hay que
hacer lo que se hizo en clase: cambiar una cosa y mirar qué pasa. En consulta no se puede cambiar el mundo a voluntad,
pero sí preguntar: "¿Y si nadie se enterara?", "¿Qué pasa cuando lo haces?", "¿Qué significa para ti?".
:::

:::ejemplo En la vida cotidiana
"Hay que llegar diez minutos antes." Para un estudiante, puede ser pliance: lo hace porque el profesor anota a los que
llegan tarde, y deja de hacerlo cuando el profesor falta. Para una persona que viaja en tren, tracking: si llega antes,
consigue asiento; si un día cambia el horario, cambia la hora de salir. Para otra, augmenting: "llegar antes es respetar
al otro", y llega antes aunque nadie lo note.
:::

:::reflexion
Vuelve a la regla que pensaste en el paso 2. Hazle las tres preguntas: ¿quién mira?, ¿qué pasa en el mundo cuando la
sigues?, ¿qué valor le dan las palabras? ¿Cuál de las tres pesa más?
:::

:::idea-clave
Una regla es una red que cambia la función de una situación antes de vivirla. Se sigue por tres razones: porque alguien
da consecuencias por seguirla (pliance), porque coincide con el mundo (tracking) o porque cambia el valor de una
consecuencia (augmenting). No se distinguen por lo que dice la regla, sino por lo que pasa cuando cambias algo.
:::

:::puente
En el **laboratorio 08 · Valores y jerarquía** verás qué pasa cuando una consecuencia construida con palabras se vuelve
tan importante que guía una vida: los valores.
:::

---

# Lab 08 · `08-valores.md`

## Página 2 · Qué acaba de pasar (en clase)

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

# Lab 09 · `09-fabrica-yo.md`

## Página 2 · Qué acaba de pasar (en clase)

:::resultado Si la clase se dividió en la doble inversión
Es el resultado esperado. En las preguntas simples basta con mirar la escena. En las invertidas hay que ponerse en otro
lugar; en la doble, dos veces, y las dos inversiones se anulan. Lo que costó no fue el contenido (un cuadrado, una silla):
fue **cambiar el punto desde el que se responde**. Eso es la toma de perspectiva, y es una conducta que se aprende.
:::

:::resultado Si la clase no se dividió en nada
Los adultos llevan décadas respondiendo preguntas deícticas, y muchos aciertan la doble inversión. Igual sirve
preguntarse **cómo** llegaron: casi todos cuentan que "se movieron" de lugar, uno a la vez. Los niños pequeños no pueden
hacerlo todavía: en los estudios del desarrollo, las inversiones se responden bien más tarde que las preguntas simples
(McHugh et al., 2004). [verificar: edades]
:::

:::resultado Si en la tercera columna alguien escribió "desde aquí, ahora"
Lo dijo bien, y fíjense que no dijo nada sobre sí mismo: no es una descripción ni algo que se nota. Solo señala. Por eso
la tercera columna no se llena: el yo como contexto no es un contenido más, es el lugar desde el que se arman las otras
dos.
:::

### Lo que aprendieron sin darse cuenta

:::definicion Marcos deícticos
Relaciones que se definen **desde la perspectiva del que habla**: yo-tú (persona), aquí-allí (lugar) y ahora-entonces
(tiempo). A diferencia de "es", "más que" o "lo opuesto de", no tienen una forma física de referencia: «yo» no se puede
señalar, porque cambia de dueño cada vez que alguien lo dice. Se aprenden con muchas preguntas, en las dos direcciones
("¿qué haces tú?", "¿qué hago yo?").
:::

:::definicion Toma de perspectiva
Responder desde otro yo, otro aquí u otro ahora: "si yo fuera tú", "si ahora fuera entonces". Las preguntas invertidas y
doblemente invertidas del experimento la ponen a prueba.
:::

:::definicion Los tres sentidos del yo
- **Yo como contenido:** relacionarse con uno mismo como una lista de descripciones (rasgos, roles, historias): "soy
  ansioso". Es, sobre todo, coordinación entre "yo" y otras palabras.
- **Yo como proceso:** describir lo que uno hace, siente o piensa mientras ocurre: "ahora noto que se me acelera el
  corazón".
- **Yo como contexto:** la constante yo-aquí-ahora desde la que se dan las otras dos. No tiene frase propia.
:::

:::red Lo que pasó, explicado
- **Acto 1:** las respuestas correctas dependían de la posición, no de los objetos. Cada inversión obligó a responder
  desde otro lugar.
- **Acto 2:** las dos primeras columnas se llenaron con contenido y proceso. Todo lo que se intentó poner en la tercera
  se volvió otro contenido u otro proceso. Lo que queda es el punto desde el que se escribe.
- **Acto 3:** el alfiler apareció en todos los planos; la perspectiva se repitió en todas las edades; "soy inútil" se
  dibujó en coordinación (yo = inútil) y en jerarquía (yo contiene el pensamiento); y "soy un desastre" pesó distinto
  según desde dónde se respondía.
:::

### Por qué no es un "observador interno"

:::teoria
Es fácil, y muy común, hablar del yo como contexto como si fuera alguien adentro de nosotros que mira: "el observador",
"el yo profundo", "el cielo donde pasan las nubes". Esas imágenes sirven en terapia, pero tienen un riesgo: si el yo como
contexto es **alguien**, entonces es una cosa más que se puede describir ("soy el observador"), y vuelve a la columna 1.

Las diapositivas lo dicen bien: es una **posición** de observador, "estable y flexible", un "locus" (Barnes-Holmes).
La palabra importante es *posición*. La RFT lo dice de una forma más sobria todavía: el yo como contexto es lo que queda **constante en todas las respuestas
deícticas**. Cada vez que alguien responde "yo", "aquí", "ahora", el contenido cambia (lo que hago, dónde, cuándo) y la
perspectiva no. Esa constante no la vemos, igual que el alfiler no es un lugar del mapa. Pero se puede practicar: cada vez
que se responde desde ahí, se responde a los contenidos como contenidos.
:::

:::ejemplo En la vida cotidiana
Un mensaje que dice "llego en 10 minutos, estoy aquí al lado". Si lo lees una hora después, "aquí" y "10 minutos" ya no te
dicen dónde ni cuándo: dependen de desde dónde y cuándo se escribió. Las palabras deícticas solo tienen sentido desde el
punto del que las dice. El yo también.
:::

:::reflexion
Piensa en algo que "eras" hace diez años y ya no eres (un gusto, un miedo, una idea sobre ti). ¿Quién notó el cambio?
:::

:::idea-clave
«Yo», «aquí» y «ahora» no nombran algo: señalan desde dónde. El yo como contenido es lo que digo que soy; el yo como
proceso, lo que noto mientras ocurre; el yo como contexto, el lugar desde el que digo y noto. No es un quién: es un desde
dónde.
:::

:::puente
En el **cierre clínico** del curso (la Matrix y los 3 pasos de ACT-RFT), el centro de la cruz es justo esto: el
"tú que nota" lo de dentro, lo de fuera, lo que importa y lo que hace.
:::

