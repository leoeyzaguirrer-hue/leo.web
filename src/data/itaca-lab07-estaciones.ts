// Lab 07 · Las tres estaciones: tracking, pliance y augmenting, cada uno por separado (pedido de Leo, 15 dic 2026).
// Después del único experimento (el botón de la regla con el cambio en secreto), cada forma de seguir reglas se explica
// con la misma estructura: qué es, una escena de la vida real (con dibujo), una escena de consultorio, una pregunta para
// pensar, la prueba que la delata y cuándo ayuda o atrapa.
// Una sola fuente para las dos versiones:
//   · alumno: src/components/itaca/lab07/Entender.astro (parada «Entender»).
//   · docente: src/pages/itaca/docente/lab-07.astro la pasa como JSON al motor public/js/itaca-lab07-experimento.js.
// Dibujos: src/components/itaca/lab07/Dibujo7.astro (mismo nombre que el campo «dibujo»).
// Fuentes: diapositivas de Leo 122-123 y 140-159; Törneke (2010); Törneke, Luciano y Valdivia-Salas (2008);
// Villatte, Villatte y Hayes (2016). Escenas de consultorio inventadas con fines de aprendizaje.

export type Dibujo7 = 'gps' | 'abrigo' | 'restaurante' | 'super' | 'hielo' | 'paraguas' | 'consulta';

export interface Escena7 {
  titulo: string;
  /** Rótulo corto sobre el dibujo (por ejemplo, «Augmenting formativo»). */
  rotulo?: string;
  texto: string;
  dibujo: Dibujo7;
  /** Descripción del dibujo para lectores de pantalla. */
  alt: string;
}

export interface Linea7 {
  quien: 't' | 'c';
  texto: string;
}

export interface Estacion7 {
  id: 'tracking' | 'pliance' | 'augmenting';
  nombre: string;
  lema: string;
  definicion: string;
  /** Diapositivas de Leo que corresponden (para la nota docente). */
  diapositivas: string;
  escenas: Escena7[];
  consulta: { titulo: string; consultante: string; lineas: Linea7[]; nota: string };
  piensa: { pregunta: string; opciones: string[]; respuesta: string };
  prueba: { pregunta: string; texto: string };
  ayuda: string;
  atrapa: string;
  extra?: string;
  notas: string;
}

