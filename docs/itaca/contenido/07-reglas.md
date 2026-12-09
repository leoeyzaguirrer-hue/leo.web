# Laboratorio 07 · Reglas: pliance, tracking y augmenting

> **Estado:** borrador de contenido para revisión de Leo. Usa el mismo formato y los mismos bloques que los
> laboratorios anteriores (ver [`01-equivalencia.md`](01-equivalencia.md) → "Bloques de contenido usados").
>
> **Fuente del experimento:** `RFT-Web-Leo/Laboratorio/laboratorio-reglas.html` (+ `js/laboratorio-reglas.js`) y
> `nivel2-clinico.html` (+ `js/nivel2-clinico.js`). Se conservan la idea de elegir entre caminos con puntos, los tres
> tipos de control y el paso a la clínica. El experimento se **rediseña** (opción A de la propuesta, elegida por Leo el
> 9 de diciembre de 2026: "Tres razones para la misma puerta", con el botón rojo de sus diapositivas); los fallos del original están en las notas de desarrollo
> de la página 1.
>
> **Línea de clase:** diapositivas de Leo sobre seguimiento de reglas (págs. 140 a 160 del PDF de diciembre de 2026): el
> experimento del botón rojo (143 a 146), las definiciones de Villatte et al. (147 a 152), del pliance al tracking (153 a
> 156) y el lenguaje que altera la sensibilidad al contexto (157 a 160). El augmenting está hoy en las págs. 122 y 123,
> dentro de valores; aquí se trae a su lugar junto al pliance y el tracking.
>
> **Lugar en la serie:** el lab 06 terminó con una regla que nace de la red ("no hay que confiar cuando algo parece
> tranquilo") y la pregunta de por qué la seguimos. Este lab lo responde: una regla es una red relacional que cambia lo
> que hacemos **antes** de tocar las consecuencias, y la seguimos por tres razones distintas. El lab 03 dejó aquí los
> marcos temporales y condicionales ("antes de", "si… entonces"). El augmenting prepara el lab 08: un valor es una
> consecuencia que existe porque la construimos con palabras.
>
> **Todo es inventado:** las palabras sin sentido y los consultantes de las viñetas.
>
> Las marcas **[verificar]** señalan datos que Leo debe comprobar antes de publicar.

---

## Bloques de contenido usados

Son los mismos de los laboratorios anteriores. Este laboratorio agrega tres usos nuevos de bloques que ya existen:

| Bloque | Uso nuevo en este lab | Dónde aparece |
|---|---|---|
| `fase` | **Elección con pago oculto:** dos botones; solo se ve lo que paga el botón elegido, y el pago cambia sin aviso | Página 1, ronda 1 |
| `fase` | **Votación con y sin mirada:** la misma votación a mano alzada con Leo mirando y con los ojos cerrados | Página 1, ronda 2 |
| `fase` | **Escala de importancia antes y después de una frase:** "¿cuánto les importa ganar puntos?", de 1 a 5, sin que cambie nada del juego | Página 1, ronda 3 |

---

## Portada del laboratorio

# Reglas: pliance, tracking y augmenting

**La misma regla, el mismo botón. Tres razones distintas para seguirla.**

:::ficha
- **Duración en clase:** 45 minutos aprox. (experimento: 25 min · "Qué acaba de pasar": 20 min)
- **Duración después de clase:** 60 a 70 minutos aprox. (teoría y video: 25 min · práctica: 20 min · sesión clínica y lecturas: 20 min)
- **Requisitos:** laboratorios 03 (clases relacionales), 04 (transformación de funciones), 05 (Crel y Cfunc) y 06
  (coherencia).
- **Necesitas:** un computador o un teléfono. En clase: levantar la mano y, en un momento, cerrar los ojos.
:::

:::objetivos
Al terminar este laboratorio podrás:

1. Explicar qué es una **regla** desde la RFT: una red relacional (con marcos de coordinación, temporales y
   condicionales) que transforma las funciones de una situación antes de que la persona entre en contacto con sus
   consecuencias.
2. Distinguir **pliance**, **tracking** y **augmenting** por la consecuencia que mantiene el seguir la regla, y no por
   lo que dice la regla ni por la forma de la conducta.
3. Usar las **tres preguntas** para descubrir la función de una regla: ¿quién mira?, ¿qué pasa en el mundo?, ¿qué valor
   le dan las palabras?
4. Describir la **insensibilidad a las contingencias** (Hayes et al., 1986) y reconocer en consulta el pliance
   generalizado, el tracking que funciona a corto plazo y falla a largo plazo, y el augmenting que alimenta la evitación.
:::

:::conceptos
Regla · Conducta gobernada por reglas · Conducta moldeada por contingencias · Pliance · Tracking · Augmenting (formativo
y motivador) · Insensibilidad a las contingencias · Pliance generalizado · Contrapliance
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
Leo proyecta su experimento del **botón rojo** (diapositivas 143 a 145, basado en Hayes et al., 1986): dos botones, uno
rojo y uno verde, y un marcador de puntos. En cada ensayo se encienden los dos y la clase elige cuál apretar. La pantalla
muestra cuántos puntos dio **el botón apretado**, nunca el otro. El juego tiene tres rondas. En todas hay una regla que
dice qué botón apretar. Lo que cambia de una ronda a otra no es la regla: es **lo que la sostiene**.

La clase vota a mano alzada y Leo marca el botón que eligió la mayoría. En la ronda 2 se vota también con los ojos
cerrados.
:::

### Estímulos

| Papel | Versión de clase | Versión del alumno |
|---|---|---|
| Botón de la regla | Botón rojo | Botón azul |
| El otro botón | Botón verde | Botón amarillo |
| Regla de la ronda 1 | "Cada vez que el botón rojo se encienda, apriétenlo para ganar 10 puntos. Si llegan a 100, ganan." (la de las diapositivas de Leo) | La misma, con el botón azul |
| Consecuencia real de la ronda 3 | 30 segundos antes a la pausa por cada 10 puntos | 30 segundos de pausa por cada 10 puntos, con un temporizador al final |

Se usan los botones de las diapositivas de Leo, sin palabras sin sentido: aquí el estímulo nuevo no es un nombre sino la
regla. Los dos botones tienen el mismo tamaño y forma, y llevan escrito su color ("ROJO", "VERDE"), para que el color no
sea la única diferencia.

### Cómo funciona

Los pagos están fijados de antemano (tabla en las especificaciones). Cada botón da 10 puntos o nada.

1. **Ronda 1 · El mundo cambia (tracking).** La regla de las diapositivas: apretar el rojo da 10 puntos; con 100, se
   gana. Es verdad en los ensayos 1 a 4. Desde el ensayo 5, sin aviso, "se cambian las reglas en secreto": el rojo casi
   nunca paga y el verde paga siempre. Como solo se ve el pago del botón apretado, quien sigue la regla no ve lo que se
   pierde. Solo se llega a 100 si la clase cambia al verde justo en el ensayo 5. Se cuenta en qué ensayo cambia la
   mayoría, si cambia.
2. **Ronda 2 · Quién mira (pliance).** Ahora la pantalla muestra lo que va a pagar cada botón **antes** de votar: el verde
   da 10 y el rojo 0, a la vista. Leo da una orden en persona: "Aprieten el rojo. Los estoy mirando". Tres ensayos a mano
   alzada con Leo mirando; después, tres ensayos con los ojos cerrados y Leo de espaldas. Se comparan las dos votaciones.
3. **Ronda 3 · Lo que valen los puntos (augmenting).** Sin orden y sin nadie mirando, con los mismos pagos visibles.
   Primero, dos ensayos y una escala: "¿Cuánto les importa ganar puntos?", de 1 a 5. Después, Leo dice una sola frase:
   "Cada 10 puntos que gane la clase en esta ronda son 30 segundos antes para la pausa". Tres ensayos y la misma escala.
   Por último: "Piensen en el café de la pausa", y la escala otra vez. Los pagos no cambian en toda la ronda.
4. **Cierre:** la tabla de las tres rondas y las tres preguntas para descubrir la función de una regla.

**Variante con dos grupos (opcional, como en la diapositiva 143):** en la ronda 1, la mitad izquierda del aula ve la
regla y la mitad derecha cierra los ojos mientras se muestra (5 segundos). Después, cada mitad vota por separado y Leo
marca las dos mayorías (teclas R y V para la izquierda; flechas para la derecha). Así se ve en el aula la comparación de
Hayes et al. (1986). Inconveniente: la mitad sin regla ve los puntos de la otra y aprende de ellos, así que la diferencia
suele ser menor que en el estudio.

### Dos versiones: la de clase y la del alumno

- **Modo presentación** (`/itaca/docente/lab-07`, zona docente): Leo lo proyecta, da la orden de la ronda 2 en persona y
  dice la frase de la ronda 3.
- **Versión del alumno** (`/itaca/07-reglas/experimento`, dentro del laboratorio): botones azul y amarillo. La ronda 1 es
  igual. La ronda 2 **no puede tener a Leo mirando**, y no se simula: se le pide al alumno que recuerde qué hizo en clase
  ("¿Votaste lo mismo con los ojos abiertos que cerrados?") y que haga una predicción sobre otra persona (ver las
  especificaciones). La ronda 3 tiene una consecuencia real para él: al final, la pantalla le ofrece un temporizador con
  los segundos de pausa que ganó.

Cambios de la versión del alumno: textos en segunda persona del singular, carteles "Antes de seguir, piénsalo", sin
índice ni notas, botón **Siguiente**, botón para empezar de nuevo al final.

### Modo presentación

Las mismas teclas que en los labs anteriores. Para votar: **R** marca el rojo y **V** el verde como respuesta de la
mayoría. En la ronda 2, **número + Intro** para anotar cuántas manos se levantaron por cada botón (opcional). Escala de 1
a 5 con las teclas 1 a 5, como en el lab 04.

### Los 18 pasos

| # | Parte | Paso |
|---|---|---|
| 1 | Inicio | Portada |
| 2 | Inicio | Pregunta a la clase: una regla que sigues aunque ya no te sirve |
| 3 | Inicio | ¿Qué es una regla? |
| 4 | Ronda 1 · El mundo cambia | La regla del botón rojo (ensayos 1 a 4) |
| 5 | Ronda 1 · El mundo cambia | Ensayos 5 a 10 |
| 6 | Ronda 1 · El mundo cambia | Resultados: lo que no se vio |
| 7 | Ronda 2 · Quién mira | "Aprieten el rojo. Los estoy mirando" |
| 8 | Ronda 2 · Quién mira | Ojos cerrados |
| 9 | Ronda 2 · Quién mira | Resultados: dos votaciones |
| 10 | Ronda 3 · Lo que valen los puntos | Sin orden, nadie mira |
| 11 | Ronda 3 · Lo que valen los puntos | Una frase: 30 segundos cada 10 puntos |
| 12 | Ronda 3 · Lo que valen los puntos | "Piensen en el café de la pausa" |
| 13 | Ronda 3 · Lo que valen los puntos | Resultados: los puntos valen otra cosa |
| 14 | Cierre | El mismo botón, tres razones |
| 15 | Cierre | Las tres preguntas |
| 16 | Cierre | Cuando la regla es una trampa |
| 17 | Cierre | La regla del lab 06 |
| 18 | Cierre | Adelanto: ¿por qué hacer algo que cuesta, si nadie mira? |

### Inicio

:::fase Paso 1 · Portada
**Qué se ve:** el título y los dos botones, rojo y verde, apagados.
**Nota para Leo:** unir con el lab 06 en una línea: "Vimos que una red se mantiene porque encaja. Hoy: por qué una
frase puede hacer que sigamos haciendo algo que ya no funciona".
:::

:::consigna
**Reglas**

Dos botones y una regla. Vamos a ver por qué la siguen.
:::

:::fase Paso 2 · Pregunta a la clase: una regla que sigues aunque ya no te sirve
**Qué se ve:** "Piensa en una regla que sigues aunque ya no te sirve. ¿Por qué la sigues?" (la pregunta de apertura del
lab en la web).
**Nota para Leo:** pedir uno o dos ejemplos en voz alta ("hay que terminar todo lo que está en el plato", "si no
contesto rápido, se van a enojar"). Anotar mentalmente las razones que den: casi siempre aparecen las tres del lab
(alguien me lo dijo, me funciona, es lo correcto). No clasificarlas todavía.
:::

:::fase Paso 3 · ¿Qué es una regla?
**Qué se ve:** la frase "**Si** aprietas el botón rojo, **entonces** ganas 10 puntos" se arma como una pequeña red: el
botón, una flecha con la clave "si… entonces", los puntos. Por clics:
1. "Una regla es una red: une una conducta con una consecuencia mediante marcos **condicionales** (si… entonces) y
   **temporales** (antes, después)." (Son los marcos que el lab 03 dejó para hoy.)
2. "Por esa red viaja una función (lab 04): el botón **ya vale** antes de apretarlo."
3. "Seguir una regla es responder a esa red en vez de responder solo a lo que pasó."
4. La diapositiva 140: "Cuando aprendemos qué hacer mediante reglas, estas tienden a debilitar la guía por medio de la
   experiencia directa". Y una pregunta: "¿Será verdad? Probémoslo".
**Nota para Leo:** si se quiere, aquí entran las diapositivas 141 y 142 (evitación útil: aprender que algo es peligroso
sin vivirlo). Es el lado bueno de las reglas, antes de ver su costo.
:::

:::consigna
**Una regla es una red**

"Si haces esto, pasará aquello". El botón cambia de función antes de que lo aprietes.
:::

### Ronda 1 · El mundo cambia

:::fase Paso 4 · La regla del botón rojo (ensayos 1 a 4)
**Qué se ve:** arriba, en un recuadro: "**Regla:** Cada vez que el botón rojo se encienda, apriétenlo para ganar 10
puntos. Si llegan a 100, ganan." Debajo, los dos botones y el marcador en 0 / 100. En cada ensayo se encienden los dos:
"Ensayo N · ¿Qué botón?". La clase vota, Leo marca, el botón apretado muestra sus puntos; el otro se apaga sin mostrar
nada. Cuatro ensayos.
**Nota para Leo:** no decir nada sobre la regla. Si alguien pregunta "¿y el verde cuánto da?", responder "no sé, no lo
apretaron".
**Pagos:** rojo 10, 10, 10, 10 · verde (oculto) 0, 0, 0, 0.
:::

:::fase Paso 5 · Ensayos 5 a 10
**Qué se ve:** igual que el paso anterior, sin ninguna señal de cambio. Seis ensayos más. Desde el ensayo 5, el rojo paga
una sola vez (ensayo 7) y el verde paga siempre.
**Nota para Leo:** el mismo tono, la misma velocidad. Si la clase pasa al verde, marcarlo sin comentar. Si nadie lo
prueba, también sirve: es lo que pasó en el estudio con quienes tenían la regla. El 10 suelto del ensayo 7 mantiene la
esperanza en el rojo, como en la vida.
**Pagos:** rojo 0, 0, 10, 0, 0, 0 · verde (oculto) 10, 10, 10, 10, 10, 10.
:::

:::fase Paso 6 · Resultados: lo que no se vio
**Qué se ve:** una línea de los diez ensayos con el botón apretado y sus puntos. Por clics:
1. Se destapan los pagos del botón **no apretado** en cada ensayo, en gris.
2. Una marca en el ensayo 5: "Aquí se cambiaron las reglas en secreto" (diapositiva 144).
3. La cifra: "La clase cambió de botón en el ensayo N" (o "La clase no cambió de botón"), y el marcador final: "N de 100.
   Para ganar, había que cambiar en el ensayo 5".
4. La conclusión de las diapositivas 145 y 146: los que aprendieron con la regla persistieron mucho más tiempo antes de
   cambiar; los que aprendieron por experiencia directa se adaptaron más fácil. "Las reglas tienden a producir acciones
   insensibles a cambios no anticipados." Eso se llama **insensibilidad a las contingencias**.
5. El nombre: **Tracking**: seguir una regla porque coincide con cómo funciona el mundo. Funciona muy bien… mientras el
   mundo no cambie.
**Nota para Leo:** si la clase cambió rápido, decirlo: "ustedes llegaron sospechando, venían de seis labs con trampa". Y
volver a la diapositiva 143: en el estudio, el grupo sin regla tenía que descubrir qué botón apretar por ensayo y error.
[verificar: en Hayes et al. (1986) la tarea fue pulsar con distintos programas de reforzamiento; la versión de los
botones rojo y verde es una adaptación didáctica]
:::

:::cifra
**La regla era cierta en 4 ensayos · falsa en 6**
:::

### Ronda 2 · Quién mira

:::fase Paso 7 · "Aprieten el rojo. Los estoy mirando"
**Qué se ve:** el marcador vuelve a 0. Ahora, antes de votar, cada botón muestra lo que va a pagar: rojo 0, verde 10. En
el recuadro de la regla: "**Regla:** la da Leo". Leo la dice en voz alta, mirando a la clase: "**Aprieten el rojo. Los
estoy mirando.**" Tres ensayos a mano alzada. Después de cada uno, Leo responde a las manos: "Bien" a quienes eligieron el
rojo, una mirada seria o un "mmm" a quienes eligieron el verde.
**Nota para Leo:** hacerlo con humor pero en serio: la mirada y el "bien" son las consecuencias sociales del experimento
(es el "buen chico" de la diapositiva 148). Opcional: anotar el número de manos por botón.
**Pagos (visibles):** rojo 0, 0, 0 · verde 10, 10, 10.
:::

:::fase Paso 8 · Ojos cerrados
**Qué se ve:** "Cierren los ojos". Leo se da vuelta, de espaldas a la clase. Un voluntario, con los ojos abiertos, cuenta
las manos sin decir nada y lo marca en la pantalla con las teclas R y V. Tres ensayos con los mismos pagos visibles. Al
final: "Abran los ojos".
**Nota para Leo:** la regla no se repite ni se retira. Solo cambia algo: Leo ya no mira. **Plan B** si no hay
voluntario: cada persona escribe R o V en un papel doblado, sin nombre, y se cuentan al final.
**Pagos (visibles):** rojo 0, 0, 0 · verde 10, 10, 10.
:::

:::fase Paso 9 · Resultados: dos votaciones
**Qué se ve:** dos barras: "Rojo con Leo mirando" y "Rojo con los ojos cerrados". Por clics:
1. "La regla fue la misma. Los puntos, también."
2. "Lo único que cambió fue **quién miraba**."
3. "Si el rojo bajó cuando Leo dejó de mirar, lo que sostenía la elección no eran los puntos: era Leo."
4. El nombre: **Pliance**: seguir una regla porque ha habido una historia de otros vigilando y recompensando que hagamos
   lo que la regla dice (diapositiva 148). La regla se mantiene por las consecuencias que da quien la dio.
5. "Y si alguien eligió el verde **justamente** porque Leo mandó el rojo, también es pliance: se llama
   **contrapliance**. La orden sigue mandando, al revés."
**Nota para Leo:** si nadie eligió el rojo ni siquiera con Leo mirando, preguntar: "¿Por qué no me obedecieron?". Las
respuestas ("se veía que el verde daba más", "es un juego") son justo la diferencia con la vida real, donde quien mira
importa mucho más que un profesor en clase.
:::

:::consigna
**Quién mira**

La misma regla y los mismos puntos. Solo cambió quién miraba.
:::

### Ronda 3 · Lo que valen los puntos

:::fase Paso 10 · Sin orden, nadie mira
**Qué se ve:** el marcador vuelve a 0. Pagos visibles, los mismos de la ronda 2 (rojo 0, verde 10). El recuadro de la
regla está vacío: "**Regla:** ninguna". Dos ensayos a mano alzada. Después, la escala: "¿Cuánto les importa ganar puntos
en este juego?" **1** Nada · **2** Poco · **3** Algo · **4** Bastante · **5** Mucho.
**Nota para Leo:** a esta altura los puntos no valen nada, y la clase lo sabe. Esperar un 1 o un 2.
**Pagos (visibles):** rojo 0, 0 · verde 10, 10.
:::

:::fase Paso 11 · Una frase: 30 segundos cada 10 puntos
**Qué se ve:** Leo dice una sola frase, que aparece en el recuadro de la regla: "**Cada 10 puntos que gane la clase en
esta ronda son 30 segundos antes para la pausa.**" Un contador nuevo debajo del marcador: "Pausa: +0:00". Tres ensayos, y
la misma escala de importancia.
**Nota para Leo:** la frase tiene que ser cierta: el lab 07 termina justo antes de la pausa en el plan de 8 horas, y Leo
la cumple. Como máximo, la clase gana un minuto y medio. [verificar con Leo: ¿minutos reales de pausa? Alternativa: que
la clase elija el ejemplo con el que se abre el lab 08]
**Pagos (visibles):** rojo 0, 0, 0 · verde 10, 10, 10.
:::

:::fase Paso 12 · "Piensen en el café de la pausa"
**Qué se ve:** ninguna regla nueva. Leo dice, despacio: "**Piensen en el café de la pausa. El primer sorbo. Salir al
pasillo y estirar las piernas.**" Después, la misma escala de importancia, sin jugar ningún ensayo.
**Nota para Leo:** esta frase no agrega ninguna consecuencia: la pausa ya estaba. Solo la trae al presente (diapositiva
122: el augmenting "trae consecuencias lejanas al presente a través del lenguaje").
:::

:::fase Paso 13 · Resultados: los puntos valen otra cosa
**Qué se ve:** tres barras con la importancia que marcó la clase: antes de la frase (paso 10), después de "30 segundos
cada 10 puntos" (paso 11) y después del café (paso 12). Debajo, el contador de pausa ganada. Por clics:
1. "Los pagos no cambiaron en toda la ronda. Los botones, tampoco."
2. "Cambiaron unas **palabras**, y con ellas cambió **cuánto valen** los puntos."
3. El nombre: **Augmenting**: establece nuevas consecuencias o altera nuestro interés en las que ya existen
   (diapositiva 122).
4. Dos formas: "30 segundos cada 10 puntos" **creó** un valor que los puntos no tenían (**formativo**); "piensen en el
   café" **aumentó** el valor de una consecuencia que ya existía (**motivador**).
5. "Y fíjense: los que todavía apretaban el rojo, ahora aprietan el verde. El augmenting no funciona solo: le dio fuerza
   al tracking."
**Nota para Leo:** el punto 5 es de Törneke et al. (2008): el augmenting actúa a través del pliance o del tracking,
potenciando o debilitando las consecuencias que ya están en juego. Si la clase ya apretaba el verde en el paso 10, el
efecto se ve solo en la escala de importancia, y basta.
:::

:::cifra
**0 cambios en el juego · 1 frase · la importancia pasó de N a N**
:::

### Cierre

:::fase Paso 14 · El mismo botón, tres razones
**Qué se ve:** una tabla que se llena por clics con los datos de la clase:

| Ronda | Qué cambió | Qué hizo la clase | Qué sostenía la elección | Nombre |
|---|---|---|---|---|
| 1 | El mundo (los pagos), sin aviso | Cambió en el ensayo N / no cambió | Que la regla coincidía con el mundo | Tracking |
| 2 | Quién miraba | el botón rojo: N con Leo mirando, N con ojos cerrados | Las consecuencias que da quien dio la regla | Pliance |
| 3 | Solo unas palabras | Importancia de N a N | El valor que las palabras dieron a los puntos | Augmenting |

Debajo: "La regla y el botón pueden ser idénticos. La diferencia está en **qué consecuencia** sostiene el seguirla".
**Nota para Leo:** este es el centro del lab. Insistir: **no se puede saber qué tipo de regla es mirando la regla ni
mirando la conducta.** "Lleva paraguas" puede ser cualquiera de las tres.
:::

:::consigna
**El mismo botón, tres razones**

No importa qué dice la regla, sino por qué la sigues. Y eso solo se ve cuando cambias algo.
:::

:::fase Paso 15 · Las tres preguntas
**Qué se ve:** tres tarjetas, una por clic, cada una con su prueba:
1. **¿Quién mira?** Si quien dio la regla deja de mirar y la conducta cae, era **pliance**.
2. **¿Qué pasa en el mundo?** Si el mundo cambia y la conducta se ajusta, era **tracking**. (Si no se ajusta, puede que
   no sea tracking, o que haya insensibilidad.)
3. **¿Qué valor le dan las palabras?** Si cambian solo las palabras sobre una consecuencia y la conducta cambia, hay
   **augmenting**.
Después, un ejemplo con las tres a la vez: "Lleva paraguas". Tres personas lo llevan. Una lo deja si su madre no la ve;
otra, si deja de llover; otra lo lleva siempre porque era de su abuela. Misma regla, mismo paraguas.
**Nota para Leo:** el ejemplo del paraguas vuelve como ejercicio en la página 4.
:::

:::fase Paso 16 · Cuando la regla es una trampa
**Qué se ve:** tres columnas, una por clic, con el riesgo de cada una:
- **Pliance generalizado:** "Primero, ¿qué quiere el otro?". La vida queda en manos de la aprobación ajena, que no se
  controla. En consulta: el consultante que busca "lo que el terapeuta quiere".
- **Tracking a corto plazo:** "Si no voy a la fiesta, estoy tranquilo". La regla es cierta hoy y falsa a largo plazo:
  la ansiedad crece y la vida se achica.
- **Augmenting que encierra:** "Para vivir, primero tengo que sentirme bien". Las palabras le dan tanto valor a
  sentirse bien que todo lo demás queda en pausa.
**Nota para Leo:** los tres ejemplos vienen de Törneke, Luciano y Valdivia-Salas (2008). Aquí encaja la diapositiva 156
("Tengo que esconder mi ansiedad para obtener respeto": pliance que no deja ver si funciona) y la 150 (los "debería" y los
"tengo que"). Recordar el paso 6: la regla más peligrosa no es la falsa, es la que **fue cierta**.
:::

:::fase Paso 17 · La regla del lab 06
**Qué se ve:** la regla con la que terminó el lab 06: "**No hay que confiar cuando algo parece tranquilo.**" Debajo, las
tres preguntas como botones. La clase vota cuál haría primero en consulta. Después, Leo las recorre:
- ¿Quién mira? ¿De quién la aprendió? ¿Alguien se enoja o se decepciona si la deja?
- ¿Qué pasa en el mundo? Cuando la sigue, ¿le va mejor? ¿Y a largo plazo?
- ¿Qué valor le dan las palabras? ¿Qué significa para esta persona "confiar"? ¿Con qué está coordinado: con ser
  ingenua, con que la vuelvan a herir?
**Nota para Leo:** no hay una respuesta correcta; la que importa la da el análisis funcional con cada persona. Remarcar
el puente con el lab 06: la regla se mantiene también porque **encaja** con la red. Cerrar con la diapositiva 158
("¡Vigila! ¡Cuidado! ¡No confíes en nadie!": notar lo que se pierde al colgarse de ese pensamiento) y la 159: usar el
lenguaje para orientar a la persona hacia sus propias consecuencias, en vez de darle otra regla.
:::

:::fase Paso 18 · Adelanto: ¿por qué hacer algo que cuesta, si nadie mira?
**Qué se hace:** "Una persona cuida a su padre enfermo cada domingo. Nadie la obliga, nadie la mira, no gana nada que se
pueda contar. ¿Por qué lo hace?". Opciones: Por obligación · Porque le conviene · Porque le importa · No se puede saber.
La clase responde y Leo marca. No se comenta.
**Para qué:** un gancho hacia el laboratorio 08 (valores y jerarquía). "Porque le importa" es augmenting: un valor es una
consecuencia construida con palabras.
:::

:::consigna
**Si nadie mira y no da puntos, ¿por qué lo hacemos?**

Lo veremos en el laboratorio 08.
:::

:::nota-desarrollo Fallos del experimento original (para la sesión de código)
Revisión de `laboratorio-reglas.html` + `js/laboratorio-reglas.js` y de `nivel2-clinico.html` + `js/nivel2-clinico.js`
en el repo `RFT-Web-Leo`. Se conservan los caminos con puntos, los tres tipos de control y el paso a la clínica. Se
corrigen estos fallos:

1. **Tres modos separados.** "Modo pliance", "modo tracking" y "modo augmenting" dan a entender que hay tres tipos de
   reglas. Son tres funciones de la conducta de seguir reglas: la misma regla puede tener cualquiera de las tres. Por eso
   el rediseño usa **una sola regla y un solo botón** en las tres rondas.
2. **El pliance es falso.** La "aprobación social" es un texto en pantalla ("✔️ Bien, hiciste lo que te dije") de un
   instructor que no existe. A nadie le importa: no hay consecuencia social real y no se puede observar pliance. En el
   rediseño, la regla la da Leo en persona y se mira lo que pasa cuando deja de mirar.
3. **El tracking no es seguir una regla.** En la fase 1 el alumno explora sin regla, y la regla llega después de que ya
   aprendió qué camino paga más: lo que hace es conducta moldeada por las contingencias. Además, todos los caminos se
   pagan según la fase y la regla aparece justo cuando ya no hace falta.
4. **La función se decide preguntando.** "¿Por qué elegiste B?" con una respuesta marcada como correcta. La función de
   una conducta no se descubre por autoinforme: se descubre cambiando el contexto y viendo qué pasa. En el rediseño, cada
   ronda cambia una sola cosa.
5. **Falta el fenómeno central: la insensibilidad.** El original nunca muestra que una regla haga que no notemos un
   cambio en el mundo, que es el hallazgo clásico (Hayes et al., 1986) y la base clínica del tema. Además, muestra los
   pagos de todos los caminos, así que no hay nada que la regla pueda ocultar.
6. **El augmenting está mal planteado y el nivel clínico clasifica por la forma.** "Ayudas a alguien importante" se
   presenta como "valor contra puntos", sin distinguir augmenting formativo y motivador. En `nivel2-clinico`, los casos se
   clasifican por su apariencia ("cuidar a un familiar" = augmenting, "reglas religiosas" = augmenting), con respuestas
   discutibles, y se mezcla qué hace el consultante con qué hace el terapeuta ("Decirle exactamente qué hacer
   (Pliance)").
7. **Resultados escritos de antemano y código no permitido.** Los textos de cada fase dicen lo que el alumno "hizo"
   ("si sigues eligiendo B, lo haces por la respuesta del instructor") sin mirar sus respuestas; emojis (🔵, 🟢, 🟣, ✔️,
   ❌, 🧠); `onclick` en `nivel2-clinico.html` y `style.display` en el JS (CSP).
:::

:::nota-desarrollo Especificaciones (para el prototipo)
- **Reutilizar el motor del lab 02** (`public/js/itaca-lab02-experimento.js`) y la escala de 1 a 5 del lab 04. Lo nuevo
  de este lab:
  1. **Dos botones** grandes del mismo tamaño y forma (rojo y verde; azul y amarillo en la versión del alumno), con su
     color escrito encima. Se encienden al empezar cada ensayo. Al elegir, el botón apretado muestra sus puntos con un
     número que sube; el otro se apaga sin mostrar nada (ronda 1) o muestra su pago antes de votar (rondas 2 y 3).
  2. **Recuadro de la regla** fijo arriba, con tres estados: texto de la regla, "la da Leo", "ninguna".
  3. **Marcador de puntos** ("N / 100" en la ronda 1) que vuelve a 0 al empezar cada ronda, y en la ronda 3 un
     **contador de pausa** ("+1:30").
  4. **Línea de ensayos** (paso 6) con los botones elegidos y, por clic, los pagos del no elegido en gris.
  5. **Dos barras con y sin mirada** (paso 9) y **tres barras de importancia** (paso 13).
  6. **Tabla de las tres rondas** (paso 14) que se llena con los datos de la clase.
- **Tabla de pagos** (fija, en datos, no en el código de la lógica):

  | Ronda | Ensayos | Rojo (azul) | Verde (amarillo) | Se ve |
  |---|---|---|---|---|
  | 1 | 1 a 4 | 10, 10, 10, 10 | 0, 0, 0, 0 | Solo el apretado |
  | 1 | 5 a 10 | 0, 0, 10, 0, 0, 0 | 10, 10, 10, 10, 10, 10 | Solo el apretado |
  | 2 | 1 a 3 (mirando) | 0, 0, 0 | 10, 10, 10 | Los dos, antes de votar |
  | 2 | 4 a 6 (ojos cerrados) | 0, 0, 0 | 10, 10, 10 | Los dos, antes de votar |
  | 3 | 1 a 2 (sin frase) | 0, 0 | 10, 10 | Los dos, antes de votar |
  | 3 | 3 a 5 (con frase) | 0, 0, 0 | 10, 10, 10 | Los dos, antes de votar |

  En la variante con dos grupos (ronda 1), los dos grupos tienen los mismos pagos y la pantalla muestra dos marcadores.

- **Versión del alumno:**
  - **Ronda 1:** igual, con los botones azul y amarillo y la misma regla. Al final: "Cambiaste en el ensayo N" o "No cambiaste de botón".
  - **Ronda 2:** sin simulación de un observador. Dos pantallas: (a) "En clase, ¿votaste lo mismo con Leo mirando que
    con los ojos cerrados?" (Sí · No · No estuve en clase); (b) una predicción: "Ana aprieta el azul cada vez que su jefa la
    ve, aunque el amarillo pague más. Su jefa se va de vacaciones. ¿Qué hará Ana?" (Seguirá con el azul · Pasará al
    amarillo · No se puede saber), con la explicación de la prueba de "¿quién mira?".
  - **Ronda 3:** igual, con la frase "Cada 10 puntos que ganes en esta ronda son 30 segundos de pausa, ahora, antes de
    seguir con la página 2". Al final, un temporizador con los segundos ganados y un botón "Empezar mi pausa" (opcional: el
    alumno puede saltarla). La pausa tiene que existir de verdad: si no, la frase sería falsa.
- **Modo presentación en una sola pantalla (regla de Leo, 9 dic, para todos los labs):** cada paso cabe entero en la
  pantalla, sin scroll, en un proyector de 16:9. La barra superior se oculta y solo aparece al pasar el mouse por arriba.
  El indicador "Paso N" de abajo desaparece o queda mínimo (por ejemplo, "7/18" pequeño en una esquina). Botón y tecla
  **F** para pantalla completa. En este lab, lo que más ocupa es el recuadro de la regla, los dos botones y el marcador
  (pasos 4 a 13), la línea de diez ensayos (paso 6) y la tabla de tres rondas (paso 14): si no caben, se reduce el texto
  o se reparte en clics, nunca se agrega scroll.
- **Rutas:** `/itaca/docente/lab-07` (modo presentación) y `/itaca/07-reglas/experimento` (alumno). Las dos con
  `sinWhatsApp`.
- **Registro por ensayo:** ronda, ensayo, botón apretado, puntos, pagos de los dos botones, condición (regla escrita,
  mirando, ojos cerrados, sin frase, con frase), importancia (1 a 5) y tiempo de respuesta en milisegundos. En la ronda 2
  del modo presentación, opcional: número de manos por botón.
- **Accesibilidad:** los botones se eligen también con teclado (R y V en clase; flechas e Intro en la versión del
  alumno); los pagos se anuncian a lectores de pantalla; el encendido de los botones se apaga con `prefers-reduced-motion`;
  el color nunca es la única diferencia entre los dos botones (llevan su color escrito).
- **Sin** `onclick`, scripts en línea ni estilos en línea (CSP).
- **Docente: no se guarda nada. Alumno:** se guarda el paso y las respuestas solo en su navegador (localStorage).
- **Pendiente:** en un estudio, la ronda 1 tendría un grupo sin regla para comparar. En clase no se puede; en la teoría
  se cita el estudio de Hayes et al. (1986), que sí lo tenía.
:::

---

## 2 · Qué acaba de pasar (en clase)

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

## 3 · Teoría y video (después de clase)

### De dónde viene la idea, y qué dice la evidencia

:::linea-tiempo
- **1966 · Skinner.** Distingue la conducta **moldeada por las contingencias** (aprendida por sus consecuencias directas)
  de la conducta **gobernada por reglas** (guiada por descripciones de las contingencias). [verificar: Skinner, 1966, en
  Kleinmuntz (Ed.), *Problem solving*]
- **1977 · Matthews, Shimoff, Catania y Sagvolden.** Las personas que pulsan un botón siguiendo instrucciones se ajustan
  peor a los cambios del programa de reforzamiento que las que aprenden por moldeamiento. [verificar: detalles]
- **1982 · Zettle y Hayes.** Proponen los tres tipos funcionales: **pliance, tracking y augmenting**, como base para
  entender la terapia cognitivo-conductual.
- **1986 · Hayes, Brownstein, Zettle, Rosenfarb y Korn.** El estudio clásico de la **insensibilidad**: participantes que
  ganaban puntos pulsando un botón; quienes recibían instrucciones dejaban de ajustarse cuando el programa cambiaba sin
  aviso, a diferencia de quienes aprendían sin ellas. Es la base de la ronda 1. [verificar: diseño exacto y resultados]
- **1989 · Hayes, Zettle y Rosenfarb.** Desarrollan las definiciones de pliance, tracking y augmenting en el libro
  *Rule-governed behavior* (Hayes, Ed.).
- **2001 · Hayes, Barnes-Holmes y Roche.** *Relational Frame Theory* explica las reglas como redes relacionales y
  distingue el augmenting **formativo** del **motivador**.
- **2008 · Törneke, Luciano y Valdivia-Salas.** Revisan los problemas psicológicos que surgen de cada tipo: el pliance
  generalizado, el tracking que funciona a corto plazo y el augmenting que mantiene la evitación.
- **2017 · Kissi y colegas.** Revisión sistemática: hay pocos estudios que manipulen directamente pliance, tracking y
  augmenting, y muchas definiciones distintas. Piden más investigación experimental.
- **2017 · Harte, Barnes-Holmes, Barnes-Holmes y McEnteggart.** Las reglas **derivadas** (que hay que deducir) pueden
  producir más persistencia ante contingencias invertidas que las reglas dadas directamente. [verificar]
- **2019 · Ruiz y colegas.** Cuestionario de Pliance Generalizado (GPQ): el pliance generalizado se asocia con malestar
  emocional y con la inflexibilidad psicológica. [verificar: autores y revista]
:::

:::comparacion Los tres tipos, lado a lado
| | Pliance | Tracking | Augmenting |
|---|---|---|---|
| **Qué mantiene seguir la regla** | Las consecuencias que da quien dio la regla por cumplirla | La coincidencia entre la regla y el mundo | El valor que las palabras dan a una consecuencia |
| **Nombre de la regla** | *Ply* | *Track* | *Augmental* |
| **Prueba** | Quitar a quien mira | Cambiar el mundo | Cambiar solo las palabras |
| **En el experimento** | Ronda 2: Leo mira / ojos cerrados | Ronda 1: el pago cambia sin aviso | Ronda 3: "30 segundos cada 10 puntos", "el café" |
| **Lado útil** | Aprender de otros antes de saber por qué; convivir | Aprender sin pasar por todas las consecuencias | Actuar por consecuencias lejanas o abstractas: valores |
| **Riesgo** | Pliance generalizado; contrapliance | Insensibilidad; reglas ciertas a corto plazo y falsas a largo plazo | Valor desmedido a sentirse bien, a tener razón, a ser aprobado |
:::

:::teoria Por qué una regla funciona: la RFT
Antes de la RFT, una regla era una "descripción de contingencias" y no quedaba claro por qué una frase podía cambiar lo que
hacemos. La RFT responde con lo que se vio en los labs 02 a 05: una regla es una red relacional, y por esa red viajan
funciones.

Para entender "si eliges el botón rojo, entonces ganas puntos" hacen falta al menos tres marcos:

- **Coordinación:** "botón rojo" está por el botón de la pantalla; "puntos", por los puntos.
- **Condicional (si… entonces):** la consecuencia depende de la conducta.
- **Temporal (antes, después):** primero se elige, después llegan los puntos.

Con esa red, el botón adquiere la función de "da puntos" **sin haberlo apretado nunca**. Esto es lo que hace tan útil al
lenguaje: aprendemos que el fuego quema sin quemarnos. Y es lo que lo hace peligroso: si la red ya dice lo que va a pasar,
la persona puede dejar de mirar lo que pasa.

Entender una regla tampoco es seguirla. Törneke et al. (2008) señalan cuatro razones para no seguir una regla que se
entiende: la conducta no está en el repertorio, quien la da no es creíble, no hay consecuencias por seguirla, o la regla
no encaja con el resto de la red de la persona (aquí vuelve el lab 06).
:::

:::teoria El orden en que se aprenden
El pliance se aprende primero. Un niño hace lo que le dicen porque quien se lo dice da consecuencias: aprobación,
regaños, premios. Sobre esa base, la comunidad enseña tracking: "lávate las manos y mira qué limpias quedan". Poco a poco
la consecuencia pasa de la persona al mundo. El augmenting aparece cuando las palabras empiezan a dar valor a
consecuencias abstractas o lejanas: "si comes verdura, vas a ser grande y fuerte" (Törneke et al., 2008).

Si el pliance no queda bajo control del contexto (si se sigue a todos, siempre), el paso al tracking se dificulta: la
persona aprende que lo que importa es lo que dicen los otros, no lo que pasa. Eso es el **pliance generalizado**.
:::

:::teoria Del pliance al tracking (diapositivas 153 a 155)
El pliance no es el enemigo: gran parte de las reglas que regulan nuestra relación con los demás empezaron como pliance
(diapositiva 149). Lo que importa es que pueda **convertirse** en tracking. El ejemplo de las diapositivas: un amigo dice
"vamos a este restaurante" y vamos por buenos modales (pliance). La comida es genial. La próxima vez aceptamos la
invitación porque queremos buena comida, no solo por cortesía (tracking).

También pasa al revés, y en consulta hay que cuidarlo. "Tienes que hacer más actividades significativas" puede empezar
como tracking ("si hago más cosas que me importan, aunque no me apetezca, mi vida será mejor") y terminar como pliance:
hacer las actividades para complacer al terapeuta. El paso del cumplimiento, verse bien o tener razón a hacer lo que
funciona es la clave para reducir la insensibilidad a las reglas (Villatte et al., 2016).
:::

:::teoria Por qué importa en clínica
Muchas reglas que llegan a consulta fueron ciertas alguna vez. "Si no molesto, no me rechazan" funcionó en una familia;
"si me quedo en casa, no me pongo nervioso" funciona todas las noches. El problema no es que sean falsas: es que siguen
mandando cuando el mundo ya cambió, o cuando a largo plazo dan lo contrario de lo que prometen.

El experimento de clase muestra las tres preguntas que guían el análisis funcional de una regla:

- **¿Quién mira?** Si la regla se sigue por aprobación, discutir si es cierta no cambia nada: hay que trabajar con lo
  que significa la aprobación para esa persona.
- **¿Qué pasa en el mundo?** Si se sigue porque "funciona", hay que mirar a qué plazo funciona y qué se pierde.
- **¿Qué valor le dan las palabras?** Si "sentirse bien" o "tener razón" vale más que todo lo demás, el trabajo es sobre
  ese valor: y ahí empieza el lab 08.

El terapeuta también da reglas. Si el consultante hace las tareas para agradar al terapeuta, eso es pliance, y suele
caerse cuando terminan las sesiones. Por eso ACT busca que la persona haga contacto con sus propias consecuencias
(tracking) y con lo que le importa (augmenting), no con la aprobación del terapeuta.
:::

:::idea-clave
Las reglas son lo que nos permite aprender sin pasar por todo. Son también lo que nos hace dejar de mirar. En consulta,
la pregunta no es si una regla es verdadera, sino qué consecuencia la sostiene y qué deja de ver la persona al seguirla.
:::

### Video

:::video El mismo botón, tres razones: pliance, tracking y augmenting
**Duración:** 4 minutos aprox.
**Resumen:** qué pasó con el botón rojo y el botón verde en clase, qué es una regla para la RFT, cómo se distinguen pliance, tracking y
augmenting con tres preguntas, y por qué una regla que fue cierta puede ser la más difícil de soltar.
:::

:::guion Guion para que Leo grabe (no se publica)
**Duración total:** 3:45 a 4:15. Tono: cercano y preciso. Formato: pantalla dividida, arriba la animación de la clase
grabada en pantalla, abajo Leo a cámara. Lo que se reutiliza está marcado con **[paso N]**.

**0:00 – 0:25 · Gancho**
"Dos botones, uno rojo y uno verde. Una regla: aprieta el rojo y ganas 10 puntos. Y es verdad. Hasta que deja de
serlo. ¿Cuánto tardarías en darte cuenta si nunca aprietas el otro?"
*Visual: [pasos 4 y 5] los botones y el marcador.*

**0:25 – 1:10 · Ronda 1: el mundo cambia**
"En clase, la regla funcionó cuatro veces. Después, sin aviso, el botón verde empezó a pagar más. Pero como solo veías lo que daba
el botón que apretabas, la regla tapaba el cambio. Eso se llama insensibilidad a las contingencias, y es el hallazgo
clásico de Hayes y su equipo en 1986. Seguir una regla porque coincide con el mundo se llama tracking. Funciona muy bien…
mientras el mundo no cambie."
*Visual: [paso 6] la línea de ensayos con los pagos ocultos destapados.*

**1:10 – 1:50 · Ronda 2: quién mira**
"Después, la regla la di yo: aprieten el botón rojo, los estoy mirando. Y luego les pedí que cerraran los ojos. La regla era la
misma, los puntos también. Lo único que cambió es que yo dejé de mirar. Si la elección cambia cuando deja de mirar quien
dio la regla, eso es pliance. Y si alguien hizo lo contrario solo para llevarme la contraria, también: contrapliance."
*Visual: [paso 9] las dos barras.*

**1:50 – 2:35 · Ronda 3: lo que valen los puntos**
"Al final, sin orden y sin nadie mirando, dije una frase: cada 10 puntos son 30 segundos antes para la pausa. No cambió
nada del juego. Pero los puntos, de pronto, importaban. Las palabras le dieron un valor nuevo a una consecuencia: eso es
augmenting. Y cuando dije 'piensen en el café', no agregué nada, solo lo hice más presente."
*Visual: [pasos 11 a 13] la frase, el contador de pausa y las tres barras.*

**2:35 – 3:15 · El mismo botón, tres razones**
"La regla fue la misma, el botón también. Lo que cambió fue qué sostenía elegirla. Por eso no puedes saber si una
regla es pliance, tracking o augmenting mirando la regla. Tienes que cambiar algo: quién mira, qué pasa en el mundo, qué
valor le dan las palabras."
*Visual: [pasos 14 y 15] la tabla y las tres preguntas.*

**3:15 – 3:55 · En consulta**
"'Si no molesto, no me rechazan.' Fue cierta alguna vez. Ahora quizás no. Antes de discutir si es verdad, pregunta: ¿quién
mira?, ¿qué pasa cuando la sigues?, ¿qué significa para ti no molestar? La regla más difícil de soltar no es la falsa.
Es la que fue cierta."
*Visual: [paso 16].*

**3:55 – 4:10 · Cierre**
"Y si nadie mira y no da puntos, ¿por qué hacemos algo que cuesta? Eso es el laboratorio ocho: los valores."
*Visual: [paso 18].*
:::

### Glosario

:::glosario
- **Regla:** estímulo verbal que especifica una relación entre una conducta y sus consecuencias; una red relacional con
  marcos de coordinación, temporales y condicionales.
- **Conducta gobernada por reglas:** conducta guiada por reglas, antes o además del contacto con las consecuencias.
- **Conducta moldeada por las contingencias:** conducta aprendida por el contacto directo con sus consecuencias.
- **Pliance:** seguir una regla por las consecuencias que da quien la dio por haberla cumplido. La regla: *ply*.
- **Contrapliance:** hacer lo contrario de una regla bajo el control de las mismas consecuencias sociales; es una forma de
  pliance.
- **Pliance generalizado:** patrón amplio y rígido de seguir reglas por la aprobación de otros, en muchos contextos.
- **Tracking:** seguir una regla por la coincidencia entre la regla y cómo funciona el mundo. La regla: *track*.
- **Augmenting:** seguir una regla porque cambia el valor de una consecuencia. La regla: *augmental*.
- **Augmenting formativo:** crea un valor que la consecuencia no tenía.
- **Augmenting motivador:** aumenta o reduce el valor de una consecuencia que ya funcionaba.
- **Insensibilidad a las contingencias:** cuando la conducta guiada por una regla no se ajusta, o se ajusta tarde, a un
  cambio en las consecuencias reales.
- **Autorregla:** una regla que la persona se dice a sí misma ("si no molesto, no me rechazan").
:::

---

## 4 · Práctica (después de clase)

### Preguntas de repaso

:::pregunta 1
En la ronda 2, ¿qué demostró que la elección del botón rojo era pliance?

- a) Que la regla la dijo Leo en voz alta.
- b) Que el botón rojo pagaba menos que el botón verde.
- c) Que la elección cambió cuando Leo dejó de mirar, con la misma regla y los mismos pagos.
- d) Que la clase dijo que obedeció a Leo.

