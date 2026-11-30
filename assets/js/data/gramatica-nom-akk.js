/* ============================================================
   data/gramatica-nom-akk.js — Nominativ y Akkusativ a fondo
   ------------------------------------------------------------
   Amplía "Los 4 casos" con lo que más cuesta: saber CUÁNDO una
   palabra es sujeto y cuándo objeto, y qué verbos piden Akkusativ.
   [LIBRO] = ejemplos que ya aparecen en el curso; [EXTRA] = lo demás.
   ============================================================ */

DE.registrarLeccion({
  id: 'nom-akk',
  titulo: 'Nominativ y Akkusativ a fondo',
  icono: 'diana',
  grupo: 'Gramática esencial',
  color: 'azul',
  resumen: 'Cómo saber si una palabra es sujeto u objeto, qué verbos piden Akkusativ y por qué solo el masculino cambia.',
  vista: 'infografia',

  datos: {
    titulo: 'Nominativ & Akkusativ',
    subtitulo: 'wer? und wen / was?',
    cinta: 'Dos preguntas resuelven casi todo',
    resumen: 'No memorices listas: aprende a hacer dos preguntas. Wer? encuentra el sujeto (Nominativ). Wen o was? encuentra el objeto (Akkusativ). Y el artículo solo cambia en el masculino.',

    tarjetas: [

      /* ---------------------------------------------- 1 */
      {
        n: 1, color: 'verde', icono: 'personas', titulo: 'Nominativ: quién hace o qué es', etiqueta: 'EXTRA',
        bloques: [
          { tipo: 'texto', texto: '[EXTRA] Analogía: en una obra de teatro, el Nominativ es el actor principal: el que hace la acción o del que se habla. Se encuentra con la pregunta WER? (¿quién?) o WAS? (¿qué?) delante del verbo.' },
          { tipo: 'frase-casos', titulo: 'Wer liest? → der Mann', items: [
            { partes: [{ t: 'Der Mann', rol: 'nom', q: 'wer?' }, { t: 'schläft', rol: 'verbo' }], es: 'El hombre duerme.' },
            { partes: [{ t: 'Das', rol: 'nom', q: 'was?' }, { t: 'ist', rol: 'verbo' }, { t: 'ein Hund', rol: 'nom', q: 'es lo mismo' }], es: 'Eso es un perro. (con "sein", los dos lados son Nominativ)' }
          ]},
          { tipo: 'aviso', icono: 'idea', texto: '[EXTRA] Regla de oro: el Nominativ es la forma del diccionario. Si ves der Hund / ein Hund tal cual, es Nominativ.' }
        ]
      },

      /* ---------------------------------------------- 2 */
      {
        n: 2, color: 'azul', icono: 'flechaDer', titulo: 'Akkusativ: a quién o qué le llega la acción', etiqueta: 'EXTRA',
        bloques: [
          { tipo: 'texto', texto: '[EXTRA] Analogía: si el Nominativ es el que lanza la pelota, el Akkusativ es la pelota: lo que recibe la acción. Se encuentra con WEN? (¿a quién?) o WAS? (¿qué?) después del verbo y del sujeto.' },
          { tipo: 'frase-casos', titulo: 'Wen/Was liest der Mann? → einen Brief', items: [
            { partes: [{ t: 'Der Mann', rol: 'nom', q: 'wer?' }, { t: 'liest', rol: 'verbo' }, { t: 'einen Brief', rol: 'akk', q: 'was?' }], es: 'El hombre lee una carta.' },
            { partes: [{ t: 'Kaan', rol: 'nom', q: 'wer?' }, { t: 'trifft', rol: 'verbo' }, { t: 'Marie', rol: 'akk', q: 'wen?' }], es: '[LIBRO] Kaan se encuentra con Marie. (frase 2 de 1a, p. 54)' },
            { partes: [{ t: 'Er', rol: 'nom', q: 'wer?' }, { t: 'besucht', rol: 'verbo' }, { t: 'seine Oma', rol: 'akk', q: 'wen?' }], es: '[LIBRO] Él visita a su abuela. (frase 6 de 1a)' }
          ]},
          { tipo: 'aviso', icono: 'idea', texto: '[EXTRA] Por qué "Marie" y "seine Oma" son Akkusativ aunque no veas ningún cambio: solo el masculino cambia de forma (siguiente tarjeta). La función existe igual.' }
        ]
      },

      /* ---------------------------------------------- 3 */
      {
        n: 3, color: 'rojo', icono: 'alerta', titulo: 'Qué cambia: solo el masculino', etiqueta: 'EXTRA',
        bloques: [
          { tipo: 'tabla', encabezados: ['', 'der', 'die', 'das', 'plural'], filas: [
            ['Nominativ', 'der / ein / mein / kein', 'die / eine / meine / keine', 'das / ein / mein / kein', 'die / – / meine / keine'],
            ['Akkusativ', 'den / einen / meinen / keinen', 'die / eine / meine / keine', 'das / ein / mein / kein', 'die / – / meine / keine']
          ]},
          { tipo: 'ejemplos', items: [
            { de: 'Das ist ein Hund. → Ich habe einen Hund.', es: 'der Hund: ein → einen (masculino)' },
            { de: 'Das ist eine Katze. → Ich habe eine Katze.', es: 'die Katze: no cambia' },
            { de: 'Das ist ein Auto. → Ich habe ein Auto.', es: 'das Auto: no cambia' }
          ]},
          { tipo: 'recuadro', clase: 'dicho', etiqueta: 'EXTRA', titulo: 'Truco para recordarlo', bloques: [
            { tipo: 'texto', texto: 'El masculino es el "presumido": es el único que se pone una -n extra cuando es objeto (der → den, ein → einen, mein → meinen, kein → keinen). Elijo español porque tienes la idea de "a" personal que marca al objeto; aquí la marca es la -n.' }
          ]},
          { tipo: 'tabla', encabezados: ['Pronombre (Nominativ)', 'Akkusativ'], filas: [
            ['ich', { de: 'mich' }], ['du', { de: 'dich' }], ['er', { de: 'ihn' }], ['sie (ella)', { de: 'sie' }], ['es', { de: 'es' }],
            ['wir', { de: 'uns' }], ['ihr', { de: 'euch' }], ['sie (ellos)', { de: 'sie' }], ['Sie (usted)', { de: 'Sie' }]
          ]},
          { tipo: 'aviso', icono: 'idea', texto: '[EXTRA] "Du hast mich" = "tú me tienes". Si dices "du hast ich" suena como "tú tienes yo".' }
        ]
      },

      /* ---------------------------------------------- 4 */
      {
        n: 4, color: 'turquesa', icono: 'pregunta', titulo: '¿Cómo sé si un verbo pide Akkusativ?', etiqueta: 'EXTRA',
        bloques: [
          { tipo: 'texto', texto: '[EXTRA] No existe un truco solo con mirar el verbo: se sabe por la pregunta. Haz estos cuatro pasos con cualquier frase:' },
          { tipo: 'lista', estilo: 'pasos', items: [
            '1. Busca el verbo (ej.: liest).',
            '2. Pregunta WER + verbo → el sujeto = Nominativ. (Wer liest? → der Mann)',
            '3. Pregunta WEN o WAS + verbo + sujeto. (Wen/Was liest der Mann? → einen Brief)',
            '4. Si hay respuesta (sin preposición), es Akkusativ. Si no hay respuesta, el verbo no lleva objeto (Er schläft: ¿wen schläft er? no tiene sentido).'
          ]},
          { tipo: 'recuadro', clase: 'dicho', etiqueta: 'EXTRA', titulo: 'Truco con el español', bloques: [
            { tipo: 'texto', texto: 'Cambia el objeto por lo, la, los o las. Si funciona, es Akkusativ: "Veo el libro → lo veo", "Busco la llave → la busco". Elijo español porque el pronombre de objeto directo es casi idéntico en función.' },
            { tipo: 'aviso', icono: 'alerta', texto: 'Ojo: el español a veces engaña. "Ayudar" (helfen) en alemán NO lleva Akkusativ (lleva Dativ, que verás más adelante). Por eso el truco sirve para los verbos de A1, pero no lo apliques a ciegas.' }
          ]},
          { tipo: 'aviso', icono: 'idea', texto: '[EXTRA] En un diccionario, jdn = jemanden (a alguien) y etw. = etwas (algo) indican Akkusativ: "jdn besuchen", "etw. kaufen".' }
        ]
      },

      /* ---------------------------------------------- 5 */
      {
        n: 5, color: 'morado', icono: 'lista', titulo: 'Verbos de A1: ¿con o sin objeto?', etiqueta: 'EXTRA',
        bloques: [
          { tipo: 'tabla', encabezados: ['Piden Akkusativ', 'Significa', 'Ejemplo'], filas: [
            [{ de: 'haben' }, 'tener', { de: 'Ich habe einen Bruder.' }],
            [{ de: 'brauchen' }, 'necesitar', { de: 'Ich brauche einen Stift.' }],
            [{ de: 'suchen' }, 'buscar', { de: 'Ich suche den Bahnhof.' }],
            [{ de: 'sehen' }, 'ver', { de: 'Ich sehe den Bus.' }],
            [{ de: 'kaufen' }, 'comprar', { de: 'Ich kaufe einen Kaffee.' }],
            [{ de: 'essen' }, 'comer', { de: 'Wir essen einen Apfel.' }],
            [{ de: 'trinken' }, 'beber', { de: 'Er trinkt einen Tee.' }],
            [{ de: 'lesen' }, 'leer', { de: 'Sie liest einen Brief.' }],
            [{ de: 'besuchen' }, 'visitar', { de: 'Er besucht seine Oma.' }],
            [{ de: 'treffen' }, 'encontrarse con', { de: 'Kaan trifft Marie.' }],
            [{ de: 'es gibt' }, 'hay', { de: 'Es gibt einen Bahnhof.' }]
          ]},
          { tipo: 'tabla', encabezados: ['NO piden Akkusativ', 'Qué hay en su lugar', 'Ejemplo'], filas: [
            [{ de: 'sein' }, 'Nominativ (dos lados iguales)', { de: 'Das ist ein Bahnhof.' }],
            [{ de: 'heißen' }, 'Nominativ', { de: 'Er heißt Kaan.' }],
            [{ de: 'bleiben' }, 'Nominativ / lugar', { de: 'Ich bleibe zu Hause.' }],
            [{ de: 'gehen, kommen' }, 'lugar (wohin / woher)', { de: 'Ich gehe in die Mensa.' }],
            [{ de: 'wohnen, schlafen, arbeiten' }, 'sin objeto', { de: 'Sie wohnt in Frankfurt.' }]
          ]},
          { tipo: 'aviso', icono: 'alerta', texto: '[EXTRA] Con "sein" nunca hay Akkusativ: el sujeto y la palabra que va detrás son el mismo ser. Por eso "Das ist ein Bahnhof" (no "einen Bahnhof"), aunque Bahnhof sea masculino.' }
        ]
      },

      /* ---------------------------------------------- 6 */
      {
        n: 6, color: 'naranja', icono: 'brujula', titulo: 'Otra fuente de Akkusativ: las preposiciones', etiqueta: 'EXTRA',
        bloques: [
          { tipo: 'texto', texto: '[EXTRA] El Akkusativ viene de dos lugares: (a) un verbo con objeto directo, o (b) una preposición que lo exige.' },
          { tipo: 'tabla', encabezados: ['Fuente', 'Ejemplo', 'Por qué es Akkusativ'], filas: [
            ['Verbo', { de: 'Ich kaufe einen Tisch.' }, 'kaufen → wen/was'],
            ['für / ohne / durch / gegen / um', { de: 'Das ist für den Lehrer.' }, 'estas preposiciones siempre'],
            ['in + wohin?', { de: 'Kaan geht in die Mensa.' }, 'hay movimiento hacia un lugar']
          ]},
          { tipo: 'aviso', icono: 'idea', texto: '[LIBRO] "Er fährt in die Uni" y "Kaan geht in die Mensa" (p. 54) usan in + Akkusativ porque contestan Wohin? (¿adónde?). Con die no se nota el cambio; con der sí: in den Park.' }
        ]
      },

      /* ---------------------------------------------- 7 */
      {
        n: 7, color: 'indigo', icono: 'repetir', titulo: 'El orden puede cambiar, el caso no', etiqueta: 'EXTRA',
        bloques: [
          { tipo: 'frase-casos', items: [
            { partes: [{ t: 'Der Mann', rol: 'nom', q: 'wer?' }, { t: 'sieht', rol: 'verbo' }, { t: 'den Hund', rol: 'akk', q: 'wen?' }], es: 'El hombre ve al perro.' },
            { partes: [{ t: 'Den Hund', rol: 'akk', q: 'wen?' }, { t: 'sieht', rol: 'verbo' }, { t: 'der Mann', rol: 'nom', q: 'wer?' }], es: 'Al perro lo ve el hombre. (¡mismo significado!)' }
          ]},
          { tipo: 'texto', texto: '[EXTRA] El verbo siempre queda en la posición 2. Lo que va antes del verbo puede ser el sujeto o el objeto (si quieres destacarlo). Lo que te dice quién es quién es el artículo: der = sujeto, den = objeto.' },
          { tipo: 'aviso', icono: 'alerta', texto: '[EXTRA] Esto funciona claro con el masculino (der / den). Con die y das la frase invertida es ambigua en la lengua hablada; el contexto decide. Por ahora, practica con masculinos.' }
        ]
      },

      /* ---------------------------------------------- 8 */
      {
        n: 8, color: 'lima', icono: 'alerta', titulo: 'Errores típicos de hispanohablantes', etiqueta: 'EXTRA',
        bloques: [
          { tipo: 'tabla', encabezados: ['Mal', 'Bien', 'Por qué'], filas: [
            ['Ich habe der Hund.', 'Ich habe den Hund.', 'haben pide Akkusativ; masculino: der → den'],
            ['Das ist einen Bahnhof.', 'Das ist ein Bahnhof.', 'con sein, Nominativ'],
            ['Ich suche ein Bahnhof.', 'Ich suche einen Bahnhof.', 'suchen pide Akkusativ'],
            ['Ich sehe ich.', 'Ich sehe mich.', 'el pronombre también cambia'],
            ['Du hast ich.', 'Du hast mich.', 'objeto: ich → mich'],
            ['Ich bin einen Student.', 'Ich bin ein Student.', 'sein: dos lados Nominativ'],
            ['Es gibt ein Hund.', 'Es gibt einen Hund.', '"es gibt" pide Akkusativ']
          ]}
        ]
      },

      /* ---------------------------------------------- 9 */
      {
        n: 9, color: 'azul', icono: 'premio', titulo: 'Repaso y mini reto', etiqueta: 'EXTRA',
        bloques: [
          { tipo: 'lista', items: [
            'Wer? → Nominativ (el que hace o es). Wen/Was? → Akkusativ (lo que recibe la acción).',
            'Solo cambia el masculino: der → den, ein → einen, mein → meinen, kein → keinen.',
            'Pronombres: ich → mich, du → dich, er → ihn, wir → uns, ihr → euch.',
            'sein, heißen, bleiben no piden Akkusativ. haben, brauchen, suchen, sehen, kaufen, essen… sí.',
            'in + Wohin? también pide Akkusativ.'
          ]},
          { tipo: 'texto', texto: '[EXTRA] Mini reto. Completa: 1) Das ist ___ Computer. 2) Ich brauche ___ Computer. 3) Ich sehe ___ (él). 4) Es gibt ___ Apfel. 5) Wo ist ___ Handy? (el móvil)' },
          { tipo: 'recuadro', clase: 'dicho', etiqueta: 'EXTRA', titulo: 'Respuestas', bloques: [
            { tipo: 'texto', texto: '1) ein (sein) · 2) einen (brauchen) · 3) ihn · 4) einen (es gibt) · 5) das (Handy, Nominativ).' }
          ]}
        ]
      }
    ]
  }
});