export const estaciones7: Estacion7[] = [
  {
    id: 'tracking',
    nombre: 'Tracking',
    lema: 'La sigo porque funciona',
    definicion:
      'Seguir una regla porque lo que dice **coincide con lo que pasa** en el mundo. Lo que la sostiene son las consecuencias que la misma regla anuncia, no quien la dijo.',
    diapositivas: '151 y 152',
    escenas: [
      {
        titulo: 'El GPS',
        texto:
          'La app de mapas dice «en 200 metros, gira a la derecha». Giras y llegas. La sigues porque, hasta ahora, **siempre te llevó**. Un día hay obras en esa calle y la app no lo sabe. Si solo escuchas la voz y no miras la calle, entras igual. Es lo que pasó con el botón, pero en la calle.',
        dibujo: 'gps',
        alt: 'Un celular dice «gira a la derecha». Un auto sigue la indicación y llega a la bandera. Después aparece una valla de obras en esa calle; el auto vuelve a seguir la indicación y queda frenado frente a la valla.',
      },
    ],
    consulta: {
      titulo: 'Paula: «si espero, hablamos mejor»',
      consultante: 'Paula',
      lineas: [
        { quien: 'c', texto: 'Cuando le contesto a mi jefe en el momento, terminamos discutiendo.' },
        { quien: 't', texto: '¿Y las veces que esperas hasta la tarde para hablarle?' },
        { quien: 'c', texto: 'Hablamos más tranquilos. La verdad, me sale mejor.' },
        { quien: 't', texto: 'Entonces tu regla podría ser «si espero, hablamos mejor». ¿La pruebas esta semana y vemos qué pasa?' },
      ],
      nota:
        'La terapeuta no le da una orden: la ayuda a describir qué pasa cuando hace una cosa u otra (el A-B-C de la diapositiva 152). Esa regla se va a sostener si funciona en el mundo, no porque la dijo la terapeuta. Eso es fomentar el tracking.',
    },
    piensa: {
      pregunta: 'La app no sabe que la calle está cortada. ¿Qué hace quien sigue al GPS?',
      opciones: ['Entra en la calle cortada', 'Ve la valla y busca otro camino', 'No se puede saber'],
      respuesta:
        'Depende de si mira la calle o solo escucha la regla. Si ve la valla y cambia, su conducta sigue lo que pasa: eso es tracking. Si entra igual, la regla tapó el cambio: es la **insensibilidad** que viste en el experimento.',
    },
    prueba: { pregunta: '¿Qué pasa si el mundo cambia?', texto: 'Si la conducta se ajusta al cambio, la sostenía el **tracking**.' },
    ayuda: 'Te ahorra probarlo todo: no necesitas quemarte para saber que el fuego quema.',
    atrapa:
      'Una regla que **fue cierta** puede seguir mandando cuando el mundo ya cambió. O ser cierta hoy y falsa a largo plazo: «si no voy a la fiesta, estoy tranquilo».',
    notas:
      'Unir con el experimento: los primeros cuatro ensayos la regla coincidía con el mundo; eso es tracking. El problema llegó cuando el mundo cambió y nadie miró el otro botón. Diapositivas 151 (definición) y 152 (tracking como describir A-B-C). En la escena de Paula, subrayar que la terapeuta no da la regla: la construyen juntas a partir de lo que pasa.',
  },
  {
    id: 'pliance',
    nombre: 'Pliance',
    lema: 'La sigo por quien me mira',
    definicion:
      'Seguir una regla por **lo que hacen los demás** cuando la cumples: su aprobación, su sonrisa, evitar un reto. Lo que la sostiene no es lo que pasa en el mundo, sino la reacción de quien la dio.',
    diapositivas: '148 a 150 y 153 a 156',
    escenas: [
      {
        titulo: 'Ponte el abrigo',
        texto:
          'Una madre le dice a su hijo: «ponte el abrigo». Él se lo pone mientras ella lo mira desde la puerta. Al doblar la esquina, **se lo saca**. No lo sostenía el frío: lo sostenía la mirada de su madre. Pasa lo mismo con quien frena solo donde hay un radar.',
        dibujo: 'abrigo',
        alt: 'Una madre mira desde la puerta a su hijo, que camina con el abrigo puesto. El niño dobla la esquina, donde ella ya no lo ve, y se saca el abrigo.',
      },
      {
        titulo: 'Del pliance al tracking',
        texto:
          'Un amigo te dice «vamos a este restaurante», y vas por cortesía: pliance. La comida es buenísima. La próxima vez vuelves porque **quieres comer bien**: ahora es tracking. Pasar de «verse bien» a «hacer lo que funciona» es parte de crecer, y una de las claves de la terapia.',
        dibujo: 'restaurante',
        alt: 'Primera vez: un amigo invita «¡vamos!» y vas con él al restaurante. Segunda vez: vuelves solo porque el plato estaba muy rico, con tres estrellas.',
      },
    ],
    consulta: {
      titulo: 'Daniel: «tengo que esconder mi ansiedad»',
      consultante: 'Daniel',
      lineas: [
        { quien: 'c', texto: 'Tengo que esconder mi ansiedad para que me respeten.' },
        { quien: 't', texto: '¿Y te funciona? Cuando la escondes en una reunión, ¿te respetan más?' },
        { quien: 'c', texto: '¡No me pregunte eso! Es lo que hay que hacer.' },
        { quien: 't', texto: 'Te escucho. Parece una regla muy importante para ti. ¿De quién la aprendiste?' },
        { quien: 'c', texto: 'De mi padre. Decía que mostrarse nervioso es de débiles.' },
      ],
      nota:
        'Daniel no puede ni mirar si su regla funciona (diapositiva 156). Lo que la sostiene es una historia de aprobación y reproche de quien se la dio. Por eso la terapeuta no discute si es verdadera: pregunta de dónde viene.',
    },
    piensa: {
      pregunta: 'La madre se va de viaje una semana. ¿El niño se pondrá el abrigo?',
      opciones: ['Sí, si hace frío', 'No, nadie lo mira', 'No se puede saber'],
      respuesta:
        'Esa es justamente la prueba. Si deja de ponérselo cuando nadie lo mira, lo sostenía el **pliance**. Si se lo pone cuando hace frío, ya aprendió del frío: eso es tracking.',
    },
    prueba: { pregunta: '¿Y si nadie se enterara?', texto: 'Si la conducta cae cuando quien dio la regla deja de mirar, la sostenía el **pliance**.' },
    ayuda: 'Así aprendemos casi todo de niños. Gran parte de las reglas que seguimos empezaron siendo pliance.',
    atrapa:
      'Si casi todo se hace por la aprobación ajena, cuesta aprender de lo que pasa de verdad. Aparece en los «debería» y los «tengo que», y en consulta, cuando alguien hace las tareas **para agradar** a su terapeuta.',
    extra: 'Hacer siempre lo contrario de lo que te dicen, el **contrapliance**, es la misma trampa al revés: la orden sigue mandando.',
    notas:
      'Diapositivas 148 («Ponte el abrigo»), 149 (casi todo empieza como pliance), 150 (los «debería» y «tengo que», el «buen chico»), 154 y 155 (el restaurante: del pliance al tracking), 153 (tareas para complacer al terapeuta) y 156 (esconder la ansiedad). En la escena de Daniel, la frase «¡No me pregunte eso!» muestra que el pliance no deja mirar si la regla funciona.',
  },
  {
    id: 'augmenting',
    nombre: 'Augmenting',
    lema: 'La sigo por lo que vale',
    definicion:
      'Las palabras **cambian cuánto vale** una consecuencia: crean un valor nuevo o hacen presente uno que ya existía. Así podemos actuar por consecuencias lejanas que todavía no tocamos.',
    diapositivas: '122 y 123',
    escenas: [
      {
        titulo: 'Los puntos del súper',
        rotulo: 'Augmenting formativo',
        texto:
          'Los puntos de la tarjeta del supermercado no valen nada… hasta que un cartel dice: «**10 puntos = un café gratis**». Nada cambió en la tarjeta. Una frase unió los puntos con el café, y ahora te importa juntarlos. Las palabras **crearon un valor** que no estaba.',
        dibujo: 'super',
        alt: 'Una tarjeta con diez casillas grises. Aparece un cartel que dice «10 puntos = 1 café». Las casillas se pintan de amarillo una a una y aparece una taza de café humeante.',
      },
      {
        titulo: 'El agua helada',
        rotulo: 'Augmenting motivador',
        texto:
          'El explorador Jean-Louis Étienne se bañaba en agua helada para prepararse para el Polo Norte. El frío es horrible hoy; el Polo está lejos. Decirse «esto es para llegar al Polo» **trae esa meta al presente** y el baño vale la pena. La meta ya le importaba: las palabras la hacen presente ahora.',
        dibujo: 'hielo',
        alt: 'Un hombre tiembla dentro de una tina con cubos de hielo. Sobre su cabeza aparece un globo de pensamiento con montañas nevadas y una bandera en la cima, que crece y brilla.',
      },
    ],
    consulta: {
      titulo: 'Lucía: «primero tengo que sentirme bien»',
      consultante: 'Lucía',
      lineas: [
        { quien: 'c', texto: 'Cuando me sienta mejor, vuelvo a llamar a mis amigas.' },
        { quien: 't', texto: '¿Hace cuánto que esperas sentirte mejor?' },
        { quien: 'c', texto: 'Meses. Pero sin ánimo no tiene sentido ir.' },
        { quien: 't', texto: 'Parece que sentirte bien se volvió lo más importante de todo. ¿Qué te pierdes mientras esperas?' },
        { quien: 'c', texto: 'Sus cumpleaños… Y a ellas.' },
      ],
      nota:
        'Las palabras le dieron tanto valor a «sentirse bien» que todo lo demás quedó en pausa: es un augmenting que encierra. La terapeuta no le dice qué hacer; con una pregunta hace presente lo que Lucía está perdiendo. Eso también es augmenting, esta vez a favor.',
    },
    piensa: {
      pregunta: 'El cartel cambia: los puntos ya no dan café. ¿Seguirás juntándolos con las mismas ganas?',
      opciones: ['Sí, igual', 'No, ya no me importan', 'No se puede saber'],
      respuesta:
        'Si las ganas caen cuando **solo cambian las palabras**, lo que sostenía la conducta era el valor que esas palabras le daban. Ese es el sello del **augmenting**.',
    },
    prueba: { pregunta: '¿Y si cambian solo las palabras?', texto: 'Si la conducta cambia sin que cambie nada más del mundo, hay **augmenting**.' },
    ayuda: 'Nos deja actuar por cosas lejanas o abstractas que nunca tocamos con la mano: entrenar para una carrera, estudiar para una profesión.',
    atrapa:
      'Si las palabras inflan un valor («primero tengo que sentirme bien», «tengo que tener razón»), la persona sigue reglas que no le funcionan.',
    extra: 'El augmenting no funciona solo: cambia cuánto vale una consecuencia, pero la conducta llega a ella por pliance o por tracking.',
    notas:
      'Diapositivas 122 (definición: trae consecuencias lejanas al presente) y 123 (Jean-Louis Étienne). Formativo = crea un valor (los puntos del súper); motivador = aviva uno que ya existía (el Polo). El valor como consecuencia construida con palabras es el tema del lab 08: aquí solo se nombra.',
  },
];

export const paraguas7 = {
  regla: 'Lleva paraguas.',
  personas: [
    { quien: 'Marta', texto: 'Lo deja en casa si su madre no la ve.', tipo: 'Pliance' },
    { quien: 'Bruno', texto: 'Lo deja cuando llegan semanas sin lluvia.', tipo: 'Tracking' },
    { quien: 'Iris', texto: 'Lo lleva siempre: era de su abuela.', tipo: 'Augmenting' },
  ],
  preguntas: [
    { pregunta: '¿Quién mira?', texto: 'Si quien dio la regla deja de mirar y la conducta cae, era **pliance**.' },
    { pregunta: '¿Qué pasa en el mundo?', texto: 'Si el mundo cambia y la conducta se ajusta, era **tracking**.' },
    { pregunta: '¿Qué valor le dan las palabras?', texto: 'Si cambian solo las palabras y la conducta cambia, hay **augmenting**.' },
  ],
};
