/* ============================================================
   data/libro-kap5-termine.js — Familie und Termine (p. 57)
   ------------------------------------------------------------
   [LIBRO] = lo que pone la página; [EXTRA] = explicación y ayudas.
   La letra a mano del calendario es difícil de leer: las
   celdas dudosas van marcadas con (?).
   ============================================================ */

DE.registrarLeccion({
  id: 'k5-termine',
  titulo: 'Kap. 5 · Familie und Termine',
  icono: 'calendario',
  grupo: 'Libro · Kapitel 5',
  color: 'naranja',
  resumen: 'El calendario de la familia Dobart: Wann? y Wie lange?, am / um / von … bis, mein / meine y la pronunciación de la "r".',
  vista: 'infografia',

  datos: {
    titulo: 'Familie und Termine',
    subtitulo: 'Calendario, familia y la "r"',
    cinta: 'Netzwerk neu A1 · p. 57',
    resumen: 'Meta: hablar de citas y horarios (Termine) y de la familia. Aquí aplicas la hora de la p. 56 en situaciones reales.',

    tarjetas: [
      {
        n: 1, color: 'naranja', icono: 'calendario', titulo: 'El calendario de los Dobart (7a)', etiqueta: 'LIBRO',
        bloques: [
          { tipo: 'texto', texto: '[LIBRO] 7a pide completar cinco frases mirando el calendario de la familia: Florian, Lena, Hannes y Mara. [EXTRA] La letra es a mano; marqué con (?) lo que no se lee bien.' },
          { tipo: 'tabla', encabezados: ['Día', 'Florian', 'Lena', 'Hannes', 'Mara'], filas: [
            ['Fr 2', '9:00 Dr. Schwarz', 'Mathe-Test!!', '17:20 Friseur', 'Arbeit 9:00–17:00'],
            ['Sa 3', '14:00 Spiel', '14:00 Geburtstag (?)', 'Mutter!!!', 'Arbeit 7:00–14:00'],
            ['So 4', '11:30 Onkel (?) besuchen', 'Onkel (?)', 'Hamburg', 'Arbeit 7:00–14:00'],
            ['Mo 5', '16:45 Training', '17:00 Geige', 'Hamburg', '—'],
            ['Di 6', '16:30 Trompete', 'Englisch-Test!', 'Hamburg', '19:30 Annaliesa (?)']
          ]},
          { tipo: 'recuadro', clase: 'G', etiqueta: 'LIBRO', titulo: 'Wann? / Wie lange?', bloques: [
            { tipo: 'tabla', encabezados: ['Pregunta', 'Respuesta (del libro)'], filas: [
              ['Wann?', 'am Montag, am Vormittag …'],
              ['', 'um drei Uhr, um Viertel nach vier'],
              ['Wie lange?', 'von Sonntag bis Dienstag'],
              ['', 'von 9 bis 17 Uhr']
            ]}
          ]},
          { tipo: 'aviso', icono: 'idea', texto: '[EXTRA] Regla corta: DÍA o momento del día → am (am Montag, am Vormittag). HORA → um (um drei Uhr). DURACIÓN → von … bis.' },
          { tipo: 'ejemplos', items: [
            { de: 'Hannes ist von Sonntag bis Dienstag in Hamburg.', es: '[LIBRO] El ejemplo resuelto de 7a (frase 1).' }
          ]}
        ]
      },
      {
        n: 2, color: 'turquesa', icono: 'pregunta', titulo: 'Las frases 2–5 de 7a: posibles respuestas', etiqueta: 'EXTRA',
        bloques: [
          { tipo: 'texto', texto: '[EXTRA] Según el calendario (con la letra dudosa, ojo). Escribe tu versión primero y compárala:' },
          { tipo: 'tabla', encabezados: ['Frase del libro', 'Una respuesta posible'], filas: [
            ['2. Mara arbeitet …', { de: 'am Freitag von neun bis siebzehn Uhr' }],
            ['3. Florian hat … Spiel.', { de: 'am Samstag um vierzehn Uhr' }],
            ['4. Lena hat … Geigenunterricht.', { de: 'am Montag um siebzehn Uhr' }],
            ['5. Mara trifft … Annaliesa.', { de: 'am Dienstag um neunzehn Uhr dreißig' }]
          ]},
          { tipo: 'aviso', icono: 'idea', texto: '[EXTRA] En la vida real dirías la hora de calle: "um halb acht" (19:30) y "um fünf" (17:00). La oficial (siebzehn Uhr) la oyes en avisos, trenes y agendas.' },
          { tipo: 'reloj-galeria', titulo: 'Las horas del calendario', items: [
            { h: 9, m: 0, de: 'neun Uhr' }, { h: 14, m: 0, de: 'zwei Uhr' }, { h: 16, m: 45, de: 'Viertel vor fünf' }, { h: 16, m: 30, de: 'halb fünf' }, { h: 17, m: 20, de: 'zwanzig nach fünf' }, { h: 19, m: 30, de: 'halb acht' }
          ]}
        ]
      },
      {
        n: 3, color: 'morado', icono: 'audio', titulo: 'La conversación 7b (audio 1.77)', etiqueta: 'LIBRO',
        bloques: [
          { tipo: 'texto', texto: '[LIBRO] Escuchas una llamada y marcas richtig o falsch estas cuatro frases. No tengo el audio, así que no pongo las respuestas: escúchalo en el libro (1.77) y verifica.' },
          { tipo: 'lista', items: [
            { de: 'Mara Dobart telefoniert mit der Musikschule.', es: 'Mara Dobart habla por teléfono con la escuela de música.' },
            { de: 'Die Tochter Lena ist am Montag bis 19:00 Uhr in der Schule.', es: 'La hija Lena está el lunes hasta las 19:00 en el colegio.' },
            { de: 'Der Sohn Florian kommt am Dienstag zum Trompetenunterricht.', es: 'El hijo Florian viene el martes a la clase de trompeta.' },
            { de: 'Florian ist krank und bleibt zu Hause.', es: 'Florian está enfermo y se queda en casa.' }
          ]},
          { tipo: 'aviso', icono: 'idea', texto: '[LIBRO] Después completas con la familia: die Eltern → der Vater / die Mutter; die Kinder → (escribes tú quién es hijo e hija).' },
          { tipo: 'aviso', icono: 'idea', texto: '[EXTRA] Pista: la frase 2 con "bis 19:00" suena en el audio como "bis neunzehn Uhr" (oficial). Mira el calendario: ¿tiene Lena algo el lunes a las 17:00?' }
        ]
      },
      {
        n: 4, color: 'verde', icono: 'personas', titulo: 'Mein, meine: tu familia (8a)', etiqueta: 'LIBRO',
        bloques: [
          { tipo: 'recuadro', clase: 'G', etiqueta: 'LIBRO', titulo: 'Possessivartikel: mein, meine', bloques: [
            { tipo: 'tabla', encabezados: ['', 'Nominativ', 'Akkusativ'], filas: [
              ['der', { de: 'mein Sohn' }, { de: 'meinen Sohn' }],
              ['das', { de: 'mein Kind' }, { de: 'mein Kind' }],
              ['die', { de: 'meine Tochter' }, { de: 'meine Tochter' }],
              ['die (plural)', { de: 'meine Kinder' }, { de: 'meine Kinder' }]
            ]}
          ]},
          { tipo: 'texto', texto: '[EXTRA] Analogía: mein se comporta igual que ein/kein. Si sabes "ein Sohn → einen Sohn", entonces "mein Sohn → meinen Sohn". Solo cambia el masculino en Akkusativ.' },
          { tipo: 'lectura', modo: 'texto', etiqueta: 'LIBRO', titulo: 'Mara Dobart beschreibt ihre Familie (8a)', lineas: [
            { de: 'Ich bin Ärztin und habe zwei Kinder. Meine Kinder gehen hier in Frankfurt in die Schule.', es: 'Soy médica y tengo dos hijos. Mis hijos van aquí, en Fráncfort, al colegio.' },
            { de: 'Mein Sohn Florian ist 12, meine Tochter Lena ist 14. Mein Mann heißt Hannes. Er ist Techniker.', es: 'Mi hijo Florian tiene 12, mi hija Lena 14. Mi marido se llama Hannes. Es técnico.' },
            { de: 'Am Wochenende besuche ich oft meinen Bruder. Er ist verheiratet und wohnt auch in Frankfurt.', es: 'El fin de semana visito a menudo a mi hermano. Está casado y también vive en Fráncfort.' },
            { de: 'Meine Schwester sehe ich leider nicht so oft. Sie ist ledig und wohnt in Kiel.', es: 'A mi hermana por desgracia no la veo tanto. Es soltera y vive en Kiel.' }
          ], glosario: [
            { de: 'die Ärztin', es: 'la médica' }, { de: 'der Techniker', es: 'el técnico' }, { de: 'verheiratet', es: 'casado/a' }, { de: 'ledig', es: 'soltero/a' }
          ]},
          { tipo: 'aviso', icono: 'alerta', texto: '[EXTRA] Los huecos del libro: Mein (Sohn) · Meine (Tochter) · Mein (Mann) · meinen (Bruder, Akkusativ masculino) · Meine (Schwester, Akkusativ femenino). Lo armé con la tabla; compruébalo con tu libro.' },
          { tipo: 'aviso', icono: 'idea', texto: '[LIBRO] 8b: escribe un texto como el de 8a sobre tu familia (real o inventada).' }
        ]
      },
      {
        n: 5, color: 'rosa', icono: 'audio', titulo: 'Oír la "r" (ejercicio 9)', etiqueta: 'LIBRO',
        bloques: [
          { tipo: 'texto', texto: '[LIBRO] Marcas si oyes una "r" o una "a" al final de cada sílaba. Estas son mis respuestas con la regla del libro; confírmalas con el audio (1.78):' },
          { tipo: 'tabla', encabezados: ['Palabra', 'Oyes', 'Suena'], filas: [
            [{ de: 'hören' }, 'r', 'HOE-ren'], [{ de: 'Vater' }, 'a', 'FAA-ta'], [{ de: 'treffen' }, 'r', 'TRE-fen'],
            [{ de: 'Schwester' }, 'a', 'SHVES-ta'], [{ de: 'Trompete' }, 'r', 'trom-PEE-te'], [{ de: 'Tochter' }, 'a', 'TOJ-ta'],
            [{ de: 'krank' }, 'r', 'KRANK'], [{ de: 'Uhr' }, 'a', 'UUA'], [{ de: 'Büro' }, 'r', 'biu-ROO'], [{ de: 'Computer' }, 'a', 'kom-PIU-ta']
          ]},
          { tipo: 'recuadro', clase: '!', etiqueta: 'EXTRA', titulo: 'La regla', bloques: [
            { tipo: 'texto', texto: 'La "r" o "er" al FINAL de una palabra o sílaba suena como una "a" corta (Vater = "FAA-ta"). La "r" al principio de sílaba, antes de una vocal, sí se pronuncia (hören, Büro, Trompete).' },
            { tipo: 'texto', texto: 'Analogía: en inglés británico "teacher" termina en "ə". En español, di una "a" muy relajada, sin vibrar la lengua.' }
          ]},
          { tipo: 'aviso', icono: 'idea', texto: '[EXTRA] Por eso "Uhr" suena casi "uua", y el sufijo -er (Lehrer, Computer, Schwester) termina en "a". Es uno de los sonidos que más delatan a un hispanohablante: practícalo con este bloque.' }
        ]
      }
    ]
  }
});
