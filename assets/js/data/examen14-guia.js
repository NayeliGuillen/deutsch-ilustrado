/* ============================================================
   data/examen14-guia.js — Guía del examen del 14 dic
   ------------------------------------------------------------
   Cubre las clases del 16 nov al 7 dic y el libro Kapitel 3–6:
   la regla mínima de cada tema, las trampas que salieron en
   clase y a qué entrenador ir después.
   ============================================================ */

DE.registrarLeccion({
  id: 'ex14-guia',
  titulo: 'Guía del examen (14 dic)',
  icono: 'diana',
  grupo: 'Examen 14 dic',
  color: 'rojo',
  resumen: 'Todo lo que entra: comida y Akkusativ, gern, posición 2, hora, am/um, posesivos, modales, separables y fechas, con las trampas de clase.',
  vista: 'infografia',

  datos: {
    titulo: 'Examen 14 dic',
    subtitulo: 'clases 16 nov – 7 dic · Kapitel 3 a 6',
    cinta: 'oral + escrito · el mismo día',
    resumen: 'Lee cada tarjeta una vez (2 minutos cada una) y pasa a los entrenadores de esta sección. Al final, haz el simulacro hasta sacar 90 % o más.',

    tarjetas: [
      {
        n: 1, color: 'rojo', icono: 'info', titulo: 'Cómo es el examen', etiqueta: 'CLASE',
        bloques: [
          { tipo: 'lista', estilo: 'check', items: [
            'Lunes 14 dic, 7:00, con cámara encendida (obligatoria). No hay clase ese día.',
            'Oral: hablas de ti frente a la clase con un texto propio de unas 35 palabras que use todos los temas: comida, tu día, familia, hobbies, cumpleaños. Dilo con fluidez, sin leer.',
            'Escrito: en Google Forms, después de los orales. Es largo: lleva tiempo.',
            'Además: la tarea 1 y la ficha de la clase del 7 dic se entregan hasta el 14.'
          ] },
          { tipo: 'aviso', icono: 'idea', texto: 'Prepara el oral en "Examen oral: tu texto" y el escrito con el "Simulacro escrito".' }
        ]
      },
      {
        n: 2, color: 'naranja', icono: 'comida', titulo: 'Comida y Akkusativ (16 nov)', etiqueta: 'KAP. 4',
        bloques: [
          { tipo: 'tabla', encabezados: ['', 'der', 'die', 'das', 'plural'], filas: [
            ['Nominativ', 'der / ein / kein', 'die / eine / keine', 'das / ein / kein', 'die / – / keine'],
            ['Akkusativ', 'den / einen / keinen', 'die / eine / keine', 'das / ein / kein', 'die / – / keine']
          ] },
          { tipo: 'texto', texto: 'Solo cambia el masculino (+n). Verbos con Akkusativ: haben, brauchen, kaufen, essen, trinken, machen, kochen, nehmen, möchten, mögen.' },
          { tipo: 'ejemplos', items: [
            { de: 'Wir haben keinen Käse mehr.', es: 'Ya no tenemos queso.' },
            { de: 'Der Kaffee schmeckt gut.', es: 'El café está rico. (sujeto → Nominativ)' },
            { de: 'Die Würstchen schmecken gut.', es: 'Las salchichas están ricas. (plural → schmecken)' }
          ] },
          { tipo: 'aviso', icono: 'alerta', texto: 'Trampas de clase: "das Kaffee" (es der), "keine Käse" (keinen), "Möchtest ihr" (möchtet), "Wir kochen Frühstück" (machen).' }
        ]
      },
      {
        n: 3, color: 'rosa', icono: 'corazon', titulo: 'möchten · mögen · gern', etiqueta: 'KAP. 4 + 6',
        bloques: [
          { tipo: 'tabla', encabezados: ['', 'Uso', 'Ejemplo'], filas: [
            ['möchten', 'quisiera (ahora)', { de: 'Ich möchte einen Kaffee.' }],
            ['mögen', 'me gusta (una cosa)', { de: 'Ich mag Schokolade.' }],
            ['verbo + gern', 'me gusta hacerlo', { de: 'Ich spiele gern Fußball.' }]
          ] },
          { tipo: 'texto', texto: 'Pregunta con du: verbo primero con -st + du gern + resto. Spielst du gern Fußball? · Wanderst du gern? · Fährst du gern Fahrrad? · Gehst du gern ins Café?' },
          { tipo: 'texto', texto: 'No: Nein, ich spiele nicht gern Fußball. · Sí contra pregunta negativa: Doch!' }
        ]
      },
      {
        n: 4, color: 'azul', icono: 'orden', titulo: 'El verbo en posición 2 (23 nov)', etiqueta: 'KAP. 5',
        bloques: [
          { tipo: 'ejemplos', items: [
            { de: 'Kaan schläft am Sonntag lange.', es: 'sujeto + verbo' },
            { de: 'Am Sonntag schläft Kaan lange.', es: 'día + verbo + sujeto' },
            { de: 'Dann duscht er.', es: 'dann + verbo + sujeto' }
          ] },
          { tipo: 'texto', texto: 'Siempre: morgens, abends, montags (minúscula, sin am). Una vez: am Morgen, am Abend, am Montag. "Am morgens" está mal.' },
          { tipo: 'texto', texto: 'Cambian la vocal con du y er: schlafen → schläft, fahren → fährt, essen → isst, treffen → trifft, lesen → liest, sehen → sieht.' }
        ]
      },
      {
        n: 5, color: 'turquesa', icono: 'reloj', titulo: 'La hora', etiqueta: 'KAP. 5',
        bloques: [
          { tipo: 'tabla', encabezados: ['Hora', 'Coloquial', 'Oficial'], filas: [
            ['7:30', { de: 'halb acht' }, 'sieben Uhr dreißig'],
            ['16:45', { de: 'Viertel vor fünf' }, 'sechzehn Uhr fünfundvierzig'],
            ['20:15', { de: 'Viertel nach acht' }, 'zwanzig Uhr fünfzehn'],
            ['13:10', { de: 'zehn nach eins' }, 'dreizehn Uhr zehn']
          ] },
          { tipo: 'aviso', icono: 'alerta', texto: 'halb acht = 7:30 (no 8:30). Uhr = la hora del reloj; Stunden = duración (Der Kurs dauert zwei Stunden).' }
        ]
      },
      {
        n: 6, color: 'verde', icono: 'calendario', titulo: 'am · um · von … bis (30 nov)', etiqueta: 'KAP. 5',
        bloques: [
          { tipo: 'lista', items: [
            { de: 'am Montag · am Abend', es: 'días y partes del día' },
            { de: 'um drei Uhr', es: 'una hora exacta' },
            { de: 'von neun bis siebzehn Uhr', es: 'cuánto tiempo (Wie lange?)' }
          ] },
          { tipo: 'aviso', icono: 'alerta', texto: 'Primero el día, después la hora: am Dienstag um halb acht. Una sola hora → um (von necesita su bis). Los días van con mayúscula.' }
        ]
      },
      {
        n: 7, color: 'morado', icono: 'llave', titulo: 'mein, dein, sein… (30 nov)', etiqueta: 'KAP. 5',
        bloques: [
          { tipo: 'texto', texto: 'El dueño elige la raíz: ich mein · du dein · er/es sein · sie ihr · wir unser · ihr euer · sie ihr · Sie Ihr.' },
          { tipo: 'texto', texto: 'La cosa elige la terminación (como ein): der/das → mein · die/plural → meine · der en Akkusativ → meinen.' },
          { tipo: 'ejemplos', items: [
            { de: 'Mein Sohn ist 12, meine Tochter ist 14.', es: 'Mi hijo tiene 12, mi hija 14.' },
            { de: 'Ich besuche meinen Bruder.', es: 'Visito a mi hermano. (Akkusativ)' },
            { de: 'Lena und ihre Geige.', es: 'Lena y su violín.' }
          ] }
        ]
      },
      {
        n: 8, color: 'indigo', icono: 'llave', titulo: 'Modalverben (30 nov)', etiqueta: 'KAP. 5',
        bloques: [
          { tipo: 'tabla', encabezados: ['', 'können', 'müssen', 'wollen', 'sollen', 'dürfen', 'mögen'], filas: [
            ['ich / er', 'kann', 'muss', 'will', 'soll', 'darf', 'mag'],
            ['du', 'kannst', 'musst', 'willst', 'sollst', 'darfst', 'magst'],
            ['wir / sie', 'können', 'müssen', 'wollen', 'sollen', 'dürfen', 'mögen'],
            ['ihr', 'könnt', 'müsst', 'wollt', 'sollt', 'dürft', 'mögt']
          ] },
          { tipo: 'ejemplos', items: [
            { de: 'Ich kann Fußball spielen.', es: 'modal en 2, infinitivo al final' },
            { de: 'Wir können nicht ins Kino gehen.', es: 'nicht después del modal' },
            { de: 'Kannst du zum Yoga gehen?', es: 'pregunta: modal primero' }
          ] },
          { tipo: 'aviso', icono: 'alerta', texto: 'Trampas: "Mara kann morgen arbeitet" (arbeiten), "er müsst" (er muss; ihr müsst). müssen = obligación; sollen = consejo.' }
        ]
      },
      {
        n: 9, color: 'naranja', icono: 'tijeras', titulo: 'Verbos separables (7 dic)', etiqueta: 'KAP. 6',
        bloques: [
          { tipo: 'ejemplos', items: [
            { de: 'Wir laden Sofia ein.', es: 'einladen: verbo en 2, prefijo al final' },
            { de: 'Der Tag fängt um 10 Uhr an.', es: 'anfangen' },
            { de: 'Wen wollen wir einladen?', es: 'con modal: todo junto al final' }
          ] },
          { tipo: 'texto', texto: 'Los del curso: einladen, abholen, anfangen, mitbringen, mitkommen, mitmachen, anrufen, einsammeln, aufstehen, einkaufen, aufräumen.' }
        ]
      },
      {
        n: 10, color: 'rojo', icono: 'regalo', titulo: 'Fechas y cumpleaños (7 dic)', etiqueta: 'KAP. 6',
        bloques: [
          { tipo: 'texto', texto: 'Ordinal: 1–19 + -ten, desde 20 + -sten. Excepciones: am ersten, am dritten, am siebten, am achten.' },
          { tipo: 'ejemplos', items: [
            { de: 'Wann hast du Geburtstag?', es: '¿Cuándo es tu cumpleaños?' },
            { de: 'Ich habe am fünfzehnten November Geburtstag.', es: 'Mi cumpleaños es el 15 de noviembre.' },
            { de: 'am sechzehnten siebten', es: '16.7. (el punto no se lee)' }
          ] }
        ]
      },
      {
        n: 11, color: 'turquesa', icono: 'ubicacion', titulo: 'Ciudad y direcciones', etiqueta: 'KAP. 3',
        bloques: [
          { tipo: 'texto', texto: 'zum (der/das) · zur (die): zum Bahnhof, zum Kino, zur Post. links · rechts · geradeaus. Nehmen Sie die erste Straße rechts.' },
          { tipo: 'aviso', icono: 'idea', texto: 'Si te falta práctica aquí, usa "Examen: direcciones" de la sección Examen de la semana.' }
        ]
      },
      {
        n: 12, color: 'verde', icono: 'lista', titulo: 'Plan para hoy', etiqueta: 'EXTRA',
        bloques: [
          { tipo: 'lista', estilo: 'check', items: [
            '1. Examen oral: tu texto → escribe y memoriza tus 35–40 palabras.',
            '2. Un entrenador por clase: 16 nov, 23 nov, 30 nov y 7 dic.',
            '3. Simulacro escrito hasta sacar 90 % a la primera.',
            '4. Antes de dormir: di tu texto en voz alta tres veces, sin leer.'
          ] }
        ]
      }
    ]
  }
});
