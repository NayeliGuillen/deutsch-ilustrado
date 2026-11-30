/* ============================================================
   data/libro-kap5-hora.js — La hora a fondo (Kapitel 5, p. 56)
   ------------------------------------------------------------
   Amplía la tarjeta "Wie spät ist es?" de k5-libro.
   [LIBRO]  = lo que pone la página 56 (ejercicios 4, 5 y 6)
   [EXTRA]  = explicación, trucos y variantes añadidas.
   ============================================================ */

DE.registrarLeccion({
  id: 'k5-hora',
  titulo: 'Kap. 5 · La hora a fondo',
  icono: 'reloj',
  grupo: 'Libro · Kapitel 5',
  color: 'turquesa',
  resumen: 'Decir y entender la hora: el reloj completo, la trampa de halb, oficial y de calle, preguntar, um/gegen/ab/bis, errores típicos y pronunciación.',
  vista: 'infografia',

  datos: {
    titulo: 'Die Uhrzeit',
    subtitulo: 'La hora, paso a paso',
    cinta: 'Netzwerk neu A1 · p. 56 ampliada',
    resumen: 'Meta del capítulo: entender y decir la hora. La idea clave: el alemán cuenta hacia la hora SIGUIENTE cuando pasa de la media. Con el reloj en la mano, las doce posiciones de la aguja larga te dan todas las frases.',

    tarjetas: [

      /* ------------------------------------------------ 1 */
      {
        n: 1, color: 'turquesa', icono: 'reloj', titulo: 'El reloj completo: las 12 posiciones', etiqueta: 'LIBRO',
        bloques: [
          { tipo: 'texto', texto: '[LIBRO] En 5a el libro rodea un reloj con las 7:00 con estas etiquetas: sieben · kurz vor sieben · kurz nach sieben · zehn nach sieben · Viertel nach sieben · zwanzig nach sieben · fünf vor halb acht · halb acht · fünf nach halb acht · Viertel vor acht.' },
          { tipo: 'texto', texto: '[EXTRA] Aquí está el reloj entero, con la aguja larga en cada número y el ejemplo de las siete a las ocho. Léelo en voz alta con el audio:' },
          { tipo: 'reloj-zonas' },
          { tipo: 'tabla', encabezados: ['Aguja larga', 'Minutos', 'Se dice', 'Entre 7 y 8'], filas: [
            ['12', ':00', '… Uhr', { de: 'sieben Uhr' }],
            ['1', ':05', 'fünf nach', { de: 'fünf nach sieben' }],
            ['2', ':10', 'zehn nach', { de: 'zehn nach sieben' }],
            ['3', ':15', 'Viertel nach', { de: 'Viertel nach sieben' }],
            ['4', ':20', 'zwanzig nach', { de: 'zwanzig nach sieben' }],
            ['5', ':25', 'fünf vor halb', { de: 'fünf vor halb acht' }],
            ['6', ':30', 'halb', { de: 'halb acht' }],
            ['7', ':35', 'fünf nach halb', { de: 'fünf nach halb acht' }],
            ['8', ':40', 'zwanzig vor', { de: 'zwanzig vor acht' }],
            ['9', ':45', 'Viertel vor', { de: 'Viertel vor acht' }],
            ['10', ':50', 'zehn vor', { de: 'zehn vor acht' }],
            ['11', ':55', 'fünf vor', { de: 'fünf vor acht' }]
          ]},
          { tipo: 'aviso', icono: 'idea', texto: '[EXTRA] De esta tabla, el libro nombra en 5a las filas 12, 2, 3, 4, 5, 6, 7 y 9. Las demás (fünf nach, zwanzig vor, zehn vor, fünf vor) siguen el mismo patrón y son las que te saldrán en cualquier conversación real.' },
          { tipo: 'aviso', icono: 'idea', texto: '[EXTRA] Las 7:20 y las 7:40 tienen dos formas, y las dos son normales: zwanzig nach sieben = zehn vor halb acht, y zwanzig vor acht = zehn nach halb acht. Aprende primero la corta (con nach/vor).' }
        ]
      },

      /* ------------------------------------------------ PARTES */
      {
        n: 2, color: 'turquesa', icono: 'reloj', titulo: 'Las partes del reloj', etiqueta: 'EXTRA',
        bloques: [
          { tipo: 'texto', texto: '[EXTRA] Analogía: en alemán las palabras se pegan como piezas de Lego. Zeiger viene de zeigen (señalar): es "el que señala". Stunde (hora) + Zeiger = Stundenzeiger, "señalador de horas"; igual que en español sacacorchos = saca + corchos. Con ese truco ya sabes decir tres palabras de golpe.' },
          { tipo: 'reloj-partes' },
          { tipo: 'recuadro', clase: 'dicho', etiqueta: 'EXTRA', titulo: 'Como se dice en la vida real', bloques: [
            { tipo: 'ejemplos', items: [
              { de: 'der kleine Zeiger / der große Zeiger', es: 'la aguja pequeña (horas) / la aguja grande (minutos). Lo normal en una charla.' },
              { de: 'Der Stundenzeiger steht auf der Sieben.', es: 'La aguja de las horas está en el siete. (stehen auf = estar en)' },
              { de: 'Der große Zeiger steht auf der Sechs: es ist halb.', es: 'La aguja grande está en el seis: es la media.' }
            ]}
          ]},
          { tipo: 'tabla', encabezados: ['Otros relojes', 'Significa'], filas: [
            [{ de: 'die Armbanduhr' }, 'el reloj de pulsera (Arm + Band + Uhr)'],
            [{ de: 'die Wanduhr' }, 'el reloj de pared (Wand = pared)'],
            [{ de: 'der Wecker' }, 'el despertador'],
            [{ de: 'die Digitaluhr' }, 'el reloj digital']
          ]},
          { tipo: 'aviso', icono: 'idea', texto: '[EXTRA] Die Uhr significa dos cosas: el reloj (objeto) y la hora en "drei Uhr". Con der Zeiger no hay confusión: Zeiger es solo la aguja. Estas palabras están también en "Vocabulario: el tiempo" (categoría "Las partes del reloj").' }
        ]
      },

      /* ------------------------------------------------ 2 */
      {
        n: 3, color: 'azul', icono: 'brujula', titulo: 'La regla: tres zonas', etiqueta: 'EXTRA',
        bloques: [
          { tipo: 'texto', texto: '[EXTRA] Analogía: de las siete a las ocho hay un camino. La hora SIGUIENTE (acht) es la meta. Según dónde estés, hablas de un modo distinto:' },
          { tipo: 'tabla', encabezados: ['Zona', 'Minutos', 'Palabra', 'Nombras…'], filas: [
            ['Acabas de salir', '1–20', 'nach', 'la hora que acaba de pasar (sieben)'],
            ['A medio camino', '25–35', 'halb', 'la SIGUIENTE (acht)'],
            ['Ya casi llegas', '40–59', 'vor', 'la SIGUIENTE (acht)']
          ]},
          { tipo: 'ejemplos', items: [
            { de: 'Es ist zehn nach sieben.', es: 'Son las siete y diez. (acabas de salir de las siete)' },
            { de: 'Es ist halb acht.', es: 'Son las siete y media. (medio camino hacia las ocho)' },
            { de: 'Es ist zehn vor acht.', es: 'Son las ocho menos diez. (casi llegas a las ocho)' }
          ]},
          { tipo: 'reloj-galeria', titulo: 'Las tres zonas en relojes', items: [
            { h: 7, m: 10, es: 'nach: la 7 acaba de pasar' }, { h: 7, m: 30, es: 'halb: miras hacia las 8' }, { h: 7, m: 50, es: 'vor: ya casi las 8' }
          ]},
          { tipo: 'recuadro', clase: 'dicho', etiqueta: 'EXTRA', titulo: 'Truco con otras lenguas', bloques: [
            { tipo: 'texto', texto: 'Elijo español e inglés porque ambos dan una pista. Español: nach ≈ "y" (las siete y diez) y vor ≈ "menos" (las ocho menos diez). Inglés: nach = past, vor = to (ten past seven, ten to eight). Pero ojo con halb: no es "y media". Mira la tarjeta siguiente.' }
          ]}
        ]
      },

      /* ------------------------------------------------ 3 */
      {
        n: 4, color: 'rojo', icono: 'alerta', titulo: 'La trampa de halb', etiqueta: 'EXTRA',
        bloques: [
          { tipo: 'recuadro', clase: '!', etiqueta: 'EXTRA', titulo: 'halb acht = 7:30, NO 8:30', bloques: [
            { tipo: 'texto', texto: 'En español e inglés cuentas desde la hora que pasó ("las siete y media", "half past seven"). El alemán cuenta hacia la hora que viene: "halb acht" = la mitad del camino HACIA las ocho. Muchos hispanohablantes lo oyen como 8:30 al principio.' },
            { tipo: 'texto', texto: 'Truco de 2 segundos: cuando oigas halb + una hora, resta media hora a esa hora.' }
          ]},
          { tipo: 'reloj-galeria', titulo: 'Misma palabra, horas distintas', items: [
            { h: 7, m: 30, es: 'la aguja corta está pasando el 7' }, { h: 8, m: 30, es: 'la aguja corta está pasando el 8' }, { h: 12, m: 30, es: 'media hora antes de la 1' }
          ]},
          { tipo: 'tabla', encabezados: ['Oyes', 'Piensas', 'Son las…'], filas: [
            [{ de: 'halb eins' }, '1:00 − ½ h', '12:30'],
            [{ de: 'halb zwei' }, '2:00 − ½ h', '1:30'],
            [{ de: 'halb acht' }, '8:00 − ½ h', '7:30'],
            [{ de: 'halb zwölf' }, '12:00 − ½ h', '11:30']
          ]},
          { tipo: 'ejemplos', items: [
            { de: 'Wir treffen uns um halb sieben.', es: 'Nos vemos a las seis y media. (¡no a las siete y media!)' },
            { de: 'Der Film beginnt um halb neun.', es: 'La película empieza a las ocho y media.' }
          ]},
          { tipo: 'aviso', icono: 'alerta', texto: '[EXTRA] En el otro sentido: ¿cómo dices 8:30? Resta nada y suma una hora: halb neun (media hora hacia las nueve). 12:30 = halb eins. 2:30 = halb drei.' },
          { tipo: 'aviso', icono: 'idea', texto: '[EXTRA] "fünf vor halb" y "fünf nach halb" van por el mismo camino: fünf vor halb acht = 7:25 (faltan cinco para la media hacia las ocho); fünf nach halb acht = 7:35.' }
        ]
      },

      /* ------------------------------------------------ LAB */
      {
        n: 5, color: 'rosa', icono: 'idea', titulo: 'Laboratorio: juega con el reloj', etiqueta: 'EXTRA',
        bloques: [
          { tipo: 'texto', texto: '[EXTRA] Mueve la hora y los minutos. Verás el reloj, la hora digital y cómo se dice de calle y en oficial. Comprueba tú misma la regla: sube de :29 a :30 y mira cómo cambia el número que nombra el alemán.' },
          { tipo: 'reloj-lab', h: 7, m: 25 }
        ]
      },

      /* ------------------------------------------------ 4 */
      {
        n: 6, color: 'verde', icono: 'estrella', titulo: 'Minutos sueltos: kurz, gleich, genau, gegen', etiqueta: 'EXTRA',
        bloques: [
          { tipo: 'texto', texto: '[LIBRO] El libro usa "kurz vor sieben" y "kurz nach sieben". [EXTRA] En la vida real casi nadie dice "las siete y veintitrés": se redondea con estas palabras.' },
          { tipo: 'tabla', encabezados: ['Palabra', 'Significa', 'Ejemplo'], filas: [
            [{ de: 'kurz vor' }, 'poco antes de', { de: 'kurz vor sieben (6:58)' }],
            [{ de: 'kurz nach' }, 'poco después de', { de: 'kurz nach sieben (7:02)' }],
            [{ de: 'kurz vor halb' }, 'poco antes de la media', { de: 'kurz vor halb acht (7:28)' }],
            [{ de: 'kurz nach halb' }, 'poco después de la media', { de: 'kurz nach halb acht (7:32)' }],
            [{ de: 'gleich' }, 'ya casi, enseguida', { de: 'Es ist gleich sieben.' }],
            [{ de: 'genau' }, 'exactamente', { de: 'Es ist genau sieben Uhr.' }],
            [{ de: 'Punkt' }, 'en punto, clavado', { de: 'Punkt sieben!' }],
            [{ de: 'gegen' }, 'hacia, sobre (aprox.)', { de: 'Ich komme gegen acht.' }]
          ]},
          { tipo: 'aviso', icono: 'idea', texto: '[EXTRA] "kurz" no dice cuántos minutos: son uno, dos, tres o poquitos más. Si quieres ser exacto, usa la forma oficial (siete Uhr dreiundzwanzig).' }
        ]
      },

      /* ------------------------------------------------ 5 */
      {
        n: 7, color: 'naranja', icono: 'calendario', titulo: 'Oficial: la hora de 0 a 24', etiqueta: 'LIBRO',
        bloques: [
          { tipo: 'recuadro', clase: 'G', etiqueta: 'LIBRO', titulo: 'inoffiziell y offiziell (p. 56)', bloques: [
            { tipo: 'tabla', encabezados: ['', 'Ejemplo: 14:45 Uhr'], filas: [
              ['inoffiziell (hablado)', 'Es ist Viertel vor drei.'],
              ['offiziell (24 h)', 'Es ist vierzehn Uhr fünfundvierzig.'],
              ['Wann? (inoffiziell)', 'Um Viertel vor drei.'],
              ['Wann? (offiziell)', 'Um vierzehn Uhr fünfundvierzig.']
            ]}
          ]},
          { tipo: 'texto', texto: '[LIBRO] 5b: um 13:10 → "um dreizehn Uhr zehn". [EXTRA] Regla: hora (0–24) + Uhr + minutos, y se acabó: no hay nach, vor, halb ni Viertel.' },
          { tipo: 'reloj-galeria', titulo: 'Oficial en relojes (la aguja corta no distingue mañana de tarde)', items: [
            { h: 14, m: 45, de: 'vierzehn Uhr fünfundvierzig', es: 'tarde' }, { h: 19, m: 15, de: 'neunzehn Uhr fünfzehn', es: 'noche' }, { h: 8, m: 5, de: 'acht Uhr fünf', es: 'mañana' }
          ]},
          { tipo: 'tabla', encabezados: ['Cifras', 'Oficial', 'De calle'], filas: [
            ['7:30', { de: 'sieben Uhr dreißig' }, { de: 'halb acht' }],
            ['14:45', { de: 'vierzehn Uhr fünfundvierzig' }, { de: 'Viertel vor drei' }],
            ['19:15', { de: 'neunzehn Uhr fünfzehn' }, { de: 'Viertel nach sieben' }],
            ['21:10', { de: 'einundzwanzig Uhr zehn' }, { de: 'zehn nach neun' }],
            ['0:05', { de: 'null Uhr fünf' }, { de: 'fünf nach zwölf' }],
            ['12:00', { de: 'zwölf Uhr' }, { de: 'zwölf Uhr / Mittag' }]
          ]},
          { tipo: 'aviso', icono: 'idea', texto: '[EXTRA] Para pasar de oficial a calle, desde las 13 resta 12: 15:30 → 3:30 → halb vier. Los minutos se dicen como números normales (fünfundvierzig) y 0:00 es null Uhr (o Mitternacht).' },
          { tipo: 'aviso', icono: 'idea', texto: '[EXTRA] Dónde se usa la oficial: estaciones y aeropuertos, radio y tele, citas médicas, horarios de tiendas (Öffnungszeiten: 9–18 Uhr = von neun bis achtzehn Uhr).' },
          { tipo: 'aviso', icono: 'alerta', texto: '[EXTRA] La una: "Es ist ein Uhr" (con Uhr, ein) pero "Es ist eins" (sin Uhr, eins). Y ojo: 13:00 oficial es dreizehn Uhr, no "ein Uhr".' }
        ]
      },

      /* ------------------------------------------------ 6 */
      {
        n: 8, color: 'morado', icono: 'pregunta', titulo: 'Preguntar la hora y pedir una cita', etiqueta: 'LIBRO',
        bloques: [
          { tipo: 'recuadro', clase: 'frases', etiqueta: 'LIBRO', titulo: 'Wie spät ist es? / Wie viel Uhr ist es?', bloques: [
            { tipo: 'texto', texto: 'Las dos formas sirven. Analogía: "Wie spät" es literalmente "¿qué tan tarde?", y "Wie viel Uhr" es "¿cuánto reloj?". Respuesta: Es ist …' }
          ]},
          { tipo: 'tabla', encabezados: ['Pregunta', 'Quieres saber…', 'Respuesta'], filas: [
            [{ de: 'Wie spät ist es?' }, 'la hora AHORA', { de: 'Es ist halb acht.' }],
            [{ de: 'Wann beginnt der Kurs?' }, 'CUÁNDO pasa algo', { de: 'Um halb acht.' }],
            [{ de: 'Um wie viel Uhr beginnt der Kurs?' }, 'A QUÉ HORA pasa algo', { de: 'Um halb acht.' }],
            [{ de: 'Wie lange dauert der Kurs?' }, 'CUÁNTO dura', { de: 'Zwei Stunden.' }]
          ]},
          { tipo: 'aviso', icono: 'idea', texto: '[LIBRO] 6 pide escribir cinco preguntas con "Wann …?" y responder con "Um …". Modelo: Wann frühstückst du? – Um Viertel nach sieben.' },
          { tipo: 'recuadro', clase: 'dicho', etiqueta: 'EXTRA', titulo: 'En la calle: pedir la hora', bloques: [
            { tipo: 'ejemplos', items: [
              { de: 'Entschuldigung, wie spät ist es?', es: 'Perdone, ¿qué hora es? (a un desconocido: lo normal)' },
              { de: 'Haben Sie die Uhrzeit?', es: '¿Tiene hora? (formal, muy habitual)' },
              { de: 'Weißt du, wie spät es ist?', es: '¿Sabes qué hora es? (informal; frase hecha: aquí el verbo va al final)' },
              { de: 'Es ist kurz vor acht.', es: 'Son casi las ocho. (respuesta natural)' }
            ]}
          ]}
        ]
      },

      /* ------------------------------------------------ 7 */
      {
        n: 9, color: 'indigo', icono: 'mensaje', titulo: 'Palabras para el tiempo: um, gegen, ab, bis, von … bis', etiqueta: 'EXTRA',
        bloques: [
          { tipo: 'tabla', encabezados: ['Palabra', 'Significa', 'Ejemplo'], filas: [
            [{ de: 'um' }, 'a las (hora exacta)', { de: 'Der Film beginnt um acht.' }],
            [{ de: 'gegen' }, 'hacia las (aprox.)', { de: 'Ich komme gegen acht.' }],
            [{ de: 'ab' }, 'a partir de las', { de: 'Ab acht Uhr bin ich zu Hause.' }],
            [{ de: 'bis' }, 'hasta las', { de: 'Ich arbeite bis fünf.' }],
            [{ de: 'von … bis …' }, 'de … a …', { de: 'Der Kurs ist von neun bis zwölf Uhr.' }]
          ]},
          { tipo: 'aviso', icono: 'alerta', texto: '[EXTRA] Para "a las" siempre um: um acht Uhr, um Viertel nach drei. Nunca "in" ni "an" ni "a".' },
          { tipo: 'recuadro', clase: 'frases', etiqueta: 'EXTRA', titulo: 'Puntual, pronto, tarde (útil en el Kap. 5)', bloques: [
            { tipo: 'ejemplos', items: [
              { de: 'Ich bin pünktlich.', es: 'Soy puntual / llego a la hora.' },
              { de: 'Du bist zu früh!', es: '¡Llegas demasiado pronto!' },
              { de: 'Entschuldigung, ich komme zu spät.', es: 'Perdón, llego tarde.' },
              { de: 'Ich bin gleich da.', es: 'Ya casi estoy (llego enseguida).' }
            ]},
            { tipo: 'aviso', icono: 'idea', texto: 'Las metas del capítulo incluyen disculparse por un retraso: "zu spät" es la pieza clave.' }
          ]}
        ]
      },

      /* ------------------------------------------------ 8 */
      {
        n: 10, color: 'rosa', icono: 'calendario', titulo: 'Momentos del día + la hora', etiqueta: 'EXTRA',
        bloques: [
          { tipo: 'texto', texto: '[EXTRA] En la forma de calle no hay "a.m./p.m.": si hace falta, añades el momento del día.' },
          { tipo: 'tabla', encabezados: ['Momento', 'Aprox.', 'Ejemplo'], filas: [
            [{ de: 'morgens' }, '5–9 h', { de: 'um sieben Uhr morgens' }],
            [{ de: 'vormittags' }, '9–12 h', { de: 'um zehn Uhr vormittags' }],
            [{ de: 'mittags' }, '12–14 h', { de: 'um zwölf Uhr mittags' }],
            [{ de: 'nachmittags' }, '14–18 h', { de: 'um drei Uhr nachmittags' }],
            [{ de: 'abends' }, '18–22 h', { de: 'um acht Uhr abends' }],
            [{ de: 'nachts' }, '22–5 h', { de: 'um zwei Uhr nachts' }]
          ]},
          { tipo: 'aviso', icono: 'idea', texto: '[EXTRA] Los tramos son aproximados y cambian según la persona. En el capítulo 4 ya viste estas palabras en el vocabulario de los momentos del día.' },
          { tipo: 'aviso', icono: 'idea', texto: '[EXTRA] morgens, abends… (con -s) suenan a costumbre ("cada mañana"). Con am: Am Morgen duscht Kaan (p. 54) cuenta lo que pasa en esa parte del día.' }
        ]
      },

      /* ------------------------------------------------ 9 */
      {
        n: 11, color: 'turquesa', icono: 'audio', titulo: 'Pronunciación de la hora', etiqueta: 'EXTRA',
        bloques: [
          { tipo: 'texto', texto: '[EXTRA] Escucha cada palabra con el altavoz y repítela. Acentúa la HORA, no el nach/vor (Viertel nach SIEben).' },
          { tipo: 'tabla', encabezados: ['Palabra', 'Suena (fon)', 'Consejo'], filas: [
            [{ de: 'die Uhr' }, 'UUA', 'u larga; la r final casi desaparece'],
            [{ de: 'halb' }, 'JALP', 'h aspirada; b final = p'],
            [{ de: 'das Viertel' }, 'FIR-tel', 'v = f; ie = i larga'],
            [{ de: 'fünf' }, 'FIUNF', 'ü: labios de "u", lengua de "i"'],
            [{ de: 'zwanzig' }, 'TSVAN-tsij', 'z = ts; w = v; -ig = ich suave'],
            [{ de: 'dreißig' }, 'DRAI-sij', 'ei = ai; ß = s sorda'],
            [{ de: 'kurz' }, 'KURTS', 'z final = ts'],
            [{ de: 'nach' }, 'NAAJ', 'ch después de a: j áspera'],
            [{ de: 'vor' }, 'FOA', 'v = f']
          ]}
        ]
      },

      /* ------------------------------------------------ 10 */
      {
        n: 12, color: 'lima', icono: 'alerta', titulo: 'Errores típicos de hispanohablantes', etiqueta: 'EXTRA',
        bloques: [
          { tipo: 'tabla', encabezados: ['Mal', 'Bien', 'Por qué'], filas: [
            ['halb acht = 8:30', 'halb acht = 7:30', 'halb cuenta hacia la hora siguiente'],
            ['Es ist fünf nach drei Uhr', 'Es ist fünf nach drei', 'Uhr solo en punto y en oficial'],
            ['Es ist halb acht Uhr', 'Es ist halb acht', 'con halb, nunca Uhr'],
            ['Es ist eins Uhr', 'Es ist ein Uhr / Es ist eins', 'con Uhr, ein; sin Uhr, eins'],
            ['In acht Uhr / A acht Uhr', 'Um acht Uhr', 'para "a las": um'],
            ['siebzehn Uhr fünf nach', 'siebzehn Uhr fünf', 'no mezcles oficial con nach/vor'],
            ['Wie spät Uhr ist es?', 'Wie spät ist es?', 'es una o la otra, no las dos']
          ]}
        ]
      },

      /* ------------------------------------------------ 11 */
      {
        n: 13, color: 'azul', icono: 'premio', titulo: 'Kurz und klar + mini reto', etiqueta: 'EXTRA',
        bloques: [
          { tipo: 'lista', items: [
            'Aguja larga: hasta 20 → nach · 25–35 → halb · desde 40 → vor.',
            'Con halb y con vor se nombra la hora SIGUIENTE.',
            'halb acht = 7:30 (resta media hora a la hora que oyes).',
            'Oficial: hora + Uhr + minutos (0–24). Calle: nach / vor / halb / Viertel.',
            'A las = um. Aproximadamente = gegen.'
          ]},
          { tipo: 'texto', texto: '[EXTRA] Mini reto. Escribe en alemán (forma de calle): 1) 8:30 · 2) 16:45 · 3) 7:28 · 4) "¿A qué hora empieza la clase?" · 5) "Llego hacia las ocho."' },
          { tipo: 'recuadro', clase: 'dicho', etiqueta: 'EXTRA', titulo: 'Respuestas', bloques: [
            { tipo: 'ejemplos', items: [
              { de: 'halb neun', es: '1) 8:30' },
              { de: 'Viertel vor fünf', es: '2) 16:45' },
              { de: 'kurz vor halb acht', es: '3) 7:28' },
              { de: 'Um wie viel Uhr beginnt der Kurs?', es: '4) también vale: Wann beginnt der Kurs?' },
              { de: 'Ich komme gegen acht.', es: '5) llego hacia las ocho' }
            ]}
          ]}
        ]
      }

    ]
  }
});