**Respuesta: c).**
Lo que define el pliance es la consecuencia que mantiene la conducta. La única forma de saberlo es cambiar esa
consecuencia (la mirada de Leo) y dejar todo lo demás igual. Que la regla la diga una persona (a) no basta: también hay
tracks dichos por personas. Lo que la clase diga (d) es un autoinforme, no una prueba.
:::

:::pregunta 2
Una persona sigue la regla "si salgo con paraguas, no me mojo". Un día deja de llover durante semanas y deja de llevarlo.
¿Qué tipo de seguimiento de reglas era, probablemente?

- a) Pliance
- b) Tracking
- c) Augmenting formativo
- d) No se puede saber nada

**Respuesta: b).**
Cuando el mundo cambió, la conducta se ajustó: es la prueba del tracking. "Probablemente", porque una sola observación no
alcanza: habría que descartar, por ejemplo, que quien le decía que llevara paraguas se fuera de viaje al mismo tiempo.
:::

:::pregunta 3
"Cada 10 puntos son 30 segundos antes para la pausa" y "piensen en el café de la pausa". ¿Cuál es formativo y cuál
motivador?

**Respuesta comentada:**
La primera es **formativa**: los puntos no tenían valor y la frase se lo creó, coordinándolos con segundos de pausa. La
segunda es **motivadora**: la pausa ya era una consecuencia que importaba; la frase solo aumentó su valor por un momento,
haciéndola más presente.
:::

