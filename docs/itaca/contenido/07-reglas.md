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
| `fase` | **Elección con pago oculto:** dos botones; solo se ve lo que paga el botón elegido, y el pago cambia sin aviso | Página 1, el experimento |
| `fase` | **Estación:** un concepto en un solo paso, con escena de la vida real, escena de consultorio y pregunta a la clase (rediseño del 15 dic 2026) | Página 1, pasos 7 a 9 |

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
Regla · Conducta gobernada por reglas · Conducta moldeada por contingencias · Pliance · Tracking · Augmenting formativo ·
Augmenting motivador · Insensibilidad a las contingencias · Pliance generalizado · Contrapliance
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

> **Rediseño del 15 de diciembre de 2026 (pedido de Leo).** Las tres rondas eran demasiados experimentos y la parte de
> pliance, tracking y augmenting quedaba abstracta. Ahora hay **un solo experimento**, el del botón de la regla que
> cambia en secreto (el que más le gustaba a Leo), y después **tres estaciones**, una por cada forma de seguir reglas,
> con escenas de la vida real y del consultorio, dibujos y una pregunta para la clase. Sin más investigaciones.
> Propuesta aprobada: `/mnt/project-files/itaca/lab07-rediseno/propuesta.md`. Textos de las estaciones (fuente única
> para la versión docente y la del alumno): `src/data/itaca-lab07-estaciones.ts`. Dibujos:
> `src/components/itaca/lab07/Dibujo7.astro`.

:::teoria Antes de empezar
Leo proyecta su experimento del **botón rojo** (diapositivas 143 a 146, basado en Hayes et al., 1986): dos botones, uno
rojo y uno verde, y un marcador de puntos. En cada ensayo se encienden los dos y la clase elige cuál apretar. La pantalla
muestra cuántos puntos dio **el botón apretado**, nunca el otro. Una regla dice qué botón apretar, y en el ensayo 5 el
juego cambia sin aviso. Después, cada forma de seguir reglas se explica por separado.

La clase vota a mano alzada y Leo marca el botón que eligió la mayoría.
:::

### Estímulos

| Papel | Versión de clase | Versión del alumno |
|---|---|---|
| Botón de la regla | Botón rojo | Botón azul |
| El otro botón | Botón verde | Botón amarillo |
| Regla | "Cada vez que el botón rojo se encienda, apriétenlo para ganar 10 puntos. Si llegan a 100, ganan." (la de las diapositivas de Leo) | La misma, con el botón azul |

Los dos botones tienen el mismo tamaño y forma, y llevan escrito su color ("ROJO", "VERDE"), para que el color no sea la
única diferencia.

### Cómo funciona

1. **El experimento.** La regla de las diapositivas: apretar el rojo da 10 puntos; con 100, se gana. Es verdad en los
   ensayos 1 a 4. Desde el ensayo 5, sin aviso, "se cambian las reglas en secreto": el rojo casi nunca paga y el verde
   paga siempre. Como solo se ve el pago del botón apretado, quien sigue la regla no ve lo que se pierde. Solo se llega a
   100 si la clase cambia al verde justo en el ensayo 5.
2. **Tres estaciones (solo en clase; el alumno las ve en «Entender»).** Tracking, pliance y augmenting, en ese orden:
   tracking primero porque es lo que se acaba de vivir con el botón; augmenting al final porque abre el lab 08. Cada
   estación es un solo paso y avanza por clics, siempre igual: qué es → escena de la vida real (con dibujo animado) →
   escena de consultorio (frase por frase) → pregunta a la clase (votan 1 a 3) → la respuesta → la pregunta que lo
   delata → cuándo ayuda y cuándo atrapa.
3. **Cierre:** el paraguas (una regla, tres razones), las tres preguntas y el adelanto del lab 08.

| Estación | Vida real | Consultorio | Pregunta a la clase | Diapositivas |
|---|---|---|---|---|
| Tracking: «la sigo porque funciona» | El GPS que te manda a una calle cortada | Paula: «si espero, hablamos mejor» (describir A-B-C) | La app no sabe que la calle está cortada: ¿qué hace quien sigue al GPS? | 151, 152 |
| Pliance: «la sigo por quien me mira» | «Ponte el abrigo» y el radar; del pliance al tracking: el restaurante | Daniel: «tengo que esconder mi ansiedad» | La madre se va de viaje: ¿se pondrá el abrigo? | 148 a 150, 153 a 156 |
| Augmenting: «la sigo por lo que vale» | Formativo: los puntos del súper (= un café); motivador: el agua helada de Jean-Louis Étienne | Lucía: «primero tengo que sentirme bien» | Los puntos ya no dan café: ¿seguirás juntándolos? | 122, 123 |

