/* ============================================================
   data/libro-kap5-tarea1.js — Tarea 1 (Netzwerk neu A1, p. 58-59)
   ------------------------------------------------------------
   Ejercicios 7a-d y 8a-d resueltos y explicados.
   [LIBRO] = el enunciado; [EXTRA] = mi solución y la razón.
   Son soluciones propuestas (mi versión), no la clave oficial.
   ============================================================ */

DE.registrarLeccion({
  id: 'k5-tarea1',
  titulo: 'Kap. 5 · Tarea 1 resuelta',
  icono: 'lapiz',
  grupo: 'Libro · Kapitel 5',
  color: 'rojo',
  resumen: 'Ejercicios 7a-d y 8a-d de Familie und Termine, resueltos con la razón de cada respuesta.',
  vista: 'infografia',

  datos: {
    titulo: 'Tarea 1: Familie und Termine',
    subtitulo: 'Ejercicios 7a–7d y 8a–8d',
    cinta: 'Netzwerk neu A1 · pp. 58–59',
    resumen: 'Soluciones propuestas con la razón de cada una. Intenta primero tú y compara. Si tu respuesta es distinta, mira el porqué.',

    tarjetas: [
      {
        n: 1, color: 'naranja', icono: 'reloj', titulo: '7a · ¿am o um?', etiqueta: 'LIBRO',
        bloques: [
          { tipo: 'texto', texto: '[EXTRA] Regla: am + día o parte del día (am Montag, am Nachmittag, am Wochenende). um + hora exacta (um 18 Uhr, um halb acht).' },
          { tipo: 'tabla', encabezados: ['#', 'Frase completa', 'Por qué'], filas: [
            ['1', { de: 'Hast du am Nachmittag Zeit? – Nein, aber um 18 Uhr habe ich Zeit.' }, 'Nachmittag = parte del día → am · 18 Uhr = hora → um'],
            ['2', { de: 'Gehen wir am Samstag um 20 Uhr ins Kino? – Ich fahre am Wochenende nach Hamburg.' }, 'Samstag → am · 20 Uhr → um · Wochenende → am'],
            ['3', { de: 'Wann ist der Mathe-Test? – Am Freitag.' }, 'Freitag = día → am'],
            ['4', { de: 'Wann triffst du Annalisa? – Heute Abend um halb acht.' }, 'halb acht = hora → um'],
            ['5', { de: 'Gehen wir am Nachmittag ins Café Flora? – Nein, ich habe um Viertel nach vier Training.' }, 'Nachmittag → am · Viertel nach vier = hora → um']
          ] },
          { tipo: 'aviso', icono: 'idea', texto: 'Cuidado: "Heute Abend" no lleva preposición, pero "am Abend" sí. Y siempre um + hora, aunque sea "Viertel nach vier".' }
        ]
      },
      {
        n: 2, color: 'azul', icono: 'calendario', titulo: '7b · am, um, von … bis', etiqueta: 'LIBRO',
        bloques: [
          { tipo: 'texto', texto: '[EXTRA] Las respuestas usan el calendario de la familia Dobart (p. 57). Donde la letra es difícil de leer lo marco como posible.' },
          { tipo: 'tabla', encabezados: ['#', 'Frase completa', 'Por qué'], filas: [
            ['1', { de: 'Mara Dobart arbeitet von 9 bis 17 Uhr.' }, 'Duración → von … bis'],
            ['2', { de: 'Am Montag hat sie frei.' }, 'Día → am (posible: depende del calendario)'],
            ['3', { de: 'Hannes ist von Sonntag bis Dienstag in Hamburg.' }, 'Duración entre dos días → von … bis'],
            ['4', { de: 'Am Freitag hat er um 17:20 Uhr einen Friseur-Termin.' }, 'Día → am · hora → um'],
            ['5', { de: 'Lena geht am Samstag um 14 Uhr zu Saras Geburtstagsfest.' }, 'Día → am · hora → um'],
            ['6', { de: 'Florian hat am Dienstag von 16:30 Uhr bis 17:30 Uhr Trompetenunterricht.' }, 'am + día · von … bis + duración']
          ] }
        ]
      },
      {
        n: 3, color: 'verde', icono: 'calendario', titulo: '7c · Wochenkalender von Lea', etiqueta: 'LIBRO',
        bloques: [
          { tipo: 'texto', texto: '[LIBRO] Lee la agenda de Lea y responde. [EXTRA] Receta: Wann? → am + día + (um + hora) · cuánto dura → von … bis.' },
          { tipo: 'tabla', encabezados: ['Día', 'Lea hace…'], filas: [
            ['Montag', 'Uni 8:00–13:00'], ['Dienstag', 'Uni 10:30–14:00 · arbeiten 16:00–21:00'], ['Mittwoch', 'Schwimmen 8:00–10:00 · Saxofon 16:30–17:15'],
            ['Donnerstag', 'Uni 8:00–16:00 · Kino 20:00'], ['Freitag', 'Uni 8:00–13:00 · Oma 16 Uhr'], ['Samstag', 'Familienfeier 15:00'], ['Sonntag', 'Lernen · Paula 18 Uhr']
          ] },
          { tipo: 'tabla', encabezados: ['Pregunta', 'Respuesta'], filas: [
            ['1. Wann geht Lea ins Kino?', { de: 'Am Donnerstag um 20 Uhr.' }],
            ['2. Wann ist die Familienfeier?', { de: 'Am Samstag um 15 Uhr.' }],
            ['3. Wann besucht sie Oma?', { de: 'Am Freitag um 16 Uhr.' }],
            ['4. Wann geht sie ins Schwimmbad?', { de: 'Am Mittwoch von 8 bis 10 Uhr.' }],
            ['5. Wann arbeitet sie?', { de: 'Am Dienstag von 16 bis 21 Uhr.' }],
            ['6. Wann trifft sie Paula?', { de: 'Am Sonntag um 18 Uhr.' }]
          ] },
          { tipo: 'aviso', icono: 'alerta', texto: 'La letra manuscrita es difícil de leer: confirma las horas con tu libro. La estructura de las frases es la importante.' }
        ]
      },
      {
        n: 4, color: 'morado', icono: 'lapiz', titulo: '7d · Tus cinco frases', etiqueta: 'LIBRO',
        bloques: [
          { tipo: 'texto', texto: '[LIBRO] "¿Qué citas tienes esta semana? Escribe cinco frases." [EXTRA] Aquí no hay una respuesta única. Usa esta plantilla y cambia los datos por los tuyos.' },
          { tipo: 'recuadro', clase: 'G', etiqueta: 'Plantilla', titulo: 'Am + día + um + hora + verbo', bloques: [
            { tipo: 'ejemplos', items: [
              { de: 'Am Montag treffe ich um 18 Uhr Annalisa.', es: 'El lunes veo a Annalisa a las 18:00.' },
              { de: 'Am Dienstag habe ich um 9 Uhr Deutschkurs.', es: 'El martes tengo curso de alemán a las 9.' },
              { de: 'Am Mittwoch arbeite ich von 8 bis 16 Uhr.', es: 'El miércoles trabajo de 8 a 16.' },
              { de: 'Am Freitag gehe ich um 20 Uhr ins Kino.', es: 'El viernes voy al cine a las 20:00.' },
              { de: 'Am Samstag besuche ich um 15 Uhr meine Oma.', es: 'El sábado visito a mi abuela a las 15:00.' }
            ] }
          ] },
          { tipo: 'aviso', icono: 'idea', texto: 'Si empiezas con "Am Montag…", el verbo sigue en posición 2 y el sujeto (ich) pasa detrás: "Am Montag TREFFE ICH…". Practica este tipo en el entrenador "Escritura".' }
        ]
      },
      {
        n: 5, color: 'rosa', icono: 'personas', titulo: '8a · Die Verwandten (árbol)', etiqueta: 'LIBRO',
        bloques: [
          { tipo: 'texto', texto: '[LIBRO] Completa con: Schwester, Mutter, Opa, Vater, Großmutter, Sohn.' },
          { tipo: 'tabla', encabezados: ['Grupo', 'Masculino', 'Femenino'], filas: [
            ['die Großeltern', { de: 'der Großvater / der Opa' }, { de: 'die Großmutter / die Oma' }],
            ['die Eltern', { de: 'der Vater' }, { de: 'die Mutter' }],
            ['die Kinder', { de: 'der Sohn' }, { de: 'die Tochter' }],
            ['die Geschwister', { de: 'der Bruder' }, { de: 'die Schwester' }]
          ] },
          { tipo: 'aviso', icono: 'idea', texto: 'Truco: Großvater = Opa (más coloquial) · Großmutter = Oma. Con el plural: die Großeltern, die Eltern, die Kinder, die Geschwister (solo plural, también significa "hermanos y hermanas").' }
        ]
      },
      {
        n: 6, color: 'turquesa', icono: 'personas', titulo: '8b · ¿Qué pasa? Ordena', etiqueta: 'LIBRO',
        bloques: [
          { tipo: 'texto', texto: '[LIBRO] Une las fotos A–E con las palabras. [EXTRA] Mi lectura de las fotos:' },
          { tipo: 'tabla', encabezados: ['Foto', 'Persona', 'Palabra'], filas: [
            ['A', 'mujer', { de: '4. die Frau' }], ['B', 'hombre', { de: '3. der Mann' }], ['C', 'niña', { de: '1. das Mädchen' }],
            ['D', 'niño', { de: '5. der Junge' }], ['E', 'bebé', { de: '2. das Baby' }]
          ] },
          { tipo: 'aviso', icono: 'alerta', texto: 'das Mädchen es NEUTRO aunque sea una niña (terminación -chen = diminutivo = siempre das). Pasa lo mismo con das Baby.' }
        ]
      },
      {
        n: 7, color: 'verde', icono: 'lapiz', titulo: '8c · mein + tabla', etiqueta: 'LIBRO',
        bloques: [
          { tipo: 'texto', texto: '[LIBRO] Marca mein/meine en el texto y completa la tabla. Possessivartikel tienen las mismas terminaciones que ein/kein.' },
          { tipo: 'ejemplos', items: [
            { de: 'Hier ist meine Familie. Da besuchen wir gerade meinen Opa. Das sind meine Eltern und hier links steht mein Bruder. Er heißt Ben.', es: 'Aquí está mi familia. Aquí visitamos a mi abuelo. Estos son mis padres y aquí a la izquierda está mi hermano. Se llama Ben.' },
            { de: 'Und das ist meine Schwester Mia. Und hier seht ihr mein Auto. Schön, oder?', es: 'Y esta es mi hermana Mia. Y aquí veis mi coche. Bonito, ¿no?' }
          ] },
          { tipo: 'tabla', encabezados: ['', 'Nominativ', 'Akkusativ'], filas: [
            ['der Bruder', 'mein Bruder', 'meinen Bruder'], ['das Auto', 'mein Auto', 'mein Auto'],
            ['die Schwester', 'meine Schwester', 'meine Schwester'], ['die Eltern', 'meine Eltern', 'meine Eltern']
          ] },
          { tipo: 'aviso', icono: 'idea', texto: 'La tabla: Bruder (der) es lo único que cambia en Akkusativ → meinen. Auto (das), Schwester (die) y Eltern (plural) se quedan igual.' }
        ]
      },
      {
        n: 8, color: 'indigo', icono: 'check', titulo: '8d · ¿mein, meine o meinen?', etiqueta: 'LIBRO',
        bloques: [
          { tipo: 'texto', texto: '[EXTRA] Para cada hueco haz dos preguntas: (1) ¿qué es la cosa: der / die / das / plural? (2) ¿es sujeto o es objeto?' },
          { tipo: 'tabla', encabezados: ['#', 'Frase completa', 'Razonamiento'], filas: [
            ['1', { de: 'Ich besuche meine Großeltern am Wochenende.' }, 'Großeltern = plural → -e (objeto, pero plural no cambia)'],
            ['2', { de: 'Meine Schwester wohnt jetzt in Berlin.' }, 'Schwester = die → -e (sujeto)'],
            ['3', { de: 'Siehst du meinen Bruder?' }, 'Bruder = der, objeto de "sehen" → -en'],
            ['4', { de: 'Ich treffe meinen Mann in Hamburg.' }, 'Mann = der, objeto de "treffen" → -en'],
            ['5', { de: 'Am Sonntag sehe ich meine Familie.' }, 'Familie = die → -e'],
            ['6', { de: 'Meine Kinder gehen in die Schule.' }, 'Kinder = plural → -e (sujeto)'],
            ['7', { de: 'Ich mag meine Geschwister sehr.' }, 'Geschwister = plural → -e']
          ] },
          { tipo: 'aviso', icono: 'idea', texto: 'Solo en 3 y 4 sale "meinen", porque ahí la cosa es masculina (der Bruder, der Mann) y es objeto. En todos los demás: -e o nada.' }
        ]
      }
    ]
  }
});
