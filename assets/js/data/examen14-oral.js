/* ============================================================
   data/examen14-oral.js — Examen oral: tu texto de ~35 palabras
   ------------------------------------------------------------
   La profe pidió (clase 7 dic) un texto propio sobre ti que use
   todos los temas. Aquí: plantilla, dos modelos, lista de
   control y un entrenador que corrige tu texto.
   ============================================================ */

(function () {
  'use strict';

  DE.registrarLeccion({
    id: 'ex14-oral',
    titulo: 'Examen oral: tu texto',
    icono: 'mensaje',
    grupo: 'Examen 14 dic',
    color: 'rosa',
    resumen: 'Plantilla de 35–40 palabras con todos los temas, dos modelos con audio y la lista de control para decirlo sin leer.',
    vista: 'infografia',

    datos: {
      titulo: 'Examen oral',
      subtitulo: 'hablo de mí · unas 35 palabras',
      cinta: 'todos los temas en un solo texto',
      resumen: 'Escribe tu texto con la plantilla, compruébalo en el entrenador "Examen oral · Practica tu texto" y repítelo en voz alta hasta decirlo sin mirar.',

      tarjetas: [
        {
          n: 1, color: 'rosa', icono: 'lista', titulo: 'La plantilla: una frase por tema', etiqueta: 'CLASE',
          bloques: [
            { tipo: 'tabla', encabezados: ['Tema', 'Frase para completar'], filas: [
              ['Yo', { de: 'Ich heiße … und ich wohne in …' }],
              ['Comida (16 nov)', { de: 'Mein Lieblingsessen ist … / Ich esse gern …' }],
              ['Mi día (23 nov)', { de: 'Morgens trinke ich … Dann fahre ich …' }],
              ['Familia (30 nov)', { de: 'Mein Bruder heißt … Meine Mutter ist …' }],
              ['Puedo / tengo que', { de: 'Ich kann gut … / Ich muss viel …' }],
              ['Hobbies (7 dic)', { de: 'Am Wochenende spiele ich gern …' }],
              ['Cumpleaños', { de: 'Ich habe am … Geburtstag.' }]
            ] },
            { tipo: 'aviso', icono: 'idea', texto: 'Cada frase corta y segura vale más que una larga con errores. Siete frases de 5–6 palabras ≈ 40 palabras.' }
          ]
        },
        {
          n: 2, color: 'azul', icono: 'mensaje', titulo: 'Modelo 1 (≈ 45 palabras)', etiqueta: 'EXTRA',
          bloques: [
            { tipo: 'lectura', titulo: 'Über mich', lineas: [
              { de: 'Ich heiße Ana und ich wohne in Madrid.', es: 'Me llamo Ana y vivo en Madrid.' },
              { de: 'Morgens trinke ich einen Kaffee und esse ein Brötchen.', es: 'En la mañana tomo un café y como un panecito.' },
              { de: 'Dann fahre ich zur Arbeit.', es: 'Después voy al trabajo.' },
              { de: 'Mein Bruder heißt Carlos und meine Mutter ist Ärztin.', es: 'Mi hermano se llama Carlos y mi mamá es médica.' },
              { de: 'Am Wochenende spiele ich gern Fußball.', es: 'Los fines de semana me gusta jugar fútbol.' },
              { de: 'Ich kann gut kochen.', es: 'Sé cocinar bien.' },
              { de: 'Ich habe am fünfzehnten November Geburtstag.', es: 'Mi cumpleaños es el 15 de noviembre.' }
            ] }
          ]
        },
        {
          n: 3, color: 'verde', icono: 'mensaje', titulo: 'Modelo 2 (≈ 45 palabras)', etiqueta: 'EXTRA',
          bloques: [
            { tipo: 'lectura', titulo: 'Mein Leben', lineas: [
              { de: 'Ich bin Luis. Ich komme aus Mexiko.', es: 'Soy Luis. Soy de México.' },
              { de: 'Ich esse gern Pizza, aber ich mag keinen Fisch.', es: 'Me gusta comer pizza, pero no me gusta el pescado.' },
              { de: 'Um sieben Uhr stehe ich auf.', es: 'A las siete me levanto.' },
              { de: 'Ich habe zwei Kinder. Meine Tochter ist zehn.', es: 'Tengo dos hijos. Mi hija tiene diez.' },
              { de: 'Ich muss viel arbeiten.', es: 'Tengo que trabajar mucho.' },
              { de: 'Abends gehe ich gern ins Fitnessstudio.', es: 'En las noches me gusta ir al gimnasio.' },
              { de: 'Mein Geburtstag ist am dritten Mai.', es: 'Mi cumpleaños es el 3 de mayo.' }
            ] }
          ]
        },
        {
          n: 4, color: 'naranja', icono: 'checkCirculo', titulo: 'Lista de control', etiqueta: 'EXTRA',
          bloques: [
            { tipo: 'lista', estilo: 'check', items: [
              'Cada frase tiene el verbo en posición 2 (Morgens trinke ich…, Am Wochenende spiele ich…).',
              'Usas mein / meine bien: mein Bruder, meine Mutter, meinen Bruder (Akkusativ).',
              'Hay al menos un Akkusativ: einen Kaffee, keinen Fisch, ein Brötchen.',
              'Hay un modal con el infinitivo al final: Ich kann gut kochen.',
              'Hay gern: Ich spiele gern … / Ich esse gern …',
              'La fecha con ordinal: am fünfzehnten, am dritten, am zwanzigsten.',
              'Si quieres sumar puntos: un separable (Ich stehe um sieben Uhr auf.).'
            ] }
          ]
        },
        {
          n: 5, color: 'morado', icono: 'idea', titulo: 'Para decirlo con fluidez', etiqueta: 'EXTRA',
          bloques: [
            { tipo: 'lista', items: [
              'Memoriza por bloques: yo → comida → día → familia → hobby → cumpleaños. El orden te sirve de guía si te quedas en blanco.',
              'Practica en voz alta con el audio de los modelos: escucha una frase, repítela, sigue.',
              'Pronunciación: ei = "ai" (heiße), ie = "i" larga (spiele), r final casi "a" (Bruder ≈ BRU-da), ü = "i" con labios de "u" (Brötchen, Frühstück).',
              'Si te trabas: Entschuldigung, noch einmal. — y repites la frase desde el principio.'
            ] }
          ]
        }
      ]
    }
  });

  /* ---------- entrenador del texto oral ---------- */
  var B = DE.ex14;
  var MAYUS = ['Kaffee', 'Brötchen', 'Bruder', 'Mutter', 'Vater', 'Schwester', 'Wochenende', 'Fußball', 'Geburtstag', 'November', 'Arbeit', 'Pizza', 'Fisch'];

  var DEBE_TODO = [
    { etq: 'Te presentas (Ich heiße … / Ich bin …).', re: /\b(ich heisse|ich bin|mein name ist)\b/ },
    { etq: 'Hablas de comida (essen, trinken, Lieblingsessen…).', re: /(esse|trinke|lieblingsessen|fruehstueck|kaffee|pizza)/ },
    { etq: 'Cuentas tu día (morgens, dann, um … Uhr…).', re: /\b(morgens|abends|am morgen|am abend|dann|danach|um .* uhr)\b/ },
    { etq: 'Hablas de tu familia con mein / meine.', re: /\bmein(e|en)?\b/ },
    { etq: 'Usas gern.', re: /\bgerne?\b/ },
    { etq: 'Usas un modal (kann, muss, will, möchte…).', re: /\b(kann|muss|will|moechte|darf|soll)\b/ },
    { etq: 'Dices tu cumpleaños con am + ordinal (am …ten / …sten).', re: /\bam \w+(ten|sten)\b/ }
  ];

  DE.registrarLeccion({
    id: 'ex14-oral-entrenamiento',
    titulo: 'Examen oral · Practica tu texto',
    icono: 'jugar',
    grupo: 'Examen 14 dic',
    color: 'rosa',
    resumen: 'Arma las frases del modelo y después escribe tu propio texto: la página comprueba que tenga todos los temas.',
    vista: 'entrenador',
    datos: {
      intro: 'Primero ordenas frases típicas del oral; después escribes las tuyas por partes y al final el texto completo. Copia tu texto final y léelo en voz alta hasta saberlo.',
      niveles: [
        { id: 'n1', dificultad: 'Fácil', titulo: 'Frases del modelo', descripcion: 'Ordena las frases que casi todos van a decir.', ejercicios: B.oral },
        { id: 'n2', dificultad: 'Medio', titulo: 'Por partes: yo, comida y mi día', descripcion: 'Tres frases con el verbo en posición 2.',
          ejercicios: [
            { t: 'redactar', p: 'Escribe 3 frases: cómo te llamas y dónde vives, qué comes o bebes en la mañana y qué haces después (con dann).',
              pista: 'Ich heiße … und ich wohne in … / Morgens trinke ich … / Dann …',
              min: { frases: 3, palabras: 15 }, mayus: MAYUS,
              debe: [DEBE_TODO[0], DEBE_TODO[1], DEBE_TODO[2]],
              modelo: 'Ich heiße Ana und ich wohne in Madrid. Morgens trinke ich einen Kaffee. Dann fahre ich zur Arbeit.',
              why: 'Morgens y Dann ocupan la posición 1: el verbo va justo detrás y el sujeto después.' }
          ] },
        { id: 'n3', dificultad: 'Medio', titulo: 'Por partes: familia, hobby y cumpleaños', descripcion: 'Cuatro frases con mein/meine, gern, un modal y la fecha.',
          ejercicios: [
            { t: 'redactar', p: 'Escribe 4 frases: alguien de tu familia, algo que te gusta hacer (gern), algo que puedes o tienes que hacer (modal) y tu cumpleaños.',
              pista: 'Mein Bruder heißt … / Am Wochenende spiele ich gern … / Ich kann gut … / Ich habe am …ten … Geburtstag.',
              min: { frases: 4, palabras: 20 }, mayus: MAYUS,
              debe: [DEBE_TODO[3], DEBE_TODO[4], DEBE_TODO[5], DEBE_TODO[6]],
              modelo: 'Mein Bruder heißt Carlos. Am Wochenende spiele ich gern Fußball. Ich kann gut kochen. Ich habe am fünfzehnten November Geburtstag.',
              why: 'Fíjate en el ordinal de la fecha (-ten hasta 19, -sten desde 20) y en el infinitivo al final con el modal.' }
          ] },
        { id: 'n4', dificultad: 'Difícil', titulo: 'Tu texto completo', descripcion: 'Unas 35–40 palabras con todos los temas.',
          ejercicios: [
            { t: 'redactar', p: 'Escribe tu texto del examen oral: al menos 6 frases y 35 palabras, con todos los temas de la plantilla.',
              pista: 'yo → comida → mi día → familia → modal → hobby (gern) → cumpleaños',
              min: { frases: 6, palabras: 35 }, mayus: MAYUS,
              debe: DEBE_TODO,
              modelo: 'Ich heiße Ana und ich wohne in Madrid. Morgens trinke ich einen Kaffee und esse ein Brötchen. Dann fahre ich zur Arbeit. Mein Bruder heißt Carlos und meine Mutter ist Ärztin. Am Wochenende spiele ich gern Fußball. Ich kann gut kochen. Ich habe am fünfzehnten November Geburtstag.',
              why: 'Es el modelo 1 de "Examen oral: tu texto". Ahora cámbialo por tus datos y apréndelo de memoria.' }
          ] }
      ]
    }
  });
})();