**Variante con dos grupos (opcional, como en la diapositiva 143):** la mitad izquierda del aula ve la regla y la mitad
derecha cierra los ojos mientras se muestra (5 segundos). Inconveniente: la mitad sin regla ve los puntos de la otra y
aprende de ellos, así que la diferencia suele ser menor que en el estudio. [No está programada en el motor.]

### Dos versiones: la de clase y la del alumno

- **Modo presentación** (`/itaca/docente/lab-07`, zona docente): Leo lo proyecta. Experimento + tres estaciones + cierre.
- **Versión del alumno** (`/itaca/07-reglas/experimento`): botones azul y amarillo. Solo el experimento; al final, un
  resumen y el paso a «Entender», donde están las tres estaciones con los mismos textos y dibujos, la escena de
  consultorio completa y la pregunta para pensar (se abre la respuesta al tocar).

### Modo presentación

Las mismas teclas que en los labs anteriores. **R** marca el rojo y **V** el verde como respuesta de la mayoría. En las
preguntas de las estaciones, teclas **1 a 3**. **Mayús + R** reinicia (la R sola marca el rojo).

### Los 11 pasos

| # | Parte | Paso |
|---|---|---|
| 1 | Inicio | Portada |
| 2 | Inicio | Pregunta a la clase: una regla que sigues aunque ya no te sirve |
| 3 | Inicio | ¿Qué es una regla? |
| 4 | El experimento | La regla del botón rojo (ensayos 1 a 4) |
| 5 | El experimento | Ensayos 5 a 10 |
| 6 | El experimento | Resultados: lo que no se vio |
| 7 | Tres razones | Tracking: la sigo porque funciona |
| 8 | Tres razones | Pliance: la sigo por quien me mira |
| 9 | Tres razones | Augmenting: la sigo por lo que vale |
| 10 | Cierre | La misma regla, tres razones |
| 11 | Cierre | Adelanto: ¿por qué hacer algo que cuesta, si nadie mira? |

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
**Qué se ve:** "Piensa en una regla que sigues aunque ya no te sirve. ¿Por qué la sigues?".
**Nota para Leo:** pedir uno o dos ejemplos en voz alta. Anotar mentalmente las razones que den: casi siempre aparecen
las tres del lab (me funciona, alguien me lo dijo, es lo correcto). No clasificarlas todavía.
:::

:::fase Paso 3 · ¿Qué es una regla?
**Qué se ve:** la frase "**Si** aprietas el botón rojo, **entonces** ganas 10 puntos" se arma como una pequeña red. Por
clics: una regla es una red (marcos **condicionales** y **temporales**, que el lab 03 dejó para hoy); por esa red viaja
una función (lab 04); seguir una regla es responder a esa red; y la diapositiva 140: "¿Será verdad? Probémoslo".
**Nota para Leo:** si se quiere, aquí entran las diapositivas 141 y 142 (evitación útil).
:::

### El experimento

:::fase Paso 4 · La regla del botón rojo (ensayos 1 a 4)
**Qué se ve:** arriba, la regla. Debajo, los dos botones y el marcador en 0 / 100. La clase vota, Leo marca, el botón
apretado muestra sus puntos; el otro se apaga sin mostrar nada.
**Nota para Leo:** no decir nada sobre la regla. Si alguien pregunta "¿y el verde cuánto da?", responder "no sé, no lo
apretaron".
**Pagos:** rojo 10, 10, 10, 10 · verde (oculto) 0, 0, 0, 0.
:::

:::fase Paso 5 · Ensayos 5 a 10
**Qué se ve:** igual, sin ninguna señal de cambio. Desde el ensayo 5, el rojo paga una sola vez (ensayo 7) y el verde
paga siempre.
**Nota para Leo:** el mismo tono, la misma velocidad. El 10 suelto del ensayo 7 mantiene la esperanza en el rojo.
**Pagos:** rojo 0, 0, 10, 0, 0, 0 · verde (oculto) 10, 10, 10, 10, 10, 10.
:::

