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
};