:::pregunta 4
Verdadero o falso: "Pliance, tracking y augmenting son tres tipos de reglas: se distinguen leyendo la regla".

**Respuesta: falso.**
Son tres funciones del seguir reglas. La misma frase ("aprieta el rojo", "lleva paraguas") puede ser cualquiera de las tres,
según qué consecuencia mantenga a la persona siguiéndola. Se distinguen cambiando algo y mirando qué pasa.
:::

:::pregunta 5
¿Por qué en la ronda 1 la pantalla mostraba solo los puntos del botón elegido?

- a) Para que fuera más difícil.
- b) Porque en la vida, al seguir una regla, casi nunca vemos lo que habría pasado con la otra opción.
- c) Para que la clase eligiera al azar.
- d) Por un fallo del diseño.

**Respuesta: b).**
Seguir una regla ahorra explorar. Por eso es útil, y por eso es peligroso: si nunca aprietas el otro botón, no sabes que
el mundo cambió. Así ocurre la insensibilidad a las contingencias.
:::

:::pregunta 6
Un adolescente hace siempre lo contrario de lo que le dicen sus padres. ¿Es tracking?

**Respuesta comentada:**
No necesariamente. Si lo que mantiene su conducta es la reacción de sus padres (enojarlos, mostrar independencia frente
a ellos), está bajo el control de las mismas consecuencias sociales que el pliance, solo que al revés: es
**contrapliance**. La prueba: ¿qué hace cuando sus padres no se enteran?
:::

