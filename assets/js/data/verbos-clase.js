/* ============================================================
   data/verbos-clase.js — Sección general "Verbos" (clases nov–dic)
   ------------------------------------------------------------
   Tres láminas generales con lo que se vio en clase:
     · Verbos modales (y möchten)        — 30 nov, Kap. 5
     · Verbos separables en la frase     — 7 dic, Kap. 6
     · Gustos: mögen, möchten, gern      — 16 nov y 7 dic
   y un entrenador común. Los ejercicios fijos salen del banco
   del examen (examen14-banco.js).
   ============================================================ */

(function () {
  'use strict';

  /* ---------- Verbos modales ---------- */
  DE.registrarLeccion({
    id: 'verbos-modales',
    titulo: 'Verbos modales',
    icono: 'llave',
    grupo: 'Verbos',
    color: 'indigo',
    resumen: 'können, müssen, wollen, sollen, dürfen, mögen y möchten: qué significan, cómo se conjugan y dónde va el otro verbo.',
    vista: 'infografia',
    datos: {
      titulo: 'Verbos modales',
      subtitulo: 'el jefe en 2 · el otro verbo al final',
      cinta: 'clase 30 nov · Kapitel 5',
      resumen: 'Un modal dice CÓMO es la acción (puedo, tengo que, quiero…). Se conjuga y va en la posición 2; el verbo principal se va al final en infinitivo.',
      tarjetas: [
        {
          n: 1, color: 'indigo', icono: 'tabla', titulo: 'Significado', etiqueta: 'CLASE',
          bloques: [
            { tipo: 'tabla', encabezados: ['Modal', 'Significa', 'Ejemplo'], filas: [
              ['können', 'poder / saber hacer', { de: 'Ich kann Fußball spielen.' }],
              ['müssen', 'tener que (obligación)', { de: 'Ich muss arbeiten.' }],
              ['wollen', 'querer', { de: 'Ich will schlafen.' }],
              ['sollen', 'deber (consejo)', { de: 'Du sollst Wasser trinken.' }],
              ['dürfen', 'tener permiso', { de: 'Ich darf zur Party gehen.' }],
              ['mögen', 'gustar', { de: 'Ich mag Kaffee.' }],
              ['möchten', 'quisiera (educado)', { de: 'Ich möchte einen Tee.' }]
            ] }
          ]
        },
        {
          n: 2, color: 'naranja', icono: 'tabla', titulo: 'Conjugación', etiqueta: 'CLASE',
          bloques: [
            { tipo: 'tabla', encabezados: ['', 'können', 'müssen', 'wollen', 'sollen', 'dürfen', 'mögen', 'möchten'], filas: [
              ['ich', 'kann', 'muss', 'will', 'soll', 'darf', 'mag', 'möchte'],
              ['du', 'kannst', 'musst', 'willst', 'sollst', 'darfst', 'magst', 'möchtest'],
              ['er/sie/es', 'kann', 'muss', 'will', 'soll', 'darf', 'mag', 'möchte'],
              ['wir', 'können', 'müssen', 'wollen', 'sollen', 'dürfen', 'mögen', 'möchten'],
              ['ihr', 'könnt', 'müsst', 'wollt', 'sollt', 'dürft', 'mögt', 'möchtet'],
              ['sie/Sie', 'können', 'müssen', 'wollen', 'sollen', 'dürfen', 'mögen', 'möchten']
            ] },
            { tipo: 'aviso', icono: 'idea', texto: 'ich = er/sie/es, sin terminación (ich kann, er kann). En singular cambia la vocal (können → kann, müssen → muss, dürfen → darf, mögen → mag, wollen → will). wir y sie/Sie = infinitivo.' }
          ]
        },
        {
          n: 3, color: 'turquesa', icono: 'orden', titulo: 'El paréntesis de la frase', etiqueta: 'CLASE',
          bloques: [
            { tipo: 'tabla', encabezados: ['Posición 1', 'Posición 2 · modal', '…', 'Final · infinitivo'], filas: [
              ['Ich', 'kann', 'Fußball', 'spielen.'],
              ['Morgen', 'muss', 'ich', 'arbeiten.'],
              ['Wir', 'können', 'nicht ins Kino', 'gehen.'],
              ['Kannst', 'du', 'zum Yoga', 'gehen?']
            ] },
            { tipo: 'lista', items: [
              'Afirmación: modal en la posición 2.',
              'Negación: nicht después del modal (Ich kann nicht kommen).',
              'Pregunta sí/no: el modal primero (Wollt ihr kommen?).',
              'Con un separable, el infinitivo va junto al final: Wir wollen Sofia einladen.'
            ] }
          ]
        },
        {
          n: 4, color: 'rojo', icono: 'alerta', titulo: 'Errores de clase', etiqueta: 'CLASE',
          bloques: [
            { tipo: 'tabla', encabezados: ['Se dijo', 'Correcto'], filas: [
              ['Mara kann morgen arbeitet.', { de: 'Mara kann morgen arbeiten.' }],
              ['er müsst', { de: 'er muss · ihr müsst' }],
              ['sollen = una orden', 'müssen = obligación · sollen = consejo'],
              ['Ich kanne schwimmen.', { de: 'Ich kann schwimmen.' }]
            ] }
          ]
        }
      ]
    }
  });

  /* ---------- Verbos separables en la frase ---------- */
  DE.registrarLeccion({
    id: 'verbos-separables-frase',
    titulo: 'Verbos separables en la frase',
    icono: 'tijeras',
    grupo: 'Verbos',
    color: 'naranja',
    resumen: 'einladen, abholen, anfangen, mitbringen…: el prefijo al final, y con modal todo junto. Los verbos del curso.',
    vista: 'infografia',
    datos: {
      titulo: 'Verbos separables',
      subtitulo: 'Wir laden Sofia ein.',
      cinta: 'clase 7 dic · Kapitel 6',
      resumen: 'Tienen prefijo (ein-, ab-, an-, mit-, auf-). En presente se separan: el verbo conjugado en la posición 2 y el prefijo al final de la frase.',
      tarjetas: [
        {
          n: 1, color: 'naranja', icono: 'tijeras', titulo: 'Se separan', etiqueta: 'CLASE',
          bloques: [
            { tipo: 'tabla', encabezados: ['Posición 1', 'Posición 2 · verbo', 'Resto', 'Final · prefijo'], filas: [
              ['Wir', 'laden', 'Sofia', 'ein.'],
              ['Sie', 'holen', 'Sofia', 'ab.'],
              ['Der Tag', 'fängt', 'um 10 Uhr', 'an.'],
              ['Getränke', 'bringen', 'wir', 'mit.'],
              ['Ich', 'stehe', 'um sechs Uhr', 'auf.']
            ] },
            { tipo: 'aviso', icono: 'idea', texto: 'Se conjuga solo el verbo: ich lade … ein, du lädst … ein, er lädt … ein. El prefijo no cambia nunca.' }
          ]
        },
        {
          n: 2, color: 'indigo', icono: 'llave', titulo: 'Con modal: todo junto al final', etiqueta: 'CLASE',
          bloques: [
            { tipo: 'ejemplos', items: [
              { de: 'Wen wollen wir einladen?', es: '¿A quién queremos invitar?' },
              { de: 'Wir wollen Sofia abholen.', es: 'Queremos pasar a buscar a Sofia.' },
              { de: 'Kann ich etwas mitbringen?', es: '¿Puedo llevar algo?' },
              { de: 'Hoffentlich könnt ihr alle mitkommen!', es: '¡Ojalá puedan venir todos!' }
            ] },
            { tipo: 'aviso', icono: 'idea', texto: 'El truco de la profe: cuando llega el jefe (el modal), él trabaja en la posición 2 y el otro verbo se va al final, sin conjugar y sin separarse.' }
          ]
        },
        {
          n: 3, color: 'verde', icono: 'lista', titulo: 'Los separables del curso', etiqueta: 'CLASE',
          bloques: [
            { tipo: 'tabla', encabezados: ['Infinitivo', 'Significa', 'Con er'], filas: [
              [{ de: 'einladen' }, 'invitar', 'er lädt … ein'],
              [{ de: 'abholen' }, 'pasar a buscar', 'er holt … ab'],
              [{ de: 'anfangen' }, 'empezar', 'er fängt … an'],
              [{ de: 'mitbringen' }, 'traer, llevar', 'er bringt … mit'],
              [{ de: 'mitkommen' }, 'venir también', 'er kommt … mit'],
              [{ de: 'mitmachen' }, 'participar', 'er macht … mit'],
              [{ de: 'anrufen' }, 'llamar por teléfono', 'er ruft … an'],
              [{ de: 'einsammeln' }, 'juntar (dinero)', 'er sammelt … ein'],
              [{ de: 'aufstehen' }, 'levantarse', 'er steht … auf'],
              [{ de: 'einkaufen' }, 'hacer las compras', 'er kauft … ein'],
              [{ de: 'aufräumen' }, 'ordenar', 'er räumt … auf']
            ] },
            { tipo: 'aviso', icono: 'info', texto: 'Separables vs. inseparables (be-, ver-, ge-…: besuchen, verstehen) en "Verbos con prefijo" (Gramática esencial).' }
          ]
        }
      ]
    }
  });

  /* ---------- Gustos: mögen, möchten, gern ---------- */
  DE.registrarLeccion({
    id: 'verbos-gustos',
    titulo: 'Gustos: mögen, möchten y gern',
    icono: 'corazon',
    grupo: 'Verbos',
    color: 'rosa',
    resumen: 'Ich mag… / Ich möchte… / Ich spiele gern…, lieber y am liebsten, preguntar con du y responder con doch.',
    vista: 'infografia',
    datos: {
      titulo: 'Gustos',
      subtitulo: 'mögen · möchten · gern',
      cinta: 'clases 16 nov y 7 dic',
      resumen: 'Tres formas de hablar de lo que te gusta: una cosa (mögen), algo que quieres ahora (möchten) o una actividad (verbo + gern).',
      tarjetas: [
        {
          n: 1, color: 'rosa', icono: 'corazon', titulo: '¿Cuál uso?', etiqueta: 'CLASE',
          bloques: [
            { tipo: 'tabla', encabezados: ['', 'Uso', 'Ejemplo'], filas: [
              ['mögen', 'me gusta una cosa o persona (siempre)', { de: 'Ich mag Schokolade.' }],
              ['möchten', 'quisiera, ahora (pedir, ofrecer)', { de: 'Ich möchte einen Kaffee.' }],
              ['verbo + gern', 'me gusta HACER algo', { de: 'Ich trinke gern Tee.' }]
            ] },
            { tipo: 'aviso', icono: 'idea', texto: 'En el libro: "Der Mann möchte ein …" (lo que pide ahora) · "Die Frau trinkt gern …" (lo que le gusta siempre).' }
          ]
        },
        {
          n: 2, color: 'verde', icono: 'pregunta', titulo: 'Preguntar con du (7 dic)', etiqueta: 'CLASE',
          bloques: [
            { tipo: 'texto', texto: 'Busca el verbo de la actividad, ponlo primero con -st, después du gern, y al final el resto tal cual. Verbos en -ern: solo se quita la -n.' },
            { tipo: 'tabla', encabezados: ['Actividad', 'Pregunta', 'Sí / No'], filas: [
              ['Fußball spielen', { de: 'Spielst du gern Fußball?' }, 'Ja, ich spiele gern Fußball. / Nein, ich spiele nicht gern Fußball.'],
              ['wandern', { de: 'Wanderst du gern?' }, 'Ja, ich wandere gern.'],
              ['Fahrrad fahren', { de: 'Fährst du gern Fahrrad?' }, 'Ja, ich fahre gern Fahrrad.'],
              ['ins Café gehen', { de: 'Gehst du gern ins Café?' }, 'Nein, ich gehe nicht gern ins Café.'],
              ['einen Film sehen', { de: 'Siehst du gern Filme?' }, 'Ja, ich sehe gern Filme.']
            ] }
          ]
        },
        {
          n: 3, color: 'naranja', icono: 'grafico', titulo: 'gern → lieber → am liebsten', etiqueta: 'CLASE',
          bloques: [
            { tipo: 'ejemplos', items: [
              { de: 'Ich trinke gern Tee, lieber Kaffee, aber am liebsten Wasser.', es: 'Me gusta el té, prefiero el café, pero lo que más me gusta es el agua.' },
              { de: 'Ich esse nicht gern Fisch. Ich nehme lieber das Steak.', es: 'No me gusta el pescado. Prefiero el bistec.' }
            ] }
          ]
        },
        {
          n: 4, color: 'azul', icono: 'mensaje', titulo: 'Doch: "¡sí!" contra un no', etiqueta: 'CLASE',
          bloques: [
            { tipo: 'ejemplos', items: [
              { de: 'Du magst keine Schokolade? – Doch!', es: '¿No te gusta el chocolate? – ¡Claro que sí!' },
              { de: 'Du magst keine Schokolade? – Nein.', es: '– Correcto, no me gusta.' }
            ] },
            { tipo: 'aviso', icono: 'idea', texto: 'gern = gerne: es lo mismo; gerne suena un poco más suave.' }
          ]
        }
      ]
    }
  });

  /* ---------- Entrenador común ---------- */
  DE.registrarLeccion({
    id: 'entrena-verbos-clase',
    titulo: 'Entrenamiento: modales, separables y gustos',
    icono: 'jugar',
    grupo: 'Verbos',
    color: 'indigo',
    resumen: 'Conjugación de modales, infinitivo al final, separables (también con modal), mögen/möchten/gern y preguntas con du.',
    vista: 'entrenador',
    datos: {
      intro: 'Cada nivel mezcla ejercicios nuevos en cada intento. Se supera con 90 % o más.',
      niveles: [
        { id: 'n1', dificultad: 'Fácil', titulo: 'Modales: formas', descripcion: 'kann, musst, wollt, darf…',
          auto: { tipo: 'mixto', n: 12, mezcla: [{ tipo: 'modal-forma', n: 8 }, { tipo: 'modal-verbo', n: 4 }] }, ejercicios: [] },
        { id: 'n2', dificultad: 'Medio', titulo: 'Modales en la frase', descripcion: 'Significado, nicht, preguntas e infinitivo al final.',
          auto: { tipo: 'mixto', n: 13, mezcla: [{ tipo: 'ex14-banco', n: 9, temas: ['modales'] }, { tipo: 'modal-orden', n: 4 }] }, ejercicios: [] },
        { id: 'n3', dificultad: 'Medio', titulo: 'Separables', descripcion: 'Prefijo al final; con modal, junto.',
          auto: { tipo: 'ex14-banco', n: 14, temas: ['separables'] }, ejercicios: [] },
        { id: 'n4', dificultad: 'Medio', titulo: 'Gustos', descripcion: 'mögen, möchten, gern y preguntas con du.',
          auto: { tipo: 'ex14-banco', n: 14, temas: ['gustos', 'gernDu'] }, ejercicios: [] },
        { id: 'n5', dificultad: 'Difícil', titulo: 'Todo mezclado', descripcion: 'Sin pistas.',
          auto: { tipo: 'mixto', n: 22, mezcla: [{ tipo: 'ex14-banco', n: 16, temas: ['modales', 'separables', 'gustos', 'gernDu'] }, { tipo: 'modal-escribir', n: 3 }, { tipo: 'modal-forma', n: 3 }] }, ejercicios: [] }
      ]
    }
  });
})();