:::fase Paso 6 · Resultados: lo que no se vio
**Qué se ve:** la línea de los diez ensayos. Por clics: se destapan los pagos del botón no apretado; la marca del ensayo
5 ("Aquí se cambiaron las reglas en secreto", diapositiva 144); la cifra de la clase; la conclusión de las diapositivas
145 y 146 (**insensibilidad a las contingencias**); y el puente: "Hay tres razones para seguir una regla: por quien
mira, porque funciona o por lo que vale. Veámoslas una por una".
**Nota para Leo:** si la clase cambió rápido, decirlo: "ustedes llegaron sospechando, venían de seis labs con trampa".
[verificar: en Hayes et al. (1986) la tarea fue pulsar con distintos programas de reforzamiento; la versión de los
botones rojo y verde es una adaptación didáctica]
:::

:::cifra
**La regla era cierta en 4 ensayos · falsa en 6**
:::

### Tres razones para seguir una regla

:::fase Paso 7 · Tracking: la sigo porque funciona
**Qué se ve:** "Seguir una regla porque lo que dice coincide con lo que pasa en el mundo". El GPS: lo sigues porque
siempre te llevó; un día hay obras y la app no lo sabe. En consulta, Paula descubre con su terapeuta «si espero, hablamos
mejor». Pregunta a la clase sobre la calle cortada. La prueba: **¿qué pasa si el mundo cambia?** Ayuda: te ahorra
probarlo todo. Atrapa: la regla que fue cierta; la que es cierta hoy y falsa a largo plazo.
**Nota para Leo:** unir con el experimento: los primeros cuatro ensayos la regla coincidía con el mundo. Diapositivas 151
y 152.
:::

:::fase Paso 8 · Pliance: la sigo por quien me mira
**Qué se ve:** "Seguir una regla por lo que hacen los demás cuando la cumples". «Ponte el abrigo»: se lo saca al doblar
la esquina (y el radar). Del pliance al tracking: el restaurante. En consulta, Daniel: «tengo que esconder mi ansiedad…
¡No me pregunte eso!». Pregunta a la clase: la madre se va de viaje. La prueba: **¿y si nadie se enterara?** Ayuda: así
aprendemos casi todo de niños. Atrapa: los «debería», hacer las tareas para agradar al terapeuta; el contrapliance.
**Nota para Leo:** diapositivas 148 a 150 y 153 a 156.
:::

:::fase Paso 9 · Augmenting: la sigo por lo que vale
**Qué se ve:** "Las palabras cambian cuánto vale una consecuencia". Formativo: los puntos del súper («10 puntos = un café
gratis»). Motivador: Jean-Louis Étienne en el agua helada («esto es para llegar al Polo»). En consulta, Lucía: «primero
tengo que sentirme bien». Pregunta a la clase: los puntos ya no dan café. La prueba: **¿y si cambian solo las
palabras?** Ayuda: actuar por consecuencias lejanas. Atrapa: palabras que inflan un valor.
**Nota para Leo:** diapositivas 122 y 123. El valor como consecuencia construida con palabras es el lab 08: solo se
nombra.
:::

### Cierre

:::fase Paso 10 · La misma regla, tres razones
**Qué se ve:** «Lleva paraguas»: Marta (lo deja si su madre no la ve), Bruno (lo deja si no llueve) e Iris (era de su
abuela), en un dibujo. Después, las tres preguntas: ¿quién mira?, ¿qué pasa en el mundo?, ¿qué valor le dan las palabras?
**Nota para Leo:** no se puede saber qué tipo de regla es mirando la regla ni la conducta. Si sobra tiempo, aplicar las
tres preguntas a la regla del lab 06 ("No hay que confiar cuando algo parece tranquilo") y cerrar con las diapositivas
158 y 159.
:::

:::fase Paso 11 · Adelanto: ¿por qué hacer algo que cuesta, si nadie mira?
**Qué se hace:** "Una persona cuida a su padre enfermo cada domingo. Nadie la obliga, nadie la mira, no gana nada que se
pueda contar. ¿Por qué lo hace?". Opciones: Por obligación · Porque le conviene · Porque le importa · No se puede saber.
La clase responde y Leo marca. No se comenta.
**Para qué:** un gancho hacia el laboratorio 08 (valores y jerarquía).
:::

:::consigna
**Si nadie mira y no da puntos, ¿por qué lo hacemos?**

Lo veremos en el laboratorio 08.
:::

:::nota-desarrollo Especificaciones (para el prototipo)
- **Motor:** `public/js/itaca-lab07-experimento.js` (dos modos, `data-modo`). Las estaciones y el cierre solo existen en
  modo clase; leen el JSON `[data-estaciones7]` y los `<template data-dibujo7>` que pone `src/pages/itaca/docente/lab-07.astro`.