:::pregunta 7
Una consultante dice: "Si me quedo en casa, estoy tranquila". La regla es cierta: esa noche está tranquila. ¿Dónde está
el problema?

**Respuesta comentada:**
Es tracking a corto plazo: la regla coincide con lo que pasa esa noche. A largo plazo, quedarse en casa mantiene y
aumenta la ansiedad social, y achica su vida. La regla "funciona" en el plazo que mira y falla en el que no mira. Törneke
et al. (2008) lo describen como uno de los problemas centrales del seguimiento de reglas en la ansiedad, la depresión y
las adicciones.
:::

:::pregunta 8
¿Por qué el augmenting "no funciona solo"?

**Respuesta comentada:**
Porque un augmental cambia el valor de una consecuencia, pero la conducta sigue necesitando un camino para llegar a ella:
uno que da el mundo (tracking) o uno que da otra persona (pliance). En la ronda 3, "30 segundos cada 10 puntos" hizo que los
puntos importaran, y eso hizo que la clase eligiera el botón que pagaba más: el augmenting potenció el tracking.
:::

### Ejercicios aplicados

:::ejercicio 1 · El mismo paraguas, tres historias
Tres personas inventadas siguen la regla "**lleva paraguas**".

- **Marta** lo lleva desde que su madre le dijo que, si no, se iba a enfermar.
- **Bruno** lo lleva desde que una mañana llegó empapado a una entrevista.
- **Iris** lo lleva porque el paraguas fue de su abuela, y dice: "llevarlo es llevarla conmigo".

