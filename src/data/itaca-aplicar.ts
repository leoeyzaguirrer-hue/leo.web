// Parada «Aplicar» (3 paradas): preguntas que se corrigen solas, sin IA ni revisión humana.
// Se muestran de a una (public/js/itaca-aplicar.js). Acierto: frase de por qué + siguiente. Error: pista breve + reintentar.
// Regla de Leo (escalera): solo preguntas sobre el tema del propio laboratorio.

export interface Opcion { texto: string; ok?: boolean; /** Pista si se elige esta opción equivocada. */ pista?: string }
export type Pregunta =
  | { tipo: 'opcion'; enunciado: string; opciones: Opcion[]; bien: string }
  | { tipo: 'clasificar'; enunciado: string; categorias: string[]; items: { texto: string; correcta: string }[]; pista: string; bien: string }
  | { tipo: 'completar'; enunciado: string; /** Texto con huecos {0}, {1}… */ frase: string; huecos: { opciones: string[]; correcta: string }[]; pista: string; bien: string };

export const preguntasAplicar: Record<string, Pregunta[]> = {
  '01': [
    {
      tipo: 'opcion',
      enunciado: 'Aprendiste A1→B1 y B1→C1. En la prueba ves B1 arriba y eliges A1. ¿Qué relación se puso a prueba?',
      opciones: [
        { texto: 'Reflexividad', pista: 'La reflexividad es un estímulo consigo mismo (A1 con A1). Aquí hay dos estímulos distintos.' },
        { texto: 'Simetría', ok: true },
        { texto: 'Transitividad', pista: 'La transitividad combina dos relaciones y se salta el nodo (A1→C1). Aquí solo das vuelta una.' },
        { texto: 'Equivalencia', pista: 'La equivalencia combina y da vuelta a la vez (C1→A1). Aquí hay una sola relación, al revés.' },
      ],
      bien: 'Diste vuelta una relación aprendida: de A1→B1 a B1→A1. Eso es simetría.',
    },
    {
      tipo: 'clasificar',
      enunciado: 'Aprendiste A→B y B→C. Clasifica cada prueba según la propiedad que evalúa.',
      categorias: ['Reflexividad', 'Simetría', 'Transitividad', 'Equivalencia'],
      items: [
        { texto: 'C→A', correcta: 'Equivalencia' },
        { texto: 'B→A', correcta: 'Simetría' },
        { texto: 'A→A', correcta: 'Reflexividad' },
        { texto: 'A→C', correcta: 'Transitividad' },
      ],
      pista: 'Pregúntate: ¿es el mismo estímulo, una relación al revés, dos relaciones combinadas, o combinadas y al revés?',
      bien: 'Mismo estímulo, reflexividad. Una al revés, simetría. Dos combinadas, transitividad. Combinadas y al revés, equivalencia.',
    },
    {
      tipo: 'opcion',
      enunciado: 'En las pruebas no se dice si acertaste hasta terminar la ronda. ¿Por qué?',
      opciones: [
        { texto: 'Para que el experimento dure menos.', pista: 'El tiempo no es la razón. Piensa en qué pasaría si te dijeran «correcto» en la prueba.' },
        { texto: 'Porque si te dicen «correcto», aprendes esa relación ahí mismo y ya no se sabe si la derivaste.', ok: true },
        { texto: 'Porque en las pruebas no hay respuestas correctas.', pista: 'Sí las hay: las que siguen la red que aprendiste. Solo que no se refuerzan.' },
        { texto: 'Para no poner nervioso a quien responde.', pista: 'No es por los nervios. Es por lo que se quiere medir: lo que aparece sin enseñarse.' },
      ],
      bien: 'Una relación derivada aparece sin reforzamiento directo. Si se reforzara en la prueba, pasaría a ser entrenada.',
    },
    {
      tipo: 'opcion',
      enunciado: '¿Por qué el experimento usa figuras raras y sílabas sin sentido, y no palabras conocidas?',
      opciones: [
        { texto: 'Para que sea más difícil.', pista: 'La dificultad no es el objetivo. Piensa en qué traen consigo las palabras conocidas.' },
        { texto: 'Porque las palabras conocidas no sirven para la igualación a la muestra.', pista: 'Sí sirven (Sidman usó palabras). El problema es otro: ya tienen relaciones entre sí.' },
        { texto: 'Para que no traigan relaciones previas (forma, orden, significado) y la única forma de acertar sea derivar.', ok: true },
        { texto: 'Para que nadie pueda tomar notas.', pista: 'Tomar notas no es el problema. Piensa en por qué elegirías «uno» con «dos» sin entrenarlo.' },
      ],
      bien: 'Con estímulos arbitrarios, solo la red que aprendiste te permite responder de forma consistente.',
    },
    {
      tipo: 'opcion',
      enunciado: 'Se entrena A1→B1, A1→C1 y A1→D1. ¿Qué forma de entrenamiento es?',
      opciones: [
        { texto: 'Lineal', pista: 'En la lineal cada relación sigue a la anterior (A→B, B→C, C→D). Aquí A está siempre arriba.' },
        { texto: 'Uno a muchos', ok: true },
        { texto: 'Muchos a uno', pista: 'En muchos a uno varias muestras van a la misma comparación (B→A, C→A). Aquí es al revés.' },
      ],
      bien: 'A1 es la muestra compartida: va con varias comparaciones. Es el nodo. Así entrenó Sidman en 1971.',
    },
    {
      tipo: 'opcion',
      enunciado: 'Se entrena A→B, B→C y C→D en una clase de 4 miembros. ¿Cuántas relaciones derivadas aparecen, sin contar la reflexividad?',
      opciones: [
        { texto: '3', pista: '3 son las entrenadas. Cuenta las que aparecen al revés, combinando y las dos cosas.' },
        { texto: '6', pista: 'Te faltan algunas. Hay 12 relaciones posibles entre 4 estímulos distintos; quita las entrenadas.' },
        { texto: '9', ok: true },
        { texto: '12', pista: '12 son todas las posibles. Tres de ellas no son derivadas: las entrenaste.' },
      ],
      bien: 'Con 4 miembros hay 4 × 3 = 12 relaciones posibles. Menos las 3 entrenadas, quedan 9: es (4 − 1)².',
    },
    {
      tipo: 'completar',
      enunciado: 'Completa la cuenta para una clase de 10 miembros entrenada en serie.',
      frase: 'Entrenas {0} relaciones y aparecen {1} derivadas, sin contar la reflexividad.',
      huecos: [
        { opciones: ['9', '10', '45', '81', '90'], correcta: '9' },
        { opciones: ['9', '10', '45', '81', '90'], correcta: '81' },
      ],
      pista: 'Entrenas una relación menos que el número de miembros. Las derivadas son ese número al cuadrado.',
      bien: 'Entrenas 10 − 1 = 9, y aparecen 9² = 81. Lo entrenado crece de uno en uno; lo derivado, al cuadrado.',
    },
    {
      tipo: 'opcion',
      enunciado: 'Una persona acierta todas las pruebas de simetría, pero responde al azar en las de transitividad. ¿Qué conclusión es la más adecuada?',
      opciones: [
        { texto: 'Le falta capacidad de razonamiento abstracto.', pista: 'Esa explicación apunta a algo interno que no se puede observar. Busca variables que se puedan cambiar.' },
        { texto: 'No se demostró una clase de equivalencia: hay que revisar el entrenamiento y qué tan firmes eran las relaciones aprendidas.', ok: true },
        { texto: 'Se formó una clase incompleta, que vale igual.', pista: 'Para hablar de clase tienen que cumplirse todas las propiedades.' },
        { texto: 'La prueba estaba mal hecha, seguro.', pista: 'Podría ser, pero no es lo primero. Mira antes lo que la persona aprendió.' },
      ],
      bien: 'Sin todas las propiedades no hay clase. Y la explicación se busca en la historia de entrenamiento, no en una capacidad interna.',
    },
    {
      tipo: 'opcion',
      enunciado: 'Un niño aprende que su perro se llama «Toby» (oye «Toby» y mira al perro). Después aprende que «Toby» se escribe TOBY. Un día ve escrito TOBY y busca al perro con la mirada. ¿Qué relación nadie le enseñó?',
      opciones: [
        { texto: 'Oír «Toby» y mirar al perro.', pista: 'Esa la aprendió directamente: fue la primera.' },
        { texto: 'Oír «Toby» y pensar en TOBY escrito.', pista: 'Esa también se la enseñaron: es la segunda relación.' },
        { texto: 'Ver TOBY escrito y buscar al perro.', ok: true },
      ],
      bien: 'De «Toby» → perro y «Toby» → TOBY derivó TOBY → perro. Es la misma jugada que hiciste en el experimento, con palabras de la vida real.',
    },
  ],
  '02': [
    {
      tipo: 'opcion',
      enunciado: 'En la frase «Un pangolín es un mamífero», ¿cuál es la clave relacional?',
      opciones: [
        { texto: 'Pangolín', pista: 'El pangolín es una de las cosas que se relacionan. Busca lo que está entre ellas.' },
        { texto: 'Mamífero', pista: 'Mamífero es la otra cosa que se relaciona. La clave es la que dice cómo relacionarlas.' },
        { texto: '«Es»', ok: true },
        { texto: 'La frase completa', pista: 'La frase tiene tres piezas: dos cosas que se relacionan y una que dice cómo. ¿Cuál es esa?' },
      ],
      bien: 'Pangolín y mamífero son lo que se relaciona. «Es» indica qué tipo de relación hacer entre ellos: de coordinación.',
    },
    {
      tipo: 'opcion',
      enunciado: 'En la animación, a Nico le enseñaron a señalar el árbol cuando oía «árbol», pero nunca a decir «árbol» al ver uno. ¿Por qué era importante enseñarle una sola dirección?',
      opciones: [
        { texto: 'Porque decir una palabra es más difícil que señalar.', pista: 'La dificultad no es la razón. Piensa en qué se quería comprobar después.' },
        { texto: 'Para poder probar si respondía en la otra dirección sin que se la enseñaran.', ok: true },
        { texto: 'Porque los niños primero escuchan y después hablan.', pista: 'Puede ser cierto, pero no explica el diseño. ¿Qué pasaría si le enseñaran las dos?' },
        { texto: 'No era importante: daba lo mismo.', pista: 'Si se enseñan las dos direcciones, ya no se puede saber si alguna apareció sola.' },
      ],
      bien: 'Si se enseñan las dos direcciones, no hay forma de saber si la segunda se derivó. Una sola dirección enseñada y la otra probada: así se ve una relación derivada.',
    },
    {
      tipo: 'opcion',
      enunciado: 'Te dicen: «Un KIRO es un gato». Nadie te dice nada más. ¿Qué puedes responder sin que te lo enseñen?',
      opciones: [
        { texto: 'Que un gato es un KIRO.', ok: true },
        { texto: 'Nada: solo sabes lo que te dijeron.', pista: 'Mira la frase al revés. ¿Te parece verdadera, aunque nadie te la haya dicho?' },
        { texto: 'Que un KIRO es un perro.', pista: 'Un gato no es un perro, así que eso no sale de la frase.' },
        { texto: 'Que KIRO se parece a la palabra gato.', pista: 'No se parecen en nada. Lo que los une es la clave «es».' },
      ],
      bien: 'Con «es», si A va con B, B va con A. Eso se llama implicación mutua: la frase te la dieron en una dirección y la otra la pusiste tú.',
    },
    {
      tipo: 'opcion',
      enunciado: 'Te dicen: «Un GORP es un BLIC» y «Un BLIC es un perro». Respondes que un GORP es un perro. ¿Cómo se llama lo que hiciste?',
      opciones: [
        { texto: 'Implicación mutua', pista: 'La mutua da vuelta una sola relación. Aquí juntaste dos frases.' },
        { texto: 'Implicación combinatoria', ok: true },
        { texto: 'Responder relacional no arbitrario', pista: 'GORP y BLIC no se parecen en nada a un perro. No relacionaste por parecido.' },
        { texto: 'Generalización de la clave', pista: 'No apareció ninguna clave nueva. Combinaste dos frases con la misma clave.' },
      ],
      bien: 'Juntaste dos relaciones (GORP–BLIC y BLIC–perro) y salió una tercera que nadie te dijo. Eso es implicación combinatoria.',
    },
    {
      tipo: 'opcion',
      enunciado: '¿Qué necesitó Nico para poder decir «árbol» al ver un árbol, sin que nadie se lo enseñara?',
      opciones: [
        { texto: 'Ver muchos árboles distintos.', pista: 'Ver árboles no le enseña a relacionar una palabra con una cosa. Piensa en lo que pasó antes, con la pelota y el perro.' },
        { texto: 'Que su papá lo felicitara cada vez que decía «árbol».', pista: 'Si lo hubieran felicitado por decirlo, se lo habrían enseñado. Y no se lo enseñaron.' },
        { texto: 'Muchos «es» con muchos objetos distintos, en las dos direcciones.', ok: true },
        { texto: 'Nada: los niños nacen sabiendo hacerlo.', pista: 'Un niño más pequeño, sin esa historia, no lo hace. Algo tuvo que aprender antes.' },
      ],
      bien: 'Primero aprendió «es» con pelota, perro, zapato y manzana, de la palabra a la cosa y de la cosa a la palabra. Con esa historia, la vuelta del árbol apareció sola.',
    },
    {
      tipo: 'opcion',
      enunciado: '¿Cuál de estos es un ejemplo de responder relacional arbitrariamente aplicable?',
      opciones: [
        { texto: 'Un mono elige siempre la más grande de dos frutas.', pista: 'El tamaño está en las frutas mismas. Eso es relacionar por cómo son físicamente.' },
        { texto: 'Una paloma picotea la luz del mismo color que la muestra.', pista: 'El color está en las luces mismas: la paloma relaciona por parecido.' },
        { texto: 'Un niño oye «perro» y elige la tarjeta donde está escrito PERRO.', ok: true },
        { texto: 'Un perro va hacia el plato más lleno.', pista: 'Cuál está más lleno se ve en los platos. No hace falta ninguna clave.' },
      ],
      bien: 'El sonido «perro» y las letras PERRO no se parecen en nada. Los une una historia con la comunidad que habla, no el parecido. Eso es RRAA.',
    },
    {
      tipo: 'opcion',
      enunciado: 'A ti te bastaron seis ensayos para aprender ◈. A un niño le lleva años aprender «es». ¿Por qué?',
      opciones: [
        { texto: 'Porque los adultos son más inteligentes.', pista: 'Esa explicación no dice qué cambió. Piensa en qué ya tenías tú antes de empezar.' },
        { texto: 'Porque ◈ se parece al signo igual.', pista: 'El símbolo se eligió para que no se pareciera a ningún signo conocido.' },
        { texto: 'Porque ya tenías el marco de coordinación: ◈ solo tuvo que entrar en el mismo grupo que «es».', ok: true },
        { texto: 'Porque el experimento era muy fácil.', pista: 'Era fácil para ti, y eso es justo lo que hay que explicar. ¿Qué traías aprendido?' },
      ],
      bien: 'El niño construye el marco desde cero, con miles de ejemplos. Tú ya lo tenías: ◈ solo tuvo que funcionar como «es».',
    },
    {
      tipo: 'opcion',
      enunciado: 'Algunas personas respondieron con ⧉ igual que con ◈, aunque ⧉ nunca se entrenó. ¿Qué explica mejor lo que pasó?',
      opciones: [
        { texto: 'El experimento falló.', pista: 'No falló: lo que hicieron también dice algo sobre las claves.' },
        { texto: 'No entendieron la consigna.', pista: 'La consigna era la misma en las dos rondas. Busca qué tenía ⧉ en común con ◈.' },
        { texto: 'Generalizaron la clave: ⧉ estaba en el mismo lugar de la frase y justo después de ◈.', ok: true },
        { texto: '⧉ ya significaba «es» antes del experimento.', pista: '⧉ es un símbolo que casi nadie usa. No traía significado.' },
      ],
      bien: 'Una clave no es solo su forma: el lugar en la frase y el momento también funcionan como contexto. Eso es generalización de la clave.',
    },
    {
      tipo: 'clasificar',
      enunciado: '¿Qué frases relacionan con una clave de coordinación («es igual a», «es lo mismo que»)? Fíjate bien: que aparezca la palabra «es» no basta.',
      categorias: ['Coordinación', 'Otra relación'],
      items: [
        { texto: '«Mi hermano es igual a mi papá»', correcta: 'Coordinación' },
        { texto: '«Esta casa es más grande que la anterior»', correcta: 'Otra relación' },
        { texto: '«O sea, que soy un desastre»', correcta: 'Coordinación' },
        { texto: '«Lo contrario de valiente es cobarde»', correcta: 'Otra relación' },
      ],
      pista: 'Pregúntate si la frase dice que dos cosas son lo mismo. «Más grande que» y «lo contrario de» relacionan de otra forma, aunque lleven «es».',
      bien: '«Igual a» y «o sea» coordinan. En «es más grande que» la clave es «más grande que», y en «lo contrario de», la oposición. Esas otras claves las verás en el lab 03.',
    },
  ],
  '03': [
    {
      tipo: 'opcion',
      enunciado: 'Te enseñan: «A es más rápido que B». Sin que nadie te lo diga, respondes: «B es más lento que A». ¿Qué propiedad aparece?',
      opciones: [
        { texto: 'Simetría', pista: 'Con simetría volvería lo mismo: «B es más rápido que A». Y eso es falso. Aquí la relación volvió cambiada.' },
        { texto: 'Implicación mutua', ok: true },
        { texto: 'Implicación combinatoria', pista: 'La combinatoria junta dos relaciones. Aquí hay una sola, que vuelve en la otra dirección.' },
        { texto: 'Transformación de funciones', pista: 'Aquí no cambia lo que algo provoca. Solo se deriva la relación de vuelta.' },
      ],
      bien: 'La relación volvió, pero dada vuelta: «más rápido» se volvió «más lento». Eso es implicación mutua, y no simetría.',
    },
    {
      tipo: 'opcion',
      enunciado: '«Frío es lo opuesto de caliente. Caliente es lo opuesto de helado.» ¿Qué se deriva entre frío y helado?',
      opciones: [
        { texto: 'Frío es lo opuesto de helado.', pista: 'Haz el recorrido: frío está en un lado, caliente en el otro, y helado… ¿en qué lado queda?' },
        { texto: 'Frío es igual (o parecido) a helado.', ok: true },
        { texto: 'No se puede saber.', pista: 'Con «distinto» no se podría saber. Con «opuesto», sí: lo opuesto de lo opuesto tiene respuesta.' },
        { texto: 'Frío vale más que helado.', pista: 'Ninguna frase habla de más o de menos. La clave es «opuesto».' },
      ],
      bien: 'Lo opuesto de lo opuesto es igual. Dos relaciones de oposición se juntaron y dieron una de otro tipo: implicación combinatoria.',
    },
    {
      tipo: 'opcion',
      enunciado: '«Ana es distinta de Bea. Bea es distinta de Carla.» ¿Qué se puede derivar entre Ana y Carla?',
      opciones: [
        { texto: 'Son distintas.', pista: 'Es lo que solemos decir por costumbre. Pero ¿y si Ana y Carla fueran gemelas? Las dos frases seguirían siendo ciertas.' },
        { texto: 'Son iguales.', pista: 'Eso pasaría con «opuesto» + «opuesto». Con «distinto» no hay una respuesta segura.' },
        { texto: 'Nada preciso: pueden parecerse o no.', ok: true },
        { texto: 'Ana es lo opuesto de Carla.', pista: '«Distinto» no es «opuesto». Distinto solo dice que no son lo mismo.' },
      ],
      bien: 'En la distinción, la relación sí vuelve (Bea es distinta de Ana), pero al juntar dos distinciones no se puede saber nada preciso.',
    },
    {
      tipo: 'completar',
      enunciado: '«WIRB vale más que JOSK. DREL vale más que WIRB.» Ordena las tres figuras de más valor a menos valor.',
      frase: 'Vale más {0}, después {1} y al final {2}.',
      huecos: [
        { opciones: ['JOSK', 'WIRB', 'DREL'], correcta: 'DREL' },
        { opciones: ['JOSK', 'WIRB', 'DREL'], correcta: 'WIRB' },
        { opciones: ['JOSK', 'WIRB', 'DREL'], correcta: 'JOSK' },
      ],
      pista: 'Arma la escalera de a un escalón: WIRB queda encima de JOSK, y DREL encima de WIRB.',
      bien: 'DREL, WIRB, JOSK. Dos frases bastaron para ordenar tres figuras, aunque JOSK sea la más grande.',
    },
    {
      tipo: 'completar',
      enunciado: 'Tres palabras inventadas: X, Y y Z. Se dice «X ___ Y» e «Y ___ Z» con cada clave. ¿Qué derivas entre X y Z?',
      frase: 'Con «es igual a», X y Z son {0}. Con «es más grande que», X es {1} que Z. Con «es lo opuesto de», X y Z son {2}. Con «es distinto de», sobre X y Z {3}.',
      huecos: [
        { opciones: ['iguales', 'opuestos', 'no se sabe nada'], correcta: 'iguales' },
        { opciones: ['más grande', 'más chico', 'igual de grande'], correcta: 'más grande' },
        { opciones: ['iguales', 'opuestos', 'no se sabe nada'], correcta: 'iguales' },
        { opciones: ['son iguales', 'son distintos', 'no se sabe nada'], correcta: 'no se sabe nada' },
      ],
      pista: 'Recorre cada red de X a Z pasando por Y. Ojo con dos casos: dos opuestos seguidos, y dos distintos seguidos.',
      bien: 'Igual, más grande, igual y «no se sabe». Los mismos tres estímulos, cuatro resultados: lo decide la clave.',
    },
    {
      tipo: 'clasificar',
      enunciado: '¿De qué familia es cada clave?',
      categorias: ['Coordinación', 'Comparación', 'Oposición', 'Distinción'],
      items: [
        { texto: '«es mejor que»', correcta: 'Comparación' },
        { texto: '«significa»', correcta: 'Coordinación' },
        { texto: '«no es»', correcta: 'Distinción' },
        { texto: '«es lo contrario de»', correcta: 'Oposición' },
      ],
      pista: 'Pregúntate: ¿dice que son lo mismo, que uno está más arriba que otro, que están en polos contrarios o solo que no son lo mismo?',
      bien: '«Significa» es coordinación; «es mejor que», comparación; «es lo contrario de», oposición; «no es», distinción.',
    },
    {
      tipo: 'opcion',
      enunciado: 'Una moneda pequeña vale más que una grande, y lo sabes aunque la grande «parezca» más valiosa. ¿Qué tipo de responder es?',
      opciones: [
        { texto: 'Responder relacional no arbitrario.', pista: 'El no arbitrario sigue a la forma: elegiría la grande. Aquí respondes en contra de la forma.' },
        { texto: 'Responder relacional arbitrariamente aplicable (RRAA).', ok: true },
        { texto: 'Generalización por parecido.', pista: 'La generalización también sigue a la forma física. Aquí la forma no decide.' },
      ],
      bien: 'El valor no está en el tamaño: lo pone una clave que acordó la comunidad («vale más que»). Por eso es arbitrariamente aplicable.',
    },
    {
      tipo: 'opcion',
      enunciado: '¿Por qué la RFT dejó de usar «simetría» y «transitividad» como nombres generales?',
      opciones: [
        { texto: 'Porque Sidman estaba equivocado.', pista: 'Sidman no se equivocó: sus nombres describen muy bien la relación «igual a». El problema aparece con otras claves.' },
        { texto: 'Porque solo describen bien la relación «igual a»; con otras claves, lo que vuelve y lo que se junta puede ser distinto.', ok: true },
        { texto: 'Porque eran palabras demasiado difíciles para los alumnos.', pista: 'No es por dificultad. Piensa en qué pasó con «más que» al dar vuelta la relación.' },
        { texto: 'Porque las relaciones derivadas no existen.', pista: 'Sí existen: las derivaste en el experimento. Lo que cambió fueron los nombres para describirlas.' },
      ],
      bien: 'Con «más que» vuelve «menos que», y con «opuesto» dos relaciones dan «igual». Por eso hacía falta implicación mutua e implicación combinatoria.',
    },
    {
      tipo: 'opcion',
      enunciado: 'Verdadero o falso: «Para que haya un marco relacional basta con que la persona derive la relación de vuelta».',
      opciones: [
        { texto: 'Verdadero', pista: 'Derivar la relación de vuelta es solo una de las propiedades. ¿Cuántas hacen falta para hablar de marco?' },
        { texto: 'Falso', ok: true },
      ],
      bien: 'Hacen falta las tres a la vez: implicación mutua, implicación combinatoria y transformación de funciones.',
    },
  ],
  '04': [
    {
      tipo: 'opcion',
      enunciado: 'En el experimento, ¿cuál fue la única experiencia directa con el sonido?',
      opciones: [
        { texto: 'Leer «PISK es más que GROL».', pista: 'Esa frase creó una relación entre dos figuras, pero ninguna sonó al leerla.' },
        { texto: 'Que GROL apareciera seguida del sonido.', ok: true },
        { texto: 'La ronda en la que dijiste cuánto te incomodaba cada figura.', pista: 'En esa ronda no sonó nada. Busca el momento en que una figura estuvo junto al sonido.' },
        { texto: 'Que MIZE apareciera varias veces.', pista: 'MIZE apareció, pero nunca con sonido.' },
      ],
      bien: 'Solo GROL estuvo junto al sonido. Todo lo que incomodaron las demás llegó por relaciones, no por contacto.',
    },
    {
      tipo: 'opcion',
      enunciado: '¿Para qué estaba MIZE, que apareció tantas veces como GROL pero nunca sonó ni tenía relación con ella?',
      opciones: [
        { texto: 'Para que el experimento fuera más largo.', pista: 'No es por la duración. Piensa en con qué comparas a las demás figuras.' },
        { texto: 'Como control: para saber cuánto incomoda una figura solo por aparecer en el experimento.', ok: true },
        { texto: 'Para confundirte.', pista: 'No busca confundir. Sirve como punto de comparación.' },
        { texto: 'Porque era la figura opuesta a GROL.', pista: 'La opuesta era RANU. MIZE no tenía ninguna relación con GROL.' },
      ],
      bien: 'MIZE es el estímulo de control. Si las demás incomodan distinto que MIZE, no es por haber visto figuras: es por su relación con GROL.',
    },
    {
      tipo: 'opcion',
      enunciado: 'PISK molestó más que GROL. ¿Por qué eso no se puede explicar por generalización?',
      opciones: [
        { texto: 'Porque PISK era más grande que GROL.', pista: 'Todas las figuras eran del mismo tamaño, justamente para descartar eso.' },
        { texto: 'Porque no se parecían, y la generalización nunca da una respuesta más fuerte que la del original.', ok: true },
        { texto: 'Porque PISK también sonó.', pista: 'PISK nunca sonó. Solo GROL.' },
        { texto: 'Sí es generalización: PISK se parecía a GROL.', pista: 'Mira las figuras: eran distintas a propósito. Y aunque se parecieran, la generalización da respuestas más débiles, no más fuertes.' },
      ],
      bien: 'Sin parecido no hay nada que generalizar, y la generalización siempre se debilita. Que PISK moleste más solo se explica por la relación «más que».',
    },
    {
      tipo: 'opcion',
      enunciado: 'LEFO es «igual a» GROL, y te incomodó como GROL. ¿Cómo se llama este caso?',
      opciones: [
        { texto: 'Transferencia de funciones.', ok: true },
        { texto: 'Generalización.', pista: 'LEFO no se parecía a GROL. Lo que los une es la frase «igual a».' },
        { texto: 'Condicionamiento.', pista: 'LEFO nunca estuvo junto al sonido, así que no hubo contacto.' },
        { texto: 'Una función invertida.', pista: 'Invertida sería si incomodara al revés. Con «igual a», la función pasa tal cual.' },
      ],
      bien: 'Con una relación de igualdad, la función pasa sin cambios: se copia. Es el caso particular de la transformación que se llama transferencia.',
    },
    {
      tipo: 'opcion',
      enunciado: 'RANU es «lo opuesto de» GROL. Comparada con MIZE (el control), ¿qué esperarías de RANU?',
      opciones: [
        { texto: 'Que incomode más que MIZE.', pista: 'Eso sería si la función llegara igual o aumentada. Con «opuesto», piensa en qué pasa con la función.' },
        { texto: 'Que incomode lo mismo que MIZE.', pista: 'Sería así si no tuviera relación con GROL, como MIZE. Pero RANU sí la tiene.' },
        { texto: 'Que incomode menos que MIZE, o incluso que calme.', ok: true },
      ],
      bien: 'Bajo oposición, la función se invierte. Que RANU quede por debajo del control muestra que no es que «no le llegó nada»: le llegó al revés.',
    },
    {
      tipo: 'opcion',
      enunciado: 'En el estudio de Dougher y su equipo (2007), tres figuras significaban «pequeño», «mediano» y «grande». ¿Cuál recibió la descarga leve?',
      opciones: [
        { texto: 'La «grande».', pista: 'Si hubiera sido la grande, no se podría mostrar que otra figura activara todavía más. Piensa en cuál deja margen arriba y abajo.' },
        { texto: 'La «mediana».', ok: true },
        { texto: 'La «pequeña».', pista: 'La pequeña fue la que menos activación provocó, y nunca recibió la descarga.' },
        { texto: 'Las tres.', pista: 'Solo una recibió la descarga. Lo interesante es lo que pasó con las otras.' },
      ],
      bien: 'Con la mediana se podía probar en las dos direcciones: la «pequeña» activó menos y la «grande», más que la propia figura que recibió la descarga.',
    },
    {
      tipo: 'opcion',
      enunciado: 'Verdadero o falso: «Para que algo nos dé miedo, tiene que habernos pasado algo malo con eso o con algo parecido».',
      opciones: [
        { texto: 'Verdadero.', pista: 'Eso es lo que dicen el condicionamiento y la generalización. ¿Qué pasó con PISK en el experimento?' },
        { texto: 'Falso.', ok: true },
      ],
      bien: 'Basta una relación con algo que ya provoca miedo, sin contacto y sin parecido. Por eso las personas pueden temer cosas que nunca vivieron.',
    },
    {
      tipo: 'clasificar',
      enunciado: 'A una persona le enseñan: «ZIL es más que KOR», «PAF es igual a ZIL» y «MEP es lo opuesto de KOR». Después, KOR suena varias veces junto a una música que le encanta. Las demás nunca suenan. ¿Qué esperas de cada figura?',
      categorias: ['Más agradable que KOR', 'Menos agradable que KOR, o desagradable'],
      items: [
        { texto: 'ZIL', correcta: 'Más agradable que KOR' },
        { texto: 'MEP', correcta: 'Menos agradable que KOR, o desagradable' },
        { texto: 'PAF', correcta: 'Más agradable que KOR' },
      ],
      pista: 'Sigue cada relación hasta KOR. PAF es igual a ZIL, y ZIL es más que KOR. MEP es lo opuesto.',
      bien: 'ZIL y PAF (igual a ZIL) quedan «más que» KOR, y les llega la función agradable aumentada. MEP, opuesto, la recibe invertida. Las funciones agradables viajan igual que las molestas.',
    },
    {
      tipo: 'clasificar',
      enunciado: 'Tres personas tienen miedo a los perros. Clasifica de dónde viene cada miedo.',
      categorias: ['Condicionamiento', 'Generalización', 'Transformación de funciones'],
      items: [
        { texto: 'A Ana la mordió el perro de su vecino, y ahora le teme a ese perro.', correcta: 'Condicionamiento' },
        { texto: 'A Beto lo mordió un perro chico, y le dan algo de miedo los perros chicos parecidos.', correcta: 'Generalización' },
        { texto: 'A Carla la mordió un perro chico; le dijeron que los rottweiler son mucho peores, y les teme más que a ninguno.', correcta: 'Transformación de funciones' },
      ],
      pista: 'Pregúntate en cada caso: ¿hubo contacto con ese mismo perro? ¿Se parece al que mordió? ¿O lo une una frase, como «peor que»?',
      bien: 'Contacto: condicionamiento. Parecido: generalización, y más débil. Una relación «peor que»: transformación, y puede ser más fuerte que lo vivido.',
    },
  ],
  '05': [
    {
      tipo: 'opcion',
      enunciado: 'En la frase «Un ROSKI es un limón», ¿qué cumple la función de clave relacional (Crel)?',
      opciones: [
        { texto: 'ROSKI', pista: 'ROSKI es uno de los dos estímulos que se relacionan. Busca lo que dice qué tipo de relación hay entre ellos.' },
        { texto: 'Limón', pista: 'Limón es el otro estímulo de la relación. ¿Qué palabra los une y dice cómo?' },
        { texto: '«Es»', ok: true },
        { texto: 'La consigna «imagina que lo muerdes»', pista: 'Esa consigna no cambia la relación entre ROSKI y limón: elige qué función viaja. Eso es otra clave.' },
      ],
      bien: '«Es» dice qué relación derivar: ROSKI y limón quedan en coordinación. La consigna de imaginar, en cambio, es una clave funcional.',
    },
    {
      tipo: 'opcion',
      enunciado: 'Alguien te dice «Mi tía es un huracán» mientras ponen la mesa para el almuerzo familiar. ¿Qué cumple la función de clave funcional (Cfunc)?',
      opciones: [
        { texto: '«Es»', pista: '«Es» dice qué relación hay entre tu tía y un huracán. Esa es la clave relacional.' },
        { texto: 'La palabra «huracán»', pista: '«Huracán» es uno de los estímulos relacionados. Busca lo que elige qué parte del huracán llega a tu tía.' },
        { texto: 'La situación: el almuerzo familiar', ok: true },
        { texto: 'La palabra «tía»', pista: '«Tía» es el otro estímulo de la relación. ¿Qué hace que esperes que llegue a toda velocidad y no que venga disfrazada de remolino?' },
      ],
      bien: 'En el almuerzo viaja lo de torbellino: que llegue rápido y lo revuelva todo. En una fiesta de disfraces, la misma frase hace viajar otra cosa: el disfraz de remolino.',
    },
    {
      tipo: 'opcion',
      enunciado: 'Verdadero o falso: «Si dos estímulos están bien relacionados por coordinación, todas las funciones de uno pasan al otro».',
      opciones: [
        { texto: 'Verdadero.', pista: 'Piensa en ROSKI en la lista del supermercado: era «un limón», y aun así casi nada del limón llegó.' },
        { texto: 'Falso.', ok: true },
      ],
      bien: 'La clave funcional elige qué funciones viajan. Si viajara todo siempre, no podrías decir «mi tía es un huracán» sin imaginarla con viento y lluvia.',
    },
    {
      tipo: 'clasificar',
      enunciado: 'Compara las dos frases de cada par. ¿Qué cambió: la clave relacional o la clave funcional?',
      categorias: ['Crel', 'Cfunc'],
      items: [
        { texto: '«¿A qué sabe una manzana?» / «¿Cómo se ve una manzana?»', correcta: 'Cfunc' },
        { texto: '«Mamá es más estricta que papá» / «Mamá es lo opuesto de papá»', correcta: 'Crel' },
        { texto: '«Eres un genio», dicho por tu jefe tras resolver un problema / por tu hermano tras quemar la comida', correcta: 'Cfunc' },
        { texto: 'Leer «limón» en una receta / imaginar que muerdes un limón', correcta: 'Cfunc' },
      ],
      pista: 'Pregúntate: ¿cambió la palabra que une a los estímulos («es», «más que», «opuesto de»)? Si la relación es la misma y cambia lo que provoca, es la clave funcional.',
      bien: 'Solo en el par de mamá y papá cambia el tipo de relación (comparación u oposición). En los demás la relación es la misma y el contexto elige qué función viaja.',
    },
    {
      tipo: 'clasificar',
      enunciado: 'En «Lucas es mejor que Pedro jugando al tenis», ¿qué hace cada parte de la frase?',
      categorias: ['Crel', 'Cfunc'],
      items: [
        { texto: 'mejor que', correcta: 'Crel' },
        { texto: 'jugando al tenis', correcta: 'Cfunc' },
      ],
      pista: 'Una parte dice qué relación hay entre Lucas y Pedro. La otra dice en qué aspecto se los compara.',
      bien: '«Mejor que» establece la comparación. «Jugando al tenis» elige qué funciones entran en esa comparación: si dijeras «cocinando», la relación sería la misma y la comparación hablaría de otra cosa.',
    },
    {
      tipo: 'opcion',
      enunciado: 'En el experimento hiciste las tareas siempre en este orden: anotar en la lista, describir y, al final, imaginar. ¿Por qué?',
      opciones: [
        { texto: 'Para ir de la tarea más fácil a la más difícil.', pista: 'No es por la dificultad. Piensa en qué te habría pasado en la lista si ya hubieras imaginado el sabor.' },
        { texto: 'Para que lo que provocó imaginar no se arrastrara a las tareas anteriores.', ok: true },
        { texto: 'Porque la lista es la tarea más importante.', pista: 'La lista no es la más importante. Lo que importa es qué vino antes de cada tarea.' },
        { texto: 'Da igual el orden: no cambia nada.', pista: 'Sí cambia. Lo que acaba de pasar también forma parte del contexto.' },
      ],
      bien: 'Lo que vino justo antes también funciona como clave funcional. Si hubieras imaginado primero, el sabor ya «encendido» podría aparecer también en la lista.',
    },
    {
      tipo: 'opcion',
      enunciado: 'Una persona pasa de decir «Soy un fracaso» a decir «Estoy teniendo el pensamiento de que soy un fracaso». Según la RFT, ¿qué cambió?',
      opciones: [
        { texto: 'La red: «yo» ya no está relacionado con «fracaso».', pista: 'Mira la frase nueva: «soy un fracaso» sigue ahí, entera.' },
        { texto: 'La clave funcional: la misma relación queda en un contexto en el que se mira como un pensamiento.', ok: true },
        { texto: 'La clave relacional: «es» se cambió por «tengo».', pista: 'Dentro del pensamiento, la relación entre «yo» y «fracaso» no cambió. Lo nuevo es el marco desde el que se dice.' },
        { texto: 'Nada: es solo otra forma de hablar.', pista: 'La relación no cambió, es cierto. Pero sí cambió algo, y suele notarse en cuánto pesa la frase.' },
      ],
      bien: 'El contenido es el mismo. Cambió el contexto en el que esa relación controla lo que haces: eso es un cambio de clave funcional, y es lo que se llama defusión.',
    },
    {
      tipo: 'opcion',
      enunciado: '¿Por qué discutir «no eres un fracaso, mira todo lo que lograste» puede no bajar el peso de esa frase?',
      opciones: [
        { texto: 'Porque los logros nunca convencen a nadie.', pista: 'A veces sí ayudan. La pregunta es qué pasa con la frase original cuando se discute.' },
        { texto: 'Porque agrega relaciones nuevas sin quitar la original, y mantiene «fracaso» en el centro de la conversación.', ok: true },
        { texto: 'Porque cambia la clave funcional y eso siempre empeora las cosas.', pista: 'Discutir no cambia la clave funcional: discute el contenido.' },
        { texto: 'Porque la persona no quiere mejorar.', pista: 'No es una cuestión de voluntad. Piensa en qué pasa con la red cuando se discute una frase.' },
      ],
      bien: 'Las relaciones se agregan con facilidad y se borran con dificultad (lo viste en el laboratorio 01). Discutir suma «no soy un fracaso porque…», pero la frase original sigue ahí, y además se vuelve más importante.',
    },
    {
      tipo: 'clasificar',
      enunciado: 'Un consultante dice «Fracasar es ser inútil». ¿Qué cambia cada respuesta de la terapeuta?',
      categorias: ['El contenido', 'El contexto'],
      items: [
        { texto: '«Fracasar se parece más a aprender»', correcta: 'El contenido' },
        { texto: '«Fíjate: estás teniendo el pensamiento de que fracasar es ser inútil»', correcta: 'El contexto' },
      ],
      pista: '¿Cuál propone otra relación para «fracasar»? ¿Cuál deja la frase tal como está, pero la muestra desde otro lugar?',
      bien: 'La primera propone otra relación (cambia el contenido). La segunda deja la frase intacta y la pone en un contexto de observación (cambia la clave funcional). Las dos pueden servir: son estrategias distintas.',
    },
  ],
  '06': [
    {
      tipo: 'opcion',
      enunciado: 'En la tarea de las cajas nadie te dio una regla ni te dijo si acertabas, y casi todos usan una regla igual. ¿Qué lo explica mejor, según la RFT?',
      opciones: [
        { texto: 'Que la tarea era obvia.', pista: '«Obvia» es justo lo que hay que explicar: los dibujos se podían ordenar de varias formas.' },
        { texto: 'Que durante años dar sentido fue premiado, y hoy tener sentido refuerza por sí solo.', ok: true },
        { texto: 'Que la pantalla daba pistas en secreto.', pista: 'La pantalla solo decía «Registrado», respondieras lo que respondieras.' },
        { texto: 'Que las personas no soportan elegir al azar porque es más lento.', pista: 'No es por la velocidad. Piensa en qué consecuencia tiene que algo encaje.' },
      ],
      bien: 'Tener sentido se volvió un reforzador generalizado: después de años de correcciones y «muy bien», encajar pesa aunque nadie lo premie en ese momento.',
    },
    {
      tipo: 'opcion',
      enunciado: '¿Verdadero o falso? «Si un conjunto de frases sobre uno mismo es coherente, entonces es verdadero.»',
      opciones: [
        { texto: 'Verdadero.', pista: 'Coherente solo quiere decir que las frases encajan entre sí. Piensa en «soy aburrida · nadie me escucha · sobro en todas partes».' },
        { texto: 'Falso.', ok: true },
      ],
      bien: 'Las frases de Renata encajan muy bien entre sí, y eso no las hace verdaderas ni útiles. Coherente no es lo mismo que verdadero.',
    },
    {
      tipo: 'opcion',
      enunciado: 'Ignacio cree «nadie me quiere». Un compañero lo elogia con sinceridad e Ignacio piensa: «Lo dice porque no me conoce de verdad». ¿Qué hizo Ignacio con el elogio?',
      opciones: [
        { texto: 'Descartarlo', pista: 'El elogio no quedó afuera: Ignacio lo tomó en cuenta, pero le dio otro sentido.' },
        { texto: 'Reinterpretarlo', ok: true },
        { texto: 'Reorganizar lo que cree', pista: 'Si hubiera reorganizado, pensaría algo como «quizás alguien sí me valora». Su creencia quedó igual.' },
      ],
      bien: 'El elogio entra, pero con un sentido que encaja: «si me conocieran, no me elogiarían». Y la red gana una relación más.',
    },
    {
      tipo: 'clasificar',
      enunciado: 'Una persona cree «nadie me quiere de verdad». Clasifica qué hace con cada experiencia.',
      categorias: ['Descartar', 'Reinterpretar', 'Reorganizar'],
      items: [
        { texto: 'Su amiga le organiza una fiesta sorpresa: «Lo hizo porque le di pena».', correcta: 'Reinterpretar' },
        { texto: 'Su hermano la llama para su cumpleaños: «No cuenta, es su obligación».', correcta: 'Descartar' },
        { texto: 'Su pareja le dice que la quiere: «Puede ser que algunas personas sí me quieran».', correcta: 'Reorganizar' },
        { texto: 'Un compañero la invita a almorzar: «Seguro necesita algo de mí».', correcta: 'Reinterpretar' },
      ],
      pista: 'Pregúntate en cada caso: ¿la experiencia queda afuera («no cuenta»), entra con otro sentido («lo hizo por…») o cambia lo que cree?',
      bien: '«No cuenta» deja la experiencia afuera. «Lo hizo por pena» y «necesita algo» la dejan entrar con un sentido que encaja. Solo «algunas personas sí me quieren» cambia la creencia.',
    },
    {
      tipo: 'opcion',
      enunciado: '¿Qué mostró la elección entre las dos puertas que la tarea de las cajas no podía mostrar?',
      opciones: [
        { texto: 'Que damos sentido aunque nadie nos corrija.', pista: 'Eso ya lo mostraban las cajas. Las puertas agregan una elección: ¿qué se ve cuando puedes elegir?' },
        { texto: 'Que dar sentido tiene valor propio, y compite con otras consecuencias.', ok: true },
        { texto: 'Que las personas siempre prefieren ganar más puntos.', pista: 'Con el mismo pago, la mayoría eligió la puerta con sentido. Los puntos pesaron solo cuando subieron.' },
        { texto: 'Que la coherencia siempre gana.', pista: 'Cuando la otra puerta pagó más, muchas personas cambiaron. La coherencia pesa, pero no siempre gana.' },
      ],
      bien: 'Si con el mismo pago se elige el sentido, el sentido tiene valor por sí mismo. Y si la elección cambia cuando la otra opción paga más, es una consecuencia que compite con otras.',
    },
    {
      tipo: 'opcion',
      enunciado: 'Ignacio cree «soy inútil» y «siempre fallo». Un día no sale ni bien ni mal. ¿Cuál lectura es la más probable para él?',
      opciones: [
        { texto: '«Esto demuestra que estoy mejorando.»', pista: 'Es posible, pero no encaja con «siempre fallo». Piensa en hacia dónde se ordena lo ambiguo.' },
        { texto: '«Esto es solo la calma antes del fracaso.»', ok: true },
        { texto: '«Hoy fue un día como cualquiera.»', pista: 'Sería una lectura neutra. Pero lo ambiguo suele leerse con las frases que ya tenemos.' },
      ],
      bien: 'Es lo mismo que hiciste con los dibujos: ante algo poco claro, damos un sentido que encaje con nuestra historia. Para Ignacio, eso es «siempre fallo».',
    },
    {
      tipo: 'completar',
      enunciado: 'Ordena el ciclo de una red que se confirma sola.',
      frase: 'Primero: {0} Después: {1} Entonces: {2} Al final: {3}',
      huecos: [
        { opciones: ['«No se puede confiar en la gente»', 'No cuenta nada de sí a nadie', 'Los demás se alejan', '«¿Ves? No se podía confiar»'], correcta: '«No se puede confiar en la gente»' },
        { opciones: ['«No se puede confiar en la gente»', 'No cuenta nada de sí a nadie', 'Los demás se alejan', '«¿Ves? No se podía confiar»'], correcta: 'No cuenta nada de sí a nadie' },
        { opciones: ['«No se puede confiar en la gente»', 'No cuenta nada de sí a nadie', 'Los demás se alejan', '«¿Ves? No se podía confiar»'], correcta: 'Los demás se alejan' },
        { opciones: ['«No se puede confiar en la gente»', 'No cuenta nada de sí a nadie', 'Los demás se alejan', '«¿Ves? No se podía confiar»'], correcta: '«¿Ves? No se podía confiar»' },
      ],
      pista: 'Empieza por la creencia. Después viene lo que la persona hace, lo que eso produce en los demás y, al final, cómo lo lee.',
      bien: 'La creencia guía lo que hace, lo que hace produce una experiencia, y esa experiencia confirma la creencia. Todo encaja, y por eso cuesta verlo desde adentro.',
    },
    {
      tipo: 'opcion',
      enunciado: '¿Qué concluyen Bordieri y su equipo (2016) sobre si la coherencia es un reforzador?',
      opciones: [
        { texto: 'Que está demostrado sin duda.', pista: 'Los autores son más cautos. Mira cómo describen sus propios resultados.' },
        { texto: 'Que sus resultados lo sugieren, pero todavía no lo prueban del todo.', ok: true },
        { texto: 'Que la idea quedó refutada.', pista: 'No: la mayoría dio sentido sin consecuencias y prefirió el contexto con sentido. Eso apoya la idea.' },
        { texto: 'Que solo pasa en niños.', pista: 'Estudiaron universitarios. Y los adultos son más consistentes que los niños, no menos.' },
      ],
      bien: 'La evidencia es sugerente, no definitiva. Por eso conviene decir que la coherencia como reforzador es una propuesta de la RFT con apoyo, no un hecho cerrado.',
    },
    {
      tipo: 'opcion',
      enunciado: 'Alguien dice: «Las frases de Renata se defienden solas de todo lo bueno». ¿Por qué esa forma de hablar puede confundir?',
      opciones: [
        { texto: 'Porque las frases no hacen nada: quien descarta o reinterpreta es Renata, porque que las cosas encajen ha sido reforzado.', ok: true },
        { texto: 'Porque en realidad Renata no tiene esas frases.', pista: 'Sí las tiene. El problema está en a quién se le atribuye lo que pasa.' },
        { texto: 'Porque las frases sí se defienden, pero solo a veces.', pista: 'Una frase no puede defenderse: no es un agente. Busca quién hace algo.' },
      ],
      bien: 'Poner la causa en la persona y en su historia importa: lo que se aprendió por sus consecuencias puede cambiar si cambian las consecuencias.',
    },
  ],
  '07': [
    {
      tipo: 'opcion',
      enunciado: 'Ana aprieta el botón azul cada vez que su jefa la ve, aunque el amarillo pague más. ¿Qué tendría que pasar para saber que lo suyo es pliance?',
      opciones: [
        { texto: 'Que Ana diga que obedece a su jefa.', pista: 'Lo que alguien dice de sí mismo no basta. Hay que cambiar algo y mirar qué hace.' },
        { texto: 'Que su jefa se vaya de vacaciones y Ana pase al amarillo, sin que cambien los puntos.', ok: true },
        { texto: 'Que el azul deje de pagar y Ana pase al amarillo.', pista: 'Eso cambia el mundo, no a quien mira. Es la prueba del tracking.' },
        { texto: 'Que la regla se la haya dado una persona.', pista: 'Muchas reglas que da una persona se siguen porque funcionan. Quién la dijo no decide el tipo.' },
      ],
      bien: 'El pliance se pone a prueba quitando a quien mira y dejando todo lo demás igual. Si la conducta cae, la sostenía la mirada de la jefa.',
    },
    {
      tipo: 'opcion',
      enunciado: 'Bruno sigue la regla «si salgo con paraguas, no me mojo». Llegan semanas sin lluvia y deja de llevarlo. ¿Qué tipo de seguimiento de reglas era, probablemente?',
      opciones: [
        { texto: 'Pliance', pista: 'Nadie dejó de mirar a Bruno. Lo que cambió fue el tiempo.' },
        { texto: 'Tracking', ok: true },
        { texto: 'Augmenting formativo', pista: 'Ninguna frase le dio un valor nuevo al paraguas. Fíjate en qué cambió en el mundo.' },
        { texto: 'No es seguir una regla', pista: 'Sí lo es: Bruno llevaba el paraguas por lo que dice la regla. La pregunta es qué lo sostenía.' },
      ],
      bien: 'Cuando el mundo cambió, su conducta cambió con él. Esa es la marca del tracking: lo sostiene que la regla coincide con lo que pasa.',
    },
    {
      tipo: 'clasificar',
      enunciado: 'En la ronda 3 escuchaste dos frases. ¿Qué tipo de augmenting es cada una?',
      categorias: ['Augmenting formativo', 'Augmenting motivador'],
      items: [
        { texto: '«Cada 10 puntos que ganes son segundos de pausa»', correcta: 'Augmenting formativo' },
        { texto: '«Piensa en tu pausa»', correcta: 'Augmenting motivador' },
      ],
      pista: 'Pregúntate: antes de la frase, ¿esa consecuencia ya te importaba? Si no valía nada y la frase le dio valor, es formativo. Si ya importaba y la frase solo la avivó, es motivador.',
      bien: 'Los puntos no valían nada: la primera frase les creó un valor (formativo). La pausa ya te importaba: la segunda solo la hizo más presente (motivador).',
    },
    {
      tipo: 'opcion',
      enunciado: '«Pliance, tracking y augmenting son tres tipos de frases: se distinguen leyendo la regla.» ¿Es cierto?',
      opciones: [
        { texto: 'Verdadero', pista: 'En el experimento la regla fue casi la misma en las tres rondas. ¿Qué fue lo que cambió?' },
        { texto: 'Falso', ok: true },
      ],
      bien: 'Son tres funciones, no tres tipos de frase. «Aprieta el azul» puede ser cualquiera de las tres; lo decide qué consecuencia sostiene a quien la sigue.',
    },
    {
      tipo: 'opcion',
      enunciado: 'En la ronda 1 solo veías los puntos del botón que apretabas, nunca los del otro. ¿Por qué el experimento estaba hecho así?',
      opciones: [
        { texto: 'Para que fuera más difícil ganar.', pista: 'No es por la dificultad. Piensa en qué pasa en la vida cuando sigues una regla.' },
        { texto: 'Porque al seguir una regla casi nunca vemos qué habría pasado con la otra opción.', ok: true },
        { texto: 'Para que eligieras al azar.', pista: 'Con la regla nadie elige al azar. Justamente la regla te ahorraba probar.' },
        { texto: 'Por un error del diseño.', pista: 'Es a propósito. Así se ve cómo una regla puede tapar un cambio.' },
      ],
      bien: 'Seguir una regla ahorra probar. Por eso es útil, y por eso puede tapar que el mundo cambió: eso es la insensibilidad a las contingencias.',
    },
    {
      tipo: 'opcion',
      enunciado: 'Un adolescente hace siempre lo contrario de lo que le dicen sus padres. Lo que lo mantiene es ver cómo reaccionan. ¿Qué es?',
      opciones: [
        { texto: 'Tracking: ya sabe lo que le conviene.', pista: 'Lo que lo mantiene no es lo que pasa en el mundo, sino la reacción de sus padres.' },
        { texto: 'Contrapliance: una forma de pliance.', ok: true },
        { texto: 'Augmenting formativo.', pista: 'No hay una frase que dé un valor nuevo a una consecuencia. Fíjate en quién da las consecuencias.' },
        { texto: 'No sigue ninguna regla.', pista: 'Sí: hace lo contrario de una regla, y por eso sigue bajo su control.' },
      ],
      bien: 'Va al revés de la regla, pero lo sostienen las mismas consecuencias sociales. La prueba: ¿qué hace cuando sus padres no se enteran?',
    },
    {
      tipo: 'opcion',
      enunciado: 'Una persona dice: «Si me quedo en casa, estoy tranquila». Y esa noche está tranquila. ¿Dónde está el problema?',
      opciones: [
        { texto: 'En que la regla es falsa.', pista: 'La regla es cierta: esa noche está tranquila. El problema está en otro plazo.' },
        { texto: 'En que es cierta a corto plazo y falla a largo plazo: cada vez le cuesta más salir.', ok: true },
        { texto: 'En que es pliance.', pista: 'Nadie la mira ni la aprueba por quedarse. Lo que la sostiene es el alivio de esa noche.' },
        { texto: 'No hay ningún problema.', pista: 'Mira qué pasa en un año: menos salidas, más miedo a salir.' },
      ],
      bien: 'Es tracking que funciona en el plazo que la persona mira y falla en el que no mira. Es una de las trampas más comunes en la ansiedad.',
    },
    {
      tipo: 'opcion',
      enunciado: '¿Por qué se dice que el augmenting «no funciona solo»?',
      opciones: [
        { texto: 'Porque necesita que alguien lo repita muchas veces.', pista: 'Una sola frase basta para cambiar el valor. La pregunta es qué hace falta para llegar a esa consecuencia.' },
        { texto: 'Porque cambia cuánto vale una consecuencia, pero la conducta llega a ella por pliance o por tracking.', ok: true },
        { texto: 'Porque solo funciona con niños.', pista: 'Funciona a cualquier edad: lo viviste en la ronda 3.' },
        { texto: 'Porque necesita un premio físico.', pista: 'Los segundos de pausa no eran un premio que tuvieras en la mano: los creó una frase.' },
      ],
      bien: 'En la ronda 3, la frase hizo que los puntos importaran, y el botón que pagaba te los dio: el augmenting potenció el tracking.',
    },
    {
      tipo: 'clasificar',
      enunciado: 'Tres personas siguen la misma regla: «lleva paraguas». ¿Qué tipo de seguimiento es cada una?',
      categorias: ['Pliance', 'Tracking', 'Augmenting'],
      items: [
        { texto: 'Marta: lo lleva desde que su madre le dijo que, si no, la iba a regañar.', correcta: 'Pliance' },
        { texto: 'Bruno: lo lleva desde que llegó empapado a una entrevista.', correcta: 'Tracking' },
        { texto: 'Iris: era de su abuela, y dice «llevarlo es llevarla conmigo».', correcta: 'Augmenting' },
      ],
      pista: 'Busca qué sostiene a cada una: lo que haga o diga otra persona, lo que pasa con la lluvia o el valor que le dan las palabras.',
      bien: 'La regla es la misma; cambia la consecuencia. Si la madre de Marta se muda, ella puede dejarlo. Si llega el verano, Bruno lo deja. Iris probablemente lo lleva igual.',
    },
  ],
  '09': [
    {
      tipo: 'opcion',
      enunciado: '¿Por qué «yo» no se aprende igual que «mesa»?',
      opciones: [
        { texto: 'Porque «yo» es una palabra más abstracta.', pista: 'Eso no explica cómo se aprende. Piensa a quién apunta «yo» cuando lo dice tu mamá y cuando lo dices tú.' },
        { texto: 'Porque a quién se refiere cambia según quién la dice: no hay un objeto fijo que señalar.', ok: true },
        { texto: 'Porque los niños aprenden primero los sustantivos.', pista: 'El orden no es lo importante. Lo importante es que «mesa» apunta siempre a lo mismo y «yo» no.' },
        { texto: 'Porque «yo» es un pronombre.', pista: 'Es cierto, pero no explica nada. ¿Qué tiene de especial a quién apunta?' },
      ],
      bien: '«Mesa» apunta siempre a un tipo de objeto. «Yo» apunta a quien habla, y cambia cada vez. Por eso se aprende con muchas preguntas en las que la respuesta depende de la posición.',
    },
    {
      tipo: 'opcion',
      enunciado: 'Yo tengo un cuadrado rojo y tú tienes un círculo azul. Si yo fuera tú y tú fueras yo, ¿qué tendrías tú?',
      opciones: [
        { texto: 'El círculo azul', pista: 'Eso es lo que tienes desde tu lugar. La pregunta te pide ponerte en el mío.' },
        { texto: 'El cuadrado rojo', ok: true },
        { texto: 'Los dos', pista: 'Cada uno tiene una sola cosa. Si tú fueras yo, ¿qué tendrías?' },
      ],
      bien: 'Si tú fueras yo, estarías en mi lugar, y yo tengo el cuadrado rojo. Es una pregunta invertida: se da vuelta un marco, yo-tú.',
    },
    {
      tipo: 'opcion',
      enunciado: 'Yo estoy sentado aquí, en la silla azul. Tú estás sentado allí, en la silla negra. Si yo fuera tú y tú fueras yo, y si aquí fuera allí y allí fuera aquí, ¿dónde estarías tú sentado?',
      opciones: [
        { texto: 'En la silla azul', pista: 'Eso sería con una sola inversión. Aquí hay dos, y la segunda deshace la primera.' },
        { texto: 'En la silla negra', ok: true },
        { texto: 'No se puede saber', pista: 'Sí se puede. Sigue las dos inversiones paso a paso: yo-tú te lleva a mi silla y aquí-allí te devuelve.' },
      ],
      bien: 'Las dos inversiones se anulan y quedas donde estabas, en la silla negra. Por eso estas preguntas cuestan: hay que seguir la pista de dos cambios de perspectiva.',
    },
    {
      tipo: 'clasificar',
      enunciado: 'Escena: hoy estoy en la cocina; ayer estaba en el jardín. Tú estás conmigo. Clasifica cada pregunta según su nivel.',
      categorias: ['Simple', 'Invertida', 'Doble invertida'],
      items: [
        { texto: '«¿Dónde estoy yo ahora?»', correcta: 'Simple' },
        { texto: '«Si ahora fuera ayer, ¿dónde estaría yo?»', correcta: 'Invertida' },
        { texto: '«Si yo fuera tú y ahora fuera ayer, ¿dónde estarías tú?»', correcta: 'Doble invertida' },
        { texto: '«¿Dónde estabas tú ayer?»', correcta: 'Simple' },
      ],
      pista: 'Cuenta cuántos «si… fuera…» tiene cada pregunta: ninguno, uno o dos.',
      bien: 'Sin inversión, simple. Con una inversión, invertida. Con dos a la vez, doble invertida.',
    },
    {
      tipo: 'opcion',
      enunciado: '¿Por qué las preguntas doblemente invertidas cuestan más que las simples?',
      opciones: [
        { texto: 'Porque los objetos son más difíciles de recordar.', pista: 'Los objetos son los mismos en los tres niveles. Lo que cambia es otra cosa.' },
        { texto: 'Porque hay que cambiar de perspectiva dos veces, en dos marcos a la vez, y seguir la pista de las dos.', ok: true },
        { texto: 'Porque tienen trampa: la respuesta no sigue ninguna regla.', pista: 'Sí siguen una regla: cada inversión cambia una posición. Con dos, se anulan.' },
      ],
      bien: 'El contenido es el mismo; lo que aumenta es la cantidad de cambios de posición. Por eso estas preguntas sirven para estudiar cómo se desarrolla la toma de perspectiva.',
    },
    {
      tipo: 'clasificar',
      enunciado: 'Clasifica cada frase.',
      categorias: ['Yo como contenido', 'Yo como proceso'],
      items: [
        { texto: '«Soy una persona muy sensible»', correcta: 'Yo como contenido' },
        { texto: '«Ahora noto que se me acelera el corazón»', correcta: 'Yo como proceso' },
        { texto: '«Soy alguien que observa sus pensamientos sin engancharse»', correcta: 'Yo como contenido' },
        { texto: '«En este momento me aparece el recuerdo de mi abuela»', correcta: 'Yo como proceso' },
      ],
      pista: '¿Describe cómo eres (un rasgo, un rol) o lo que notas mientras pasa? Ojo: hablar de «observar» no vuelve proceso a una frase.',
      bien: 'Los rasgos son contenido, aunque el rasgo sea «sé observar mis pensamientos». Lo que notas mientras ocurre es proceso.',
    },
    {
      tipo: 'opcion',
      enunciado: '¿Cuál de estas frases es yo como contexto?',
      opciones: [
        { texto: '«Soy el observador de mis pensamientos»', pista: 'Es una descripción de ti, otro rasgo. Eso es yo como contenido.' },
        { texto: '«Ahora noto que estoy tranquila»', pista: 'Es algo que notas mientras pasa: yo como proceso.' },
        { texto: '«Soy una persona consciente»', pista: 'Otra descripción de cómo eres: yo como contenido.' },
        { texto: 'Ninguna: el yo como contexto no tiene una frase propia.', ok: true },
      ],
      bien: 'Como en la tercera columna: cualquier frase que escribas ya es algo que dices ser o algo que notas. El yo como contexto es el lugar desde donde se dicen.',
    },
    {
      tipo: 'opcion',
      enunciado: 'Una consultante dice: «Soy una madre horrible. Ayer le grité a mi hijo y no paro de pensarlo». ¿Qué parte es yo como contenido?',
      opciones: [
        { texto: '«Soy una madre horrible»', ok: true },
        { texto: '«Ayer le grité a mi hijo»', pista: 'Es algo que pasó, un recuerdo de lo que hizo. No dice cómo es ella.' },
        { texto: '«No paro de pensarlo»', pista: 'Describe lo que le pasa con el pensamiento. Busca la parte que dice qué es ella.' },
      ],
      bien: '«Soy una madre horrible» pone al yo en coordinación con «madre horrible»: es un rasgo, no algo que pasó ni algo que nota.',
    },
    {
      tipo: 'opcion',
      enunciado: '¿Qué cambia entre «soy inútil» y «estoy teniendo el pensamiento de que soy inútil»?',
      opciones: [
        { texto: 'Que el pensamiento desaparece.', pista: 'El pensamiento sigue en la frase. Lo que cambia es dónde queda respecto del yo.' },
        { texto: 'Que la segunda frase demuestra que no es verdad.', pista: 'Ninguna de las dos discute si es verdad. Mira qué relación hay entre «yo» e «inútil» en cada una.' },
        { texto: 'Que el yo deja de estar en coordinación con «inútil» y pasa a contenerlo, en jerarquía, desde yo-aquí-ahora.', ok: true },
      ],
      bien: 'En «soy inútil», lo de «inútil» pasa a todo el yo. En la segunda, «estoy» sitúa el yo-aquí-ahora y «teniendo» vuelve el pensamiento una parte. Es la defusión vista desde los marcos.',
    },
    {
      tipo: 'opcion',
      enunciado: 'Verdadero o falso: el objetivo de la terapia es eliminar el yo como contenido y quedarse solo con el yo como contexto.',
      opciones: [
        { texto: 'Verdadero', pista: 'Sin yo como contenido no podrías contar tu historia ni decir quién eres. El problema es otro.' },
        { texto: 'Falso', ok: true },
      ],
      bien: 'El yo como contenido es necesario. El problema aparece cuando es la única perspectiva y se vuelve rígido. Lo que se busca es poder moverse entre los tres.',
    },
  ],
};