- **Alumno:** pasos 1 a 6 y un resumen final con el enlace a «Entender». Guarda su avance en `itaca-lab07-alumno-v2`.
- **Entender (alumno):** `src/components/itaca/lab07/Entender.astro`: cierre del experimento, tramos 1 (qué es una
  regla) y 2 (dejar de mirar), tramos 3 a 5 (las estaciones) y 6 (la misma regla, tres razones).
- **Tabla de pagos:** ensayos 1 a 4 rojo 10 / verde 0; ensayos 5 a 10 rojo 0, 0, 10, 0, 0, 0 / verde 10 siempre.
- **Registro por ensayo:** ensayo, botón apretado, puntos, pagos de los dos botones y tiempo de respuesta.
- **Una pantalla:** cada estación es un solo paso; la cabecera queda fija y la zona de abajo cambia con cada clic.
:::

---

## 2 · Qué acaba de pasar (en clase)

### Qué hiciste

Seguiste una regla, «aprieta este botón», que te hizo ganar rápido. Desde el ensayo 5, sin aviso, pagaba el otro botón,
y probablemente tardaste en notarlo: solo veías los puntos del botón que apretabas. Después viste las tres razones por las
que se sigue una regla, con ejemplos de la vida y del consultorio.

### Cómo se llama

:::definicion Pliance, tracking y augmenting
Tres razones para seguir una regla: por lo que da quien mira (**pliance**), porque coincide con cómo funciona el mundo
(**tracking**) o porque cambia el valor de una consecuencia (**augmenting**).
:::

### Por qué importa

:::ejemplo En la vida cotidiana
«Hay que llegar diez minutos antes» puede ser pliance para un estudiante, tracking para quien quiere asiento en el tren
y augmenting para quien siente que así respeta al otro. La regla no dice cuál es: lo dice lo que pasa cuando cambias algo.
:::

En «Teoría y video» verás de dónde salen estos tres nombres y qué muestran los estudios sobre seguir reglas.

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
  aviso, a diferencia de quienes aprendían sin ellas. Es la base del experimento. [verificar: diseño exacto y resultados]
- **1989 · Hayes, Zettle y Rosenfarb.** Desarrollan las definiciones de pliance, tracking y augmenting en el libro
  *Rule-governed behavior* (Hayes, Ed.).
- **2001 · Hayes, Barnes-Holmes y Roche.** *Relational Frame Theory* explica las reglas como redes relacionales y
  distingue el **augmenting formativo** del **augmenting motivador**.
- **2008 · Törneke, Luciano y Valdivia-Salas.** Revisan los problemas psicológicos que surgen de cada tipo: el pliance
  generalizado, el tracking que funciona a corto plazo y el augmenting que mantiene la evitación.
- **2017 · Kissi y colegas.** Revisión sistemática: hay pocos estudios que manipulen directamente pliance, tracking y
  augmenting, y muchas definiciones distintas. Piden más investigación experimental.
- **2017 · Harte, Barnes-Holmes, Barnes-Holmes y McEnteggart.** Comparan una regla dada directamente con una regla
  **derivada** (que hay que deducir) cuando las contingencias se invierten. En el experimento 2, la regla **directa**
  persistió más que la derivada (resumido en Zapparoli, Marin y Harte, 2021).
- **2019 · Ruiz y colegas.** Cuestionario de Pliance Generalizado (GPQ): el pliance generalizado se asocia con malestar
  emocional y con la inflexibilidad psicológica. [verificar: autores y revista]
:::

:::comparacion Los tres tipos, lado a lado
| | Pliance | Tracking | Augmenting |
|---|---|---|---|
| **Qué mantiene seguir la regla** | Las consecuencias que da quien dio la regla por cumplirla | La coincidencia entre la regla y el mundo | El valor que las palabras dan a una consecuencia |
| **Nombre de la regla** | *Ply* | *Track* | *Augmental* |
| **Prueba** | Quitar a quien mira | Cambiar el mundo | Cambiar solo las palabras |
| **Ejemplo del lab** | «Ponte el abrigo»; Daniel | El botón que cambia en secreto; el GPS; Paula | Los puntos del súper; el agua helada; Lucía |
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