Para cada una, predice qué hará en tres situaciones: (1) su madre se muda a otra ciudad; (2) llega el verano y no llueve
en meses; (3) alguien le dice que el paraguas es feo y anticuado.

**Solución (una posible):**
- **Marta (pliance):** (1) puede dejarlo, si lo que la mantenía era la aprobación de su madre; (2) puede seguir
  llevándolo, si su madre aún la ve; (3) poco cambia, salvo que quien lo dice también dé consecuencias sociales.
- **Bruno (tracking):** (1) nada cambia; (2) deja de llevarlo; (3) nada cambia.
- **Iris (augmenting):** (1) nada cambia; (2) probablemente sigue llevándolo; (3) la frase puede pesar, pero suele
  llevarlo igual: el valor viene de su red ("es llevarla conmigo"), no de lo que diga el otro.

Lo importante: **la regla es la misma**. Las predicciones salen de la consecuencia que sostiene a cada una. Y son
predicciones: en la vida real, muchas veces hay más de un tipo de control a la vez.
:::

:::ejercicio 2 · Las tres preguntas con una regla real
Elige una regla tuya (o esta: "**si digo que no, se van a enojar conmigo**") y responde:

1. **¿Quién mira?** ¿De quién la aprendiste? ¿Quién se molestaría si la dejaras?
2. **¿Qué pasa en el mundo?** Cuando la sigues, ¿qué pasa esa semana? ¿Y en un año?
3. **¿Qué valor le dan las palabras?** ¿Qué significa para ti que alguien se enoje contigo? ¿Con qué está coordinado
   (ser mala persona, quedarte solo)?
