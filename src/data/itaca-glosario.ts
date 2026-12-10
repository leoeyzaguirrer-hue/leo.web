// Glosario por laboratorio (paradas «Entender»). Una sola fuente: las palabras marcadas en el texto (componente Termino)
// muestran esta definición al pasar el mouse o tocar, y el glosario del final se arma con la misma lista, en este orden.

export interface EntradaGlosario { termino: string; def: string }

export const glosarios: Record<string, Record<string, EntradaGlosario>> = {
  '01': {
    estimulo: { termino: 'Estímulo', def: 'Cualquier cosa que una persona puede ver, oír o sentir y a la que puede responder: una figura, una sílaba, una palabra, un sonido.' },
    'relacion-entrenada': { termino: 'Relación entrenada', def: 'Una relación que se enseña directamente: se practica y se dice si la respuesta es correcta.' },
    'relacion-derivada': { termino: 'Relación derivada', def: 'Una relación a la que la persona responde bien sin que nadie se la haya enseñado. Aparece a partir de las que sí se enseñaron.' },
    igualacion: { termino: 'Igualación a la muestra', def: 'Tarea tipo juego de parejas: arriba aparece un estímulo (la muestra) y abajo varias opciones (las comparaciones). Hay que elegir la opción que «va con» la muestra.' },
    muestra: { termino: 'Muestra', def: 'El estímulo que aparece arriba en la igualación a la muestra. Es la pista: según cuál sea, cambia cuál opción es la correcta.' },
    comparaciones: { termino: 'Comparaciones', def: 'Las opciones que aparecen abajo en la igualación a la muestra. Entre ellas se elige la que va con la muestra.' },
    discriminacion: { termino: 'Discriminación condicional', def: 'Elegir bien con una condición: la respuesta correcta depende de qué otro estímulo esté presente. «Si arriba está esta figura, elijo TAV; si está otra, elijo otra sílaba».' },
    estructura: { termino: 'Estructura de entrenamiento', def: 'El orden y la forma en que se enseñan las parejas: lineal, uno a muchos o muchos a uno.' },
    lineal: { termino: 'Lineal', def: 'Estructura en cadena: se enseña A→B y después B→C.' },
    'uno-a-muchos': { termino: 'Uno a muchos', def: 'Estructura en la que una misma muestra se une con varias comparaciones: A→B y A→C.' },
    'muchos-a-uno': { termino: 'Muchos a uno', def: 'Estructura en la que varias muestras se unen con la misma comparación: B→A y C→A.' },
    nodo: { termino: 'Nodo', def: 'El estímulo que hace de puente entre otros dos en las parejas que se enseñaron. En A→B y B→C, el nodo es B.' },
    prueba: { termino: 'Prueba sin consecuencias', def: 'Ensayos con combinaciones que nunca se enseñaron, en los que no se dice si la respuesta es correcta. Así se sabe que la relación la derivó la persona.' },
    reflexividad: { termino: 'Reflexividad', def: 'Cada estímulo se reconoce consigo mismo: con A arriba, se elige A.' },
    simetria: { termino: 'Simetría', def: 'Una relación aprendida, pero al revés: se aprendió A→B y ahora, con B arriba, se elige A.' },
    transitividad: { termino: 'Transitividad', def: 'Juntar dos relaciones aprendidas saltándose el estímulo del medio: de A→B y B→C sale A→C.' },
    equivalencia: { termino: 'Equivalencia', def: 'La prueba más exigente: juntar dos relaciones y darlas vuelta a la vez. De A→B y B→C sale C→A.' },
    clase: { termino: 'Clase de equivalencia', def: 'Un grupo de estímulos que cumplen todas esas propiedades entre sí. Dentro del grupo, cualquiera puede ocupar el lugar de los demás.' },
    coordinacion: { termino: 'Marco de coordinación', def: 'Nombre que se le da a la relación «es igual a» o «va con». Lo vas a estudiar en el laboratorio 02.' },
  },
  '03': {
    clave: { termino: 'Clave relacional', def: 'La palabra o señal que indica qué relación hay entre dos cosas: «es igual a», «vale más que», «es lo opuesto de». La viste en el laboratorio 02.' },
    'no-arbitrario': { termino: 'Responder relacional no arbitrario', def: 'Relacionar cosas por cómo son físicamente: por su tamaño, su color o su forma. Elegir la figura grande como «la que vale más» porque se ve más grande.' },
    rraa: { termino: 'Responder relacional arbitrariamente aplicable (RRAA)', def: 'Relacionar cosas según una clave, aunque su forma diga otra cosa. Que la figura pequeña valga más porque una frase lo dijo.' },
    simetria: { termino: 'Simetría', def: 'Nombre que usó Sidman para la relación que vuelve igual: si A es igual a B, B es igual a A. Lo viste en el laboratorio 01.' },
    transitividad: { termino: 'Transitividad', def: 'Nombre que usó Sidman para juntar dos relaciones de igualdad: si A es igual a B y B es igual a C, A es igual a C. Lo viste en el laboratorio 01.' },
    'implicacion-mutua': { termino: 'Implicación mutua', def: 'Si A se relaciona con B, B se relaciona con A de una forma que sale de la primera, aunque no sea la misma: si A vale más que B, B vale menos que A. En algunos textos: vinculación mutua.' },
    'implicacion-combinatoria': { termino: 'Implicación combinatoria', def: 'Dos relaciones se juntan y dan una nueva, que puede ser de otro tipo: lo opuesto de lo opuesto es igual. En algunos textos: vinculación combinatoria.' },
    transformacion: { termino: 'Transformación de funciones', def: 'Lo que una cosa provoca (dar puntos, dar miedo) cambia en otra según cómo están relacionadas. Es la tercera propiedad de un marco; la estudias en el laboratorio 04.' },
    marco: { termino: 'Marco relacional', def: 'Una forma aprendida de relacionar cosas bajo una clave, en la que aparecen la implicación mutua, la implicación combinatoria y la transformación de funciones. Es algo que hacemos, no una cosa que tenemos.' },
    familia: { termino: 'Familia de marcos', def: 'Un grupo de claves que relacionan de la misma manera. Por ejemplo, «más que», «mejor que» y «más rápido que» son de la familia de la comparación.' },
    coordinacion: { termino: 'Marco de coordinación', def: 'Relacionar como «igual a» o «es»: lo que vuelve es lo mismo y lo que se junta es lo mismo. Es el marco de los laboratorios 01 y 02.' },
    comparacion: { termino: 'Marco de comparación', def: 'Relacionar como «más que» o «menos que» en alguna dimensión (valor, tamaño, rapidez). Al volver, la relación se da vuelta: más se vuelve menos.' },
    oposicion: { termino: 'Marco de oposición', def: 'Relacionar como «lo opuesto de» o «lo contrario de». Dos opuestos seguidos dan una relación de igualdad.' },
    distincion: { termino: 'Marco de distinción', def: 'Relacionar como «distinto de» o «no es». Al juntar dos distinciones no se puede saber cómo se relacionan los extremos.' },
    jerarquia: { termino: 'Marco de jerarquía', def: '«Es parte de», «es un tipo de». Lo estudias en el laboratorio 08.' },
    temporales: { termino: 'Marcos temporales y condicionales', def: '«Antes / después», «si… entonces». Los estudias en el laboratorio 07.' },
    deicticos: { termino: 'Marcos deícticos', def: '«Yo / tú», «aquí / allí», «ahora / entonces». Los estudias en el laboratorio 09.' },
  },
};
