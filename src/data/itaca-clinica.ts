// Escena clínica de la parada «Aplicar» (3 paradas), por laboratorio. Va después de las preguntas, solo si el lab la pide.
// Componente común: src/components/itaca/EscenaClinica.astro (+ public/js/itaca-clinica.js, src/styles/itaca-clinica.css).
// «Observa»: un fragmento de sesión inventado, línea por línea, con dos personas sentadas. «Tu turno» (opcional):
// preguntas autocorregibles, de a una; acierto = por qué + siguiente; error = pista + reintentar.
// Todo es ficticio: las personas y las sesiones no existen.

export interface LineaSesion {
  /** t = terapeuta, c = consultante */
  quien: 't' | 'c';
  texto: string;
  /** Acotación breve en cursiva (gesto, pausa). Opcional. */
  gesto?: string;
}
export interface OpcionTurno { texto: string; ok?: boolean; /** Pista si se elige esta opción equivocada. */ pista?: string }
export interface Turno {
  /** Lo que se pregunta al alumno. */
  pregunta: string;
  /** Opcional: frase de la terapeuta con un hueco {0}; al acertar se completa con la opción correcta. */
  frase?: string;
  opciones: OpcionTurno[];
  bien: string;
}
export interface EscenaClinica {
  titulo: string;
  /** Una o dos oraciones de situación, antes del diálogo. */
  contexto: string;
  terapeuta: string;
  consultante: string;
  observa: LineaSesion[];
  /** Qué se ve en la escena, con el concepto del lab (aparece al terminar el diálogo). */
  nota: string;
  tuTurno?: Turno[];
  /** Cierre de una o dos líneas, al final de todo. */
  cierre?: string;
}