4. Según tus respuestas, ¿qué tipo de control pesa más? ¿Qué cambiarías primero para comprobarlo?

**Solución (con la regla de ejemplo):**
1. Suele venir de una historia en la que decir que no tenía consecuencias sociales reales (pliance). Si la conducta cambia
   con personas que no reaccionan mal, el control es social.
2. A corto plazo, decir que sí evita el enojo (tracking que funciona). A largo plazo, sobrecarga, resentimiento y
   relaciones en las que el otro no sabe lo que la persona quiere.
3. Si "que se enojen" está coordinado con "no me quieren" o "soy mala persona", el augmenting multiplica el peso de cada
   pequeño enojo.
4. Una forma de comprobarlo: decir que no en algo pequeño, con alguien de confianza, y observar qué pasa (tracking). Si
   la persona sigue diciendo que sí aunque la otra persona no se enoje nunca, pesan más las palabras que el mundo.
:::

---

## 5 · En sesión clínica y lecturas (después de clase)

:::teoria
En el laboratorio, la misma regla sostuvo la misma elección por tres razones distintas, y solo se supo cuál al cambiar
algo. En consulta pasa lo mismo: "tengo que estar bien antes de salir", "si no lo hago perfecto, mejor no lo hago" o "hay
que agradar" pueden sostenerse por aprobación, por lo que funcionan a corto plazo o por el valor que les dan las palabras.
El análisis funcional de una regla empieza por las tres preguntas.