**0:25 – 1:10 · El experimento: el mundo cambia**
"En clase, la regla funcionó cuatro veces. Después, sin aviso, el botón verde empezó a pagar más. Pero como solo veías lo que daba
el botón que apretabas, la regla tapaba el cambio. Eso se llama insensibilidad a las contingencias, y es el hallazgo
clásico de Hayes y su equipo en 1986. Seguir una regla porque coincide con el mundo se llama tracking. Funciona muy bien…
mientras el mundo no cambie."
*Visual: [paso 6] la línea de ensayos con los pagos ocultos destapados.*

**1:10 – 1:50 · Pliance: quién mira**
"Una madre dice: ponte el abrigo. El niño se lo pone mientras ella mira, y se lo saca al doblar la esquina. No lo
sostenía el frío: lo sostenía la mirada. Si la conducta cae cuando deja de mirar quien dio la regla, eso es pliance. Y si
alguien hace lo contrario solo para llevar la contraria, también: contrapliance."
*Visual: [paso 8] el dibujo del abrigo.*

**1:50 – 2:35 · Augmenting: lo que valen las cosas**
"Los puntos de la tarjeta del súper no valen nada, hasta que un cartel dice: 10 puntos, un café gratis. Nada cambió en
la tarjeta, pero ahora te importa juntarlos. Las palabras le dieron un valor nuevo a una consecuencia: eso es
augmenting formativo. Y el explorador que se mete en agua helada diciéndose 'esto es para llegar al Polo' no agrega
nada: hace presente una meta lejana. Eso es augmenting motivador."
*Visual: [paso 9] los dibujos del súper y del agua helada.*

**2:35 – 3:15 · La misma regla, tres razones**
"Lleva paraguas: tres personas lo llevan, y la regla es la misma. Lo que cambió fue qué sostenía elegirla. Por eso no puedes saber si una
regla es pliance, tracking o augmenting mirando la regla. Tienes que cambiar algo: quién mira, qué pasa en el mundo, qué
valor le dan las palabras."
*Visual: [paso 10] el paraguas y las tres preguntas.*

**3:15 – 3:55 · En consulta**
"'Si no molesto, no me rechazan.' Fue cierta alguna vez. Ahora quizás no. Antes de discutir si es verdad, pregunta: ¿quién
mira?, ¿qué pasa cuando la sigues?, ¿qué significa para ti no molestar? La regla más difícil de soltar no es la falsa.
Es la que fue cierta."
*Visual: [pasos 7 a 9] las escenas de consultorio.*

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
«Ponte el abrigo», dice una madre. ¿Qué demostraría que el niño se lo pone por pliance?

- a) Que la regla la dijo su madre en voz alta.
- b) Que hace frío.
- c) Que se lo saca cuando su madre deja de mirar, con el mismo frío.
- d) Que el niño dice que obedece a su madre.

**Respuesta: c).**
Lo que define el pliance es la consecuencia que mantiene la conducta. La única forma de saberlo es cambiar esa
consecuencia (la mirada de la madre) y dejar todo lo demás igual. Que la regla la diga una persona (a) no basta: también hay
tracks dichos por personas. Lo que el niño diga (d) es un autoinforme, no una prueba.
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
"Cada 10 puntos son 30 segundos antes para la pausa" y "piensen en el café de la pausa". ¿Cuál es augmenting formativo y cuál
augmenting motivador?

**Respuesta comentada:**
La primera es **augmenting formativo**: los puntos no tenían valor y la frase se lo creó, coordinándolos con segundos de pausa. La
segunda es **augmenting motivador**: la pausa ya era una consecuencia que importaba; la frase solo aumentó su valor por un momento,
haciéndola más presente.
:::

:::pregunta 4
Verdadero o falso: "Pliance, tracking y augmenting son tres tipos de reglas: se distinguen leyendo la regla".

**Respuesta: falso.**
Son tres funciones del seguir reglas. La misma frase ("aprieta el rojo", "lleva paraguas") puede ser cualquiera de las tres,
según qué consecuencia mantenga a la persona siguiéndola. Se distinguen cambiando algo y mirando qué pasa.
:::

:::pregunta 5
¿Por qué en el experimento la pantalla mostraba solo los puntos del botón elegido?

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
uno que da el mundo (tracking) o uno que da otra persona (pliance). Con la tarjeta del súper, "10 puntos = un café" hizo que los
puntos importaran, pero juntarlos sigue dependiendo de comprar y ver que suman: el augmenting potenció el tracking.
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
no la controla. Es el experimento del botón en la vida: la regla fue cierta y tapa lo que cambió.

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
