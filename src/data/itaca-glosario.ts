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
  '04': {
    funcion: { termino: 'Función de estímulo', def: 'Lo que un estímulo provoca o pone en marcha en tu conducta, por la historia que tienes con él. Un mismo estímulo puede tener funciones distintas para personas distintas.' },
    estimulo: { termino: 'Estímulo', def: 'Cualquier cosa que una persona puede ver, oír o sentir y a la que puede responder: una figura, una palabra, un sonido, un olor.' },
    'experiencia-directa': { termino: 'Experiencia directa', def: 'Contacto real con un estímulo y con lo que pasa junto a él. En el experimento, la única fue GROL con el sonido.' },
    condicionamiento: { termino: 'Condicionamiento', def: 'Aprender por contacto: un estímulo que aparece junto a otro que ya provocaba una reacción termina provocando esa reacción. Lo compartimos con muchas especies.' },
    generalizacion: { termino: 'Generalización', def: 'Responder a un estímulo nuevo como a otro porque se le parece físicamente. Cuanto menos se parece, más débil es la respuesta; nunca es más fuerte que la del original.' },
    transformacion: { termino: 'Transformación de funciones', def: 'La función de un estímulo cambia la de otro según la relación que los une, sin contacto directo y sin parecido. Puede llegar igual, más fuerte, más débil o al revés.' },
    transferencia: { termino: 'Transferencia de funciones', def: 'El caso particular en que la función pasa sin cambios, porque la relación es de igualdad (como en una clase de equivalencia).' },
    marco: { termino: 'Marco relacional', def: 'Una forma aprendida de relacionar estímulos (igual a, más que, opuesto de…). Tiene tres propiedades: implicación mutua, implicación combinatoria y transformación de funciones. Lo viste en el laboratorio 03.' },
    control: { termino: 'Estímulo de control', def: 'Un estímulo que pasa por lo mismo que los demás, pero sin la variable que se estudia. En el experimento, MIZE: apareció igual que GROL, sin sonido y sin relación.' },
    extincion: { termino: 'Extinción', def: 'Presentar un estímulo sin lo que antes lo acompañaba, hasta que deja de provocar la reacción aprendida.' },
    respondiente: { termino: 'Función respondiente', def: 'Una reacción que el estímulo provoca en el cuerpo, como miedo, asco, activación o excitación.' },
    discriminativa: { termino: 'Función discriminativa', def: 'Que un estímulo funcione como señal de qué conviene hacer, porque indica qué consecuencia tendrá una conducta.' },
    reforzante: { termino: 'Función reforzante', def: 'Que un estímulo funcione como premio o como castigo para la conducta que lo produce.' },
    evitacion: { termino: 'Evitación', def: 'Hacer algo para no entrar en contacto con un estímulo que incomoda. Por la transformación de funciones, se puede evitar algo que nunca hizo daño.' },
  },
};