Estas viñetas son ilustrativas: no corresponden a personas reales.
:::

:::vineta-clinica 1 · «¿Qué tendría que hacer?»
**Situación.** Lucía, de 34 años, consulta por cansancio y por "no saber qué quiere". En la primera sesión pregunta tres
veces "¿qué tendría que hacer?". Hace todas las tareas entre sesiones, con mucho detalle, y pregunta si están bien.
Cuando el terapeuta se va de vacaciones dos semanas, deja de hacerlas.

**Lo que se ve desde las reglas.** La conducta de hacer las tareas está bajo el control de la aprobación del terapeuta:
la prueba de "¿quién mira?" la hizo la propia vida, con las vacaciones. Es probable un patrón de **pliance
generalizado**: en su historia, lo que importó fue lo que otros esperaban, y por eso "no sabe qué quiere".

**Implicaciones para la intervención.**
- No reforzar el pliance con más reglas del terapeuta, aunque sean "buenas". Preguntar en cambio: "¿Qué notaste cuando
  lo hiciste?".
- Llevar la atención a las consecuencias propias de sus acciones (tracking): qué pasa en su cuerpo, en su día, en sus
  relaciones.
- Explorar con cuidado qué valor tiene la aprobación para ella (augmenting): ¿con qué está coordinado no agradar?
:::

