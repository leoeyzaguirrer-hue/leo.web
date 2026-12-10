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
};