export const escenasClinicas: Record<string, EscenaClinica> = {
  '04': {
    titulo: 'Sofía y el avión',
    contexto:
      'Sofía tiene 31 años. Hace unos meses tuvo una crisis de pánico en el supermercado de su barrio y desde entonces le cuesta salir sola. Hoy cuenta que su hermana la invitó a un viaje.',
    terapeuta: 'Terapeuta',
    consultante: 'Sofía',
    observa: [
      { quien: 'c', texto: 'Le dije que no. Ni loca subo a un avión.' },
      { quien: 't', texto: '¿Te pasó algo alguna vez en un avión?' },
      { quien: 'c', texto: 'No, nunca he volado.', gesto: 'se encoge de hombros' },
      { quien: 't', texto: 'Y aun así te da más miedo que el supermercado, donde sí lo pasaste mal.' },
      { quien: 'c', texto: 'Es que si en el súper, que está a dos cuadras, fue horrible… imagínate en un avión.' },
      { quien: 't', texto: '¿Peor en qué?' },
      { quien: 'c', texto: 'Más encerrada. Más lejos de la salida. No te puedes bajar.' },
      { quien: 'c', texto: 'Mi hermana me dejó un folleto del viaje. Ni lo he abierto. Me pone mal solo verlo en la mesa.' },
    ],
    nota:
      'Sofía tuvo una sola experiencia directa: el supermercado. El avión nunca le hizo nada, pero lo relaciona con el supermercado como algo «peor que». Por esa relación, el miedo llega al avión, y más fuerte, como pasó con la figura «más que» en el experimento. El folleto, que solo «va con» el viaje, también incomoda. La terapeuta no discute el miedo: pregunta «¿peor en qué?» para que se vea la relación.',
    tuTurno: [
      {
        pregunta: 'Elige cómo termina la terapeuta su frase.',
        frase: 'Entonces el miedo al avión no viene de algo que te pasó allí, sino de {0}.',
        opciones: [
          { texto: 'cómo lo comparas con el supermercado', ok: true },
          { texto: 'que un avión se parece a un supermercado', pista: 'Un avión no se parece físicamente a un supermercado. Si no es parecido, ¿qué une a los dos en lo que dice Sofía?' },
          { texto: 'que estás exagerando', pista: 'Esa frase invalida a Sofía, y además no explica nada. Busca lo que hace que el miedo llegue al avión.' },
          { texto: 'que alguna vez volaste y lo olvidaste', pista: 'Sofía dijo que nunca voló. El miedo llegó al avión sin experiencia directa.' },
        ],
        bien: 'El avión nunca sonó, como la figura «más que» del experimento. La función viajó por la relación «peor que», y llegó más fuerte.',
      },
      {
        pregunta: '¿Por qué también le incomoda el folleto, que es solo papel?',
        opciones: [
          { texto: 'Porque tuvo una mala experiencia con folletos.', pista: 'No hay ninguna experiencia directa con el folleto. Piensa en con qué está relacionado.' },
          { texto: 'Porque el folleto va con el viaje, y el viaje con el avión: la incomodidad llega por esas relaciones.', ok: true },
          { texto: 'Porque el folleto es parecido a un avión.', pista: 'Un folleto no se parece a un avión. Lo que los une no es el parecido.' },
        ],
        bien: 'Es la misma jugada que con la figura «igual» del experimento: lo que va con algo que incomoda, incomoda también. La evitación se extiende por la red.',
      },
    ],
    cierre:
      'Tener más miedo a lo que nunca pasó no es «irracional»: es lo esperable en alguien que usa el lenguaje. Por eso, en consulta, además de «¿qué te pasó?», conviene preguntar «¿con qué lo relacionas?».',
  },
  '02': {
    titulo: 'Tomás y el «soy»',
    contexto:
      'Tomás tiene 29 años. Hace dos meses no le renovaron el contrato y desde entonces casi no responde los mensajes de sus amigos. Es su segunda sesión.',
    terapeuta: 'Terapeuta',
    consultante: 'Tomás',
    observa: [
      { quien: 'c', texto: 'No me renovaron. Soy un fracaso, así de simple.' },
      { quien: 't', texto: '¿Qué quieres decir con «fracaso»?' },
      { quien: 'c', texto: 'Que no sirvo. Los fracasados no consiguen trabajo… así que yo tampoco voy a conseguir.', gesto: 'mira el suelo' },
      { quien: 't', texto: 'Y la semana pasada, cuando se te rompió el celular, ¿qué pensaste?' },
      { quien: 'c', texto: 'Lo mismo. «¿Ves? Otra prueba».' },
      { quien: 't', texto: 'Me fijo en algo: cuando dices «soy», parece que todo lo que sale mal queda pegado a ti. ¿Lo notas también?' },
      { quien: 'c', texto: 'Nunca lo había pensado así.', gesto: 'se queda en silencio' },
    ],
    nota:
      'La clave aquí es «soy»: pone a Tomás y a «fracaso» en un marco de coordinación, igual que ◈ puso al DAX con la manzana. De ahí Tomás deriva cosas que nadie le dijo. Combina dos frases («soy un fracaso» y «los fracasados no consiguen trabajo») y concluye que él no va a conseguir trabajo: implicación combinatoria. Y la relación funciona en las dos direcciones: cualquier cosa que sale mal, como el celular roto, vuelve hacia él como «otra prueba». La terapeuta no discute si Tomás es o no un fracaso, porque esa discusión usaría la misma clave. Le muestra la clave.',
    cierre:
      'Una sola palabra como «soy» puede organizar mucho de lo que una persona hace. Detectarla en lo que dice el consultante es el primer paso. Qué hacer con ella lo verás en los laboratorios siguientes.',
  },
  '03': {
    titulo: 'Martín: «todos son mejores que yo»',
    contexto:
      'Martín tiene 26 años y hace dos semanas empezó en un trabajo nuevo. En la sesión de hoy habla de sus compañeros.',
    terapeuta: 'Terapeuta',
    consultante: 'Martín',
    observa: [
      { quien: 'c', texto: 'En el trabajo nuevo todos son mejores que yo.' },
      { quien: 't', texto: '¿Todos?' },
      { quien: 'c', texto: 'Todos. Juan, Carla, hasta el que entró conmigo la misma semana.' },
      { quien: 't', texto: '¿Y qué haces cuando piensas eso?' },
      { quien: 'c', texto: 'Ya no pregunto nada en las reuniones.', gesto: 'baja la mirada' },
      { quien: 'c', texto: 'Es que ahí o eres brillante o eres un fraude. Y brillante no soy.' },
    ],
    nota:
      'Martín usa dos marcos del laboratorio. Uno de comparación: «mejores que yo», sin decir en qué; cada persona que conoce entra en la escalera por encima de él y, por implicación mutua, él queda «peor que todos». Otro de oposición: «brillante» o «fraude», sin nada en el medio; si no es brillante, al combinar queda del lado del fraude. Nadie le dijo que fuera un fraude: lo derivó.',
    tuTurno: [
      {
        pregunta: 'En «todos son mejores que yo», ¿qué familia de marcos usa Martín?',
        opciones: [
          { texto: 'Coordinación', pista: 'Martín no dice que sean iguales a él. Dice que están por encima.' },
          { texto: 'Comparación', ok: true },
          { texto: 'Oposición', pista: '«Mejor que» no pone a las personas en dos polos: las ordena en grados, como una escalera.' },
          { texto: 'Distinción', pista: 'No solo dice que son distintos: dice que están más arriba que él.' },
        ],
        bien: '«Mejor que» es una clave de comparación. Y como no dice en qué, se puede aplicar a cualquier persona y a cualquier cosa.',
      },
      {
        pregunta: 'Y en «o eres brillante o eres un fraude», ¿qué familia usa?',
        opciones: [
          { texto: 'Comparación', pista: 'Aquí no hay grados ni escalera: solo dos extremos, sin nada en el medio.' },
          { texto: 'Oposición', ok: true },
          { texto: 'Coordinación', pista: 'Brillante y fraude no se presentan como iguales, sino como contrarios.' },
        ],
        bien: 'Son dos polos contrarios. Y con solo dos polos, todo lo que no es «brillante» queda del lado del «fraude».',
      },
      {
        pregunta: 'Elige cómo sigue la terapeuta para hacer visible la comparación.',
        frase: 'Cuando dices que son mejores que tú, me pregunto: {0}',
        opciones: [
          { texto: '¿mejores en qué, exactamente?', ok: true },
          { texto: '¿no será que eres tan bueno como ellos?', pista: 'Discutir si es mejor o peor deja la comparación funcionando, solo que en otra dirección. Busca una pregunta que muestre la clave.' },
          { texto: '¿desde cuándo te sientes inferior?', pista: 'Esa pregunta busca una causa en el pasado. Aquí se trata de ver cómo está relacionando ahora.' },
        ],
        bien: 'Pedir la dimensión («¿en qué?») vuelve concreta una comparación que se aplicaba a todo. Lo concreto se puede contrastar con lo que pasa en el trabajo.',
      },
      {
        pregunta: '¿Qué pregunta abre grados entre «brillante» y «fraude»?',
        opciones: [
          { texto: '«Pero tú eres brillante, créeme.»', pista: 'Martín sigue con los mismos dos polos: solo lo cambias de lado. Busca algo que meta un punto medio.' },
          { texto: '«Del 1 al 10, ¿qué tan bien te salió la tarea de ayer?»', ok: true },
          { texto: '«¿Entonces crees que eres un fraude?»', pista: 'Esa pregunta lo deja dentro de la misma oposición. Busca una que ponga grados.' },
        ],
        bien: 'Una escala del 1 al 10 trae una comparación con grados donde la oposición solo tenía dos polos. Entre brillante y fraude aparece espacio.',
      },
    ],
    cierre:
      'En consulta no solo importa qué dice la persona, sino con qué clave lo relaciona. Escuchar el marco ayuda a elegir la pregunta.',
  },
  '05': {
    titulo: 'Andrea: «soy una inútil»',
    contexto:
      'Andrea tiene 34 años y lleva tres meses buscando trabajo. Ayer tuvo otra entrevista. Es su cuarta sesión.',
    terapeuta: 'Terapeuta',
    consultante: 'Andrea',
    observa: [
      { quien: 'c', texto: 'Me fue mal otra vez. Soy una inútil.' },
      { quien: 't', texto: 'Otra entrevista que no salió como querías. Eso duele, y tiene sentido que duela.' },
      { quien: 'c', texto: 'No es que duela. Es que es verdad: soy una inútil.', gesto: 'cruza los brazos' },
      { quien: 't', texto: 'No voy a discutirte si lo eres o no. ¿Probamos algo? Di la misma frase, pero empezando por «mi mente me está diciendo que…».' },
      { quien: 'c', texto: 'Mi mente me está diciendo que… soy una inútil.' },
      { quien: 't', texto: '¿Qué notas al decirla así?' },
      { quien: 'c', texto: 'Es raro. Dice lo mismo, pero ya no me aplasta tanto.', gesto: 'suelta un poco los brazos' },
    ],
    nota:
      'La terapeuta no toca el contenido: no dice que Andrea no sea inútil ni le busca pruebas de lo contrario. Primero valida. Después cambia el contexto de la frase: «mi mente me está diciendo que…». La relación «yo es inútil» sigue ahí, entera, igual que ROSKI siguió siendo un limón en la lista del supermercado. Lo que cambia es qué función viaja: la frase pasa a ser algo que Andrea mira, y pesa menos. Es un cambio de clave funcional.',
    tuTurno: [
      {
        pregunta: 'Ahora otro consultante, Julián, dice: «Si me pongo nervioso, es que soy débil». Elige cómo sigue la terapeuta para cambiar el contexto de la frase, sin discutir su contenido.',
        frase: 'Entiendo que esa frase pese. {0}',
        opciones: [
          { texto: 'No eres débil: todo el mundo se pone nervioso.', pista: 'Esa respuesta discute el contenido. Agrega una relación nueva, pero deja «nervioso = débil» en el centro de la conversación.' },
          { texto: '¿Qué pruebas tienes de que eres débil?', pista: 'Buscar pruebas también es discutir el contenido: pregunta si la frase es verdadera. Busca la que la deja igual y cambia desde dónde se mira.' },
          { texto: '¿Probamos decirla como si la leyeras en un cartel: «Mi mente dice: si me pongo nervioso, es que soy débil»?', ok: true },
        ],
        bien: 'La frase queda intacta y cambia el contexto en el que aparece. Es lo mismo que hizo con Andrea: un cambio de clave funcional.',
      },
      {
        pregunta: '¿Por qué la terapeuta dice primero «entiendo que esa frase pese»?',
        opciones: [
          { texto: 'Para que Julián no se sienta tomado a la ligera antes de proponerle mirar la frase de otra forma.', ok: true },
          { texto: 'Para darle la razón: si pesa, es que es verdad.', pista: 'Validar lo que siente no es decir que la frase sea cierta. Piensa en cómo se viviría el ejercicio sin esa primera parte.' },
          { texto: 'Porque así cambia la clave relacional.', pista: 'Esa frase no cambia ninguna relación. Su función es otra: cuidar el vínculo.' },
        ],
        bien: 'Sin validar primero, cambiar el contexto de una frase dolorosa puede vivirse como burla o como «no me toman en serio». La defusión va después de reconocer lo que la persona siente.',
      },
    ],
    cierre:
      'No siempre hace falta cambiar lo que una persona piensa para cambiar lo que ese pensamiento hace con ella. A veces basta con cambiar el contexto en el que aparece.',
  },
  '06': {
    titulo: 'Ignacio: «fue suerte»',
    contexto:
      'Ignacio tiene 34 años. Hace un mes aprobó un examen difícil para un ascenso. Desde entonces trabaja hasta tarde y revisa todo tres veces. Es su tercera sesión.',
    terapeuta: 'Terapeuta',
    consultante: 'Ignacio',
    observa: [
      { quien: 'c', texto: 'Aprobé de pura suerte. Si no me esfuerzo el doble, se van a dar cuenta de que no sirvo.' },
      { quien: 't', texto: 'Pero aprobaste un examen difícil. Eso demuestra que no eres un inútil.' },
      { quien: 'c', texto: 'Lo dices porque es tu trabajo.', gesto: 'sonríe sin ganas' },
      { quien: 't', texto: 'Puede ser. Déjame preguntarte otra cosa: cuando aparece «se van a dar cuenta», ¿qué haces después?' },
      { quien: 'c', texto: 'Me quedo hasta tarde. Reviso cada informe tres veces.' },
      { quien: 't', texto: '¿Y eso a qué te ayuda?' },
      { quien: 'c', texto: 'Por un rato me calmo. Pero estoy agotado, y ya casi no veo a mi hija.', gesto: 'se queda en silencio' },
    ],
    nota:
      'Cuando la terapeuta discute («eso demuestra que no eres un inútil»), le da a Ignacio otra experiencia que no encaja, y él le cambia el sentido en el acto: «lo dices porque es tu trabajo». Es lo mismo que hizo con el examen («fue suerte»). Entonces la terapeuta deja de discutir si la frase es verdadera y pregunta qué hace Ignacio cuando aparece, y para qué le sirve. Así aparece algo que la discusión tapaba: el costo de mantener todo en su lugar.',
    tuTurno: [
      {
        pregunta: 'Una semana después, Ignacio cuenta: «Mi jefa me felicitó en la reunión, pero lo dijo porque había gente mirando». Elige la respuesta de la terapeuta.',
        opciones: [
          { texto: '«Seguro lo dijo en serio. Tienes que creerle.»', pista: 'Es otro dato que discutir. Ignacio ya mostró qué hace con los datos que no encajan: les cambia el sentido.' },
          { texto: '«Tiene sentido que lo pienses. No te preocupes.»', pista: 'Validar está bien, pero aquí se queda ahí: no mira qué hace Ignacio con ese pensamiento ni qué le cuesta.' },
          { texto: '«Cuando aparece ese pensamiento, ¿qué haces después? ¿Eso te acerca a lo que te importa?»', ok: true },
        ],
        bien: 'No discute si la frase encaja ni si es verdadera. Cambia la pregunta de «¿es verdad?» a «¿te sirve?»: eso es mirar la funcionalidad.',
      },
      {
        pregunta: '¿Por qué discutirle a Ignacio que no es inútil suele servir poco?',
        opciones: [
          { texto: 'Porque Ignacio no quiere mejorar.', pista: 'No se trata de voluntad. Piensa en qué hace cualquiera con una experiencia que no encaja con lo que cree.' },
          { texto: 'Porque el argumento es otra experiencia que no encaja, y es probable que le cambie el sentido, como hizo con el examen.', ok: true },
          { texto: 'Porque los terapeutas nunca deben dar su opinión.', pista: 'No es una regla sobre opinar. Es lo que pasa con la coherencia: lo que no encaja se acomoda.' },
        ],
        bien: 'Es lo que viste en el experimento: a lo que no encaja se le cambia el sentido, y la frase queda igual. Por eso conviene cambiar la pregunta en lugar de ganar la discusión.',
      },
    ],
    cierre:
      'En consulta, «tener razón» puede pesar más que vivir mejor. No hace falta ganarle a la historia de la persona: basta con preguntar si le sirve, y darle peso a lo que le importa.',
  },
  '07': {
    titulo: 'Andrés: «si no voy, estoy tranquilo»',
    contexto:
      'Andrés tiene 27 años. Hace un año que no va a las reuniones con sus amigos. Hoy cuenta que el sábado lo invitaron a un cumpleaños.',
    terapeuta: 'Terapeuta',
    consultante: 'Andrés',
    observa: [
      { quien: 'c', texto: 'No voy a ir. Si no voy, estoy tranquilo. Lo he comprobado mil veces.' },
      { quien: 't', texto: 'Te creo. ¿Qué pasa esas noches en que te quedas en casa?' },
      { quien: 'c', texto: 'Se me pasa la angustia. Veo una serie y listo.', gesto: 'se encoge de hombros' },
      { quien: 't', texto: 'Esa noche, la regla funciona. ¿Y en este año, qué ha pasado con tus amigos?' },
      { quien: 'c', texto: 'Me invitan menos. Y cada vez me cuesta más imaginarme yendo.', gesto: 'mira por la ventana' },
      { quien: 't', texto: 'Entonces la regla cumple lo que promete esa noche… y en el año te da lo contrario.' },
      { quien: 'c', texto: 'Visto así, no me está saliendo tan bien.' },
    ],
    nota:
      'La regla de Andrés es cierta: las noches que se queda, la angustia baja. Es tracking, pero de corto plazo, y el alivio lo refuerza cada vez. El largo plazo (menos amigos, más miedo a salir) no está en la regla, y por eso no la controla. Es el experimento del botón, pero en la vida: la regla funcionó un tiempo y ahora tapa lo que cambió. La terapeuta no discute si la regla es verdadera; amplía el plazo.',
    tuTurno: [
      {
        pregunta: '¿Qué sostiene la regla «si no voy, estoy tranquilo»?',
        opciones: [
          { texto: 'La aprobación de alguien que le dijo que no fuera.', pista: 'Nadie le pidió que se quedara ni lo aprueba por eso. Fíjate en lo que pasa esa noche.' },
          { texto: 'Que coincide con lo que pasa esa noche: se le pasa la angustia. Es tracking de corto plazo.', ok: true },
          { texto: 'Una frase que le dio a quedarse en casa un valor que no tenía.', pista: 'El alivio ya le importaba antes de cualquier frase. Lo que lo sostiene es que la regla se cumple esa noche.' },
        ],
        bien: 'La regla se cumple en el plazo que Andrés mira. Por eso discutirla no sirve: hay que mirar otro plazo.',
      },
      {
        pregunta: 'Otra persona dice lo mismo, «tengo que ir a la cena del domingo», y agrega: «si no, mi madre se ofende». ¿Qué es y qué pregunta lo pondría a prueba?',
        opciones: [
          { texto: 'Pliance: «¿Y si tu madre no se enterara de que no fuiste?»', ok: true },
          { texto: 'Tracking: «¿Qué pasa realmente en la cena cuando vas?»', pista: 'Lo que la sostiene no es lo que pasa en la cena, sino cómo reacciona su madre.' },
          { texto: 'Augmenting: «¿Qué significa para ti ser buena hija?»', pista: 'No habla de lo que significa ir: habla de evitar que su madre se ofenda.' },
        ],
        bien: 'Si la sostiene la reacción de su madre, la prueba es quitar a quien mira: ¿iría igual si su madre no se enterara?',
      },
      {
        pregunta: 'Una tercera persona dice: «tengo que ir a la cena del domingo; ahí me entero de cómo está mi abuela». ¿Qué es y qué pregunta lo pondría a prueba?',
        opciones: [
          { texto: 'Pliance: «¿Y si nadie notara que faltaste?»', pista: 'No menciona a nadie que la mire o la apruebe. Va por algo que pasa en la cena.' },
          { texto: 'Tracking: «¿Y si pudieras saber de tu abuela de otra forma?»', ok: true },
          { texto: 'Augmenting: «¿Qué significa para ti la familia?»', pista: 'Puede haber algo de eso, pero lo que dice es más concreto: va porque ahí se entera de algo.' },
        ],
        bien: 'Va porque la regla coincide con algo que pasa en la cena. La prueba es cambiar el mundo: si pudiera saber de su abuela de otra forma, ¿iría igual?',
      },
      {
        pregunta: 'Una cuarta persona dice: «tengo que ir a la cena del domingo; una buena hija va». ¿Qué es y qué pregunta lo pondría a prueba?',
        opciones: [
          { texto: 'Pliance: «¿Y si tu madre no se enterara?»', pista: 'No habla de su madre ni de nadie que mire: habla de lo que significa ir.' },
          { texto: 'Tracking: «¿Qué pasa realmente en la cena?»', pista: 'No habla de lo que pasa en la cena. Fíjate en el valor que la frase le da a ir.' },
          { texto: 'Augmenting: «¿Qué significa para ti ser buena hija?»', ok: true },
        ],
        bien: 'Las palabras «buena hija» le dan a ir un valor que va más allá de la cena. Ahí la pregunta es por ese valor. En la vida, los tres suelen mezclarse.',
      },
    ],
    cierre:
      'La misma frase, «tengo que ir», puede sostenerse por quien mira, por lo que pasa o por lo que vale. Antes de discutir si una regla es verdadera, conviene preguntar qué la sostiene.',
  },
  '08': {
    titulo: 'Andrés: «no fui, soy un desastre de padre»',
    contexto:
      'Andrés tiene 38 años y un hijo de 8. El viernes había una presentación en el colegio y él se quedó en una reunión de trabajo que se alargó.',
    terapeuta: 'Terapeuta',
    consultante: 'Andrés',
    observa: [
      { quien: 'c', texto: 'No fui. Soy un desastre de padre. Siempre llego tarde a todo lo que importa.', gesto: 'mira el suelo' },
      { quien: 't', texto: 'No fuiste a la presentación del viernes. Y te duele.' },
      { quien: 'c', texto: 'Claro que me duele. Él me buscaba entre la gente.' },
      { quien: 't', texto: 'Ese dolor, ¿qué dice de lo que te importa con tu hijo?' },
      { quien: 'c', texto: 'Que quiero estar presente para él. Que me vea ahí.', gesto: 'silencio' },
      { quien: 't', texto: 'Eso sigue en pie, aunque el viernes no fuiste. ¿Cuál podría ser la próxima forma de estar presente?' },
      { quien: 'c', texto: 'Podría pedirle que me muestre lo que presentó. Hoy, en la cena.' },
    ],
    nota:
      'Una acción que falló (no ir el viernes) subió hasta la cima y hasta el yo: «soy un desastre de padre». Es tratar la jerarquía como si fuera coordinación. La terapeuta no discute si es buen o mal padre: devuelve la falla a su nivel (una acción), usa el dolor como pista del valor («estar presente») y busca la próxima acción que le pertenece.',
    tuTurno: [
      {
        pregunta: 'Tomás terminó la tesis después de seis años y dice: «Era lo que quería, y ahora me siento vacío». ¿Cómo sigue la terapeuta?',
        opciones: [
          { texto: '«Ponte una meta nueva cuanto antes, así no te quedas parado.»', pista: 'Cambia una meta por otra. Cuando se cumpla, el vacío puede volver.' },
          { texto: '«Deberías estar feliz: lo lograste.»', pista: 'Agrega un «debería» y discute lo que siente. No busca qué hay arriba de la tesis.' },
          { texto: '«¿Qué te importaba de hacerla? ¿Qué te hacía levantarte esos seis años?»', ok: true },
          { texto: '«Es normal, ya se te va a pasar.»', pista: 'Valida, pero deja la tesis como cima. No pregunta a qué pertenecía.' },
        ],
        bien: 'La tesis era una meta en el lugar de un valor: al tacharla no quedó nada arriba. Preguntar a qué pertenecía busca la cima que sigue abierta, como «aprender cosas nuevas».',
      },
      {
        pregunta: 'Tomás responde: «Me gustaba entender cómo funcionan las cosas, y que otros lo usaran». ¿Qué es eso, en la pirámide?',
        opciones: [
          { texto: 'Otra meta, como la tesis.', pista: '¿Se puede marcar como hecho y tachar? ¿Cuándo terminaría de entender cosas?' },
          { texto: 'Un valor: algo que no se termina, del que la tesis era un miembro.', ok: true },
          { texto: 'Una regla que le dieron sus profesores.', pista: 'No habla de nadie que lo mire o lo apruebe. Habla de lo que le importaba hacer.' },
        ],
        bien: 'Si la tesis pasa a ser un miembro de «aprender y que sirva a otros», la pirámide no se acabó: hay más acciones que le pertenecen.',
      },
    ],
    cierre:
      'Cuando algo falla o se termina, conviene preguntar en qué nivel está. Una acción falla; una meta se tacha; el valor sigue ahí para la próxima acción.',
  },
  '09': {
    titulo: 'Tomás: «yo soy así»',
    contexto:
      'Tomás tiene 29 años y consulta por problemas con su pareja, Daniela. Revisa su teléfono a escondidas y después discuten. Es su cuarta sesión.',
    terapeuta: 'Terapeuta',
    consultante: 'Tomás',
    observa: [
      { quien: 'c', texto: 'Es que yo soy así. Siempre he sido desconfiado.', gesto: 'se encoge de hombros' },
      { quien: 't', texto: 'Ajá. Y justo antes de revisar el teléfono de Daniela, ¿qué notas?' },
      { quien: 'c', texto: 'Un nudo en el estómago. Y la idea de que me está escondiendo algo.' },
      { quien: 't', texto: 'Un nudo y una idea. ¿Los notas ahora, mientras me lo cuentas?' },
      { quien: 'c', texto: 'Un poco, sí.' },
      { quien: 't', texto: 'Te pregunto otra cosa. El Tomás de 15 años, ¿ya era desconfiado?' },
      { quien: 'c', texto: 'A esa edad confiaba en todo el mundo. Hasta que mi papá se fue.', gesto: 'se queda pensando' },
    ],
    nota:
      '«Soy desconfiado» es yo como contenido, y el terapeuta no lo discute. Primero invita al yo como proceso («¿qué notas?», «¿lo notas ahora?»). Después hace una pregunta deíctica: mirar desde otro ahora, el Tomás de 15 años. Desde ahí, lo que se mantiene no es el rasgo, sino el lugar desde el que Tomás mira, antes y hoy.',
    tuTurno: [
      {
        pregunta: 'Dos semanas después, Tomás dice: «Volví a revisarle el teléfono. Ya te dije: soy así, no voy a cambiar». Elige la respuesta del terapeuta.',
        opciones: [
          { texto: '«No eres así. La semana pasada confiaste en ella.»', pista: 'Discutir el rasgo le da otro dato a la historia, y Tomás lo puede acomodar a «soy así». Busca una pregunta que cambie desde dónde mira.' },
          { texto: '«Imagina al Tomás de 70 años mirando este momento. ¿Qué le diría al Tomás de hoy?»', ok: true },
          { texto: '«Intenta no pensar en eso cuando aparezca.»', pista: 'Suprimir el pensamiento no cambia desde dónde responde Tomás. Y suele traerlo de vuelta.' },
          { texto: '«Tú eres el observador, no tus pensamientos.»', pista: 'Le da otra frase sobre sí mismo. «Soy el observador» también es yo como contenido.' },
        ],
        bien: 'Es una pregunta deíctica: invierte ahora-entonces y yo-tú. Tomás mira «soy así» desde otro lugar, sin que nadie le discuta si es verdad.',
      },
      {
        pregunta: 'Más adelante, Tomás cuenta: «Ya entendí: yo soy el observador, no mis pensamientos. Entonces no debería afectarme». ¿Qué está pasando?',
        opciones: [
          { texto: 'Llegó al yo como contexto.', pista: 'Mira la forma de la frase: «soy el observador» es una descripción de sí mismo, y además trae una regla.' },
          { texto: '«Soy el observador» se volvió otra descripción de sí mismo, con su propia regla: es yo como contenido.', ok: true },
          { texto: 'Está en yo como proceso.', pista: 'El proceso es notar lo que pasa mientras pasa («ahora noto el nudo»). Esto describe cómo es él.' },
        ],
        bien: 'Es la trampa de la tercera columna. Un buen paso sería volver al proceso: «Ahora, ¿qué notas?», incluido el enganche.',
      },
    ],
    cierre:
      'En consulta no hace falta discutir quién es la persona. Una pregunta que cambia el yo, el aquí o el ahora le deja mirar su historia desde otro lugar.',
  },
};