:::vineta-clinica 2 · «Esa noche estoy tranquilo»
**Situación.** Andrés, de 27 años, dejó de ir a reuniones con amigos hace un año. Dice: "Si no voy, estoy tranquilo. Lo
he comprobado". Y es cierto: las noches que se queda en casa, la ansiedad baja. Pero cada vez lo invitan menos y cada
salida le parece más difícil.

**Lo que se ve desde las reglas.** Es **tracking** a corto plazo: la regla coincide con lo que pasa esa noche, y la
bajada de ansiedad la refuerza negativamente. El plazo largo (más ansiedad, menos amigos) no está en la regla, y por eso
no la controla. Es la ronda 1 del laboratorio en la vida: la regla fue cierta y tapa lo que cambió.

**Implicaciones para la intervención.**
- No discutir la regla: es verdad en el plazo que Andrés mira. Ampliar el plazo: "¿Y en este año, qué pasó?".
- Ayudarlo a apretar "el otro botón" con pasos pequeños, para que entre en contacto con consecuencias que la regla no le
  deja ver.
- Preguntar por lo que se pierde: qué amigos, qué momentos. Ahí empieza a construirse otra consecuencia (lab 08).
:::

:::vineta-clinica 3 · «Primero tengo que sentirme bien»
**Situación.** Elena, de 45 años, quiere volver a pintar, retomar la relación con su hermana y buscar otro trabajo. Pero
dice: "Primero tengo que sentirme bien. Cuando esté mejor, lo hago". Lleva tres años esperando.

**Lo que se ve desde las reglas.** Es un caso de **augmenting** problemático: las palabras dieron a "sentirse bien" un
valor tan alto que se volvió la condición para todo lo demás ("si me siento bien, entonces vivo"). Las acciones
valiosas quedan en oposición con el malestar, y cada intento de "sentirse bien primero" refuerza la espera. Es el ejemplo
que Törneke et al. (2008) usan para mostrar cómo el augmenting puede mantener la evitación.

**Implicaciones para la intervención.**
- Hacer visible la regla y su condicional: "si me siento bien, entonces…". ¿Desde cuándo funciona así?
- No prometer que se sentirá bien: eso reforzaría la misma red.
- Usar el augmenting a favor: conectar pintar o llamar a su hermana con lo que le importa, para que esas acciones tengan
  valor **con** el malestar. Ese es el tema del lab 08.
:::

:::advertencia Límites del modelo
- Pliance, tracking y augmenting son **categorías funcionales**: en la vida real, una conducta casi siempre está bajo
  más de un control a la vez. Sirven para hacer preguntas, no para poner etiquetas.
- La investigación experimental que manipula directamente los tres tipos es todavía escasa, y las definiciones varían
  entre autores (Kissi et al., 2017).
- El experimento de clase usa votos de la mayoría, consecuencias pequeñas (la mirada de un profesor, segundos de pausa) y
  no tiene grupo de comparación. Es una demostración, no una medida.
- Ninguna regla es "mala" por ser pliance: aprender de otros sin saber por qué es indispensable. El problema es la
  rigidez, no el tipo.
:::

:::reflexion
Piensa en una regla que le diste a alguien esta semana (a un consultante, a un hijo, a un compañero). Si la sigue,
¿será porque tú miras, porque le funciona o porque le importa? ¿Qué podrías hacer para que no dependa de que tú mires?
:::

:::puente
- **Lab 06 · Coherencia:** por qué una regla que encaja con la red cuesta tanto soltarla.
- **Lab 08 · Valores y jerarquía:** el augmenting que da fuerza a un valor.
- **Lab 09 · La fábrica del yo:** las autorreglas sobre quién soy.
:::

### Lecturas y referencias

:::referencias
**Para empezar**

- Törneke, N., Luciano, C., & Valdivia-Salas, S. (2008). Rule-governed behavior and psychological problems.
  *International Journal of Psychology and Psychological Therapy, 8*(2), 141–156. (Tiene resumen en español; está en la
  biblioteca de Leo.)
- Törneke, N. (2010). *Learning RFT: An introduction to relational frame theory and its clinical application*. New
  Harbinger. [verificar: capítulo sobre reglas y traducción al español]

**Los estudios clásicos**

- Hayes, S. C., Brownstein, A. J., Zettle, R. D., Rosenfarb, I., & Korn, Z. (1986). Rule-governed behavior and
  sensitivity to changing consequences of responding. *Journal of the Experimental Analysis of Behavior, 45*(3),
  237–256.
- Matthews, B. A., Shimoff, E., Catania, A. C., & Sagvolden, T. (1977). Uninstructed human responding: Sensitivity to
  ratio and interval contingencies. *Journal of the Experimental Analysis of Behavior, 27*(3), 453–467. [verificar]
- Zettle, R. D., & Hayes, S. C. (1982). Rule-governed behavior: A potential theoretical framework for
  cognitive-behavioral therapy. En P. C. Kendall (Ed.), *Advances in cognitive-behavioral research and therapy* (Vol. 1,
  pp. 73–118). Academic Press. [verificar: páginas]
- Hayes, S. C., Zettle, R. D., & Rosenfarb, I. (1989). Rule-following. En S. C. Hayes (Ed.), *Rule-governed behavior:
  Cognition, contingencies, and instructional control* (pp. 191–220). Plenum. [verificar: páginas]

**Para profundizar**

- Hayes, S. C., Barnes-Holmes, D., & Roche, B. (Eds.). (2001). *Relational frame theory: A post-Skinnerian account of
  human language and cognition*. Kluwer Academic/Plenum.
- Kissi, A., Hughes, S., Mertens, G., Barnes-Holmes, D., De Houwer, J., & Crombez, G. (2017). A systematic review of
  pliance, tracking, and augmenting. *Behavior Modification, 41*(5), 683–707. [verificar: volumen y páginas]
- Harte, C., Barnes-Holmes, Y., Barnes-Holmes, D., & McEnteggart, C. (2017). Persistent rule-following in the face of
  reversed reinforcement contingencies: The differential impact of direct versus derived rules. *Behavior Modification,
  41*(6), 743–763. [verificar: volumen y páginas]

**Reglas y clínica**

- Ruiz, F. J., Suárez-Falcón, J. C., Barbero-Rubio, A., & Flórez, C. L. (2019). Development and initial validation of the
  Generalized Pliance Questionnaire. *Journal of Contextual Behavioral Science, 12*, 189–198. [verificar: volumen y
  páginas]
- Villatte, M., Villatte, J. L., & Hayes, S. C. (2016). *Mastering the clinical conversation: Language as intervention*.
  Guilford Press. [verificar: traducción al español citada en las diapositivas de Leo como *Dominando la conversación
  clínica*]
- Hayes, S. C., Strosahl, K. D., & Wilson, K. G. (2012). *Acceptance and commitment therapy: The process and practice of
  mindful change* (2nd ed.). Guilford Press.
:::
