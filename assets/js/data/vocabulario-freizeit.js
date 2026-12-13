/* ============================================================
   data/vocabulario-freizeit.js — Tiempo libre y cumpleaños
   ------------------------------------------------------------
   Vocabulario de la clase del 7 dic (Netzwerk neu A1, Kap. 6
   "Zeit mit Freunden"): las 12 actividades del libro, palabras
   que salieron en clase, el cumpleaños de Sofia y frases útiles.
   fon = pronunciación del curso · fonFacil = por sílabas.
   ============================================================ */

(function () {
  'use strict';

  function W(de, es, gen, fon, ff, ej, nota, plural) {
    var p = { de: de, es: es, fon: fon, fonFacil: ff };
    if (gen) p.gen = gen; else p.tipo = 'palabra';
    if (plural) p.plural = plural;
    if (nota) p.nota = nota;
    if (ej) p.ejemplo = { de: ej[0], es: ej[1] };
    return p;
  }

  DE.registrarLeccion({
    id: 'vocab-freizeit',
    titulo: 'Vocabulario: tiempo libre y cumpleaños',
    icono: 'libros',
    grupo: 'Vocabulario y uso',
    color: 'verde',
    resumen: 'Las 12 actividades de Kapitel 6, palabras de clase, la sorpresa de Sofia (einladen, Geschenk…) y frases para quedar.',
    vista: 'vocabulario-pron',

    datos: {
      intro: '[CLASE 7 dic] Vocabulario de "Zeit mit Freunden". Las actividades van como en el libro: el verbo en infinitivo al final. Los separables llevan la nota "separable".',
      leyenda: [
        { titulo: 'Pronunciación', texto: 'La del curso: vocal larga = letra doble, tónica en MAYÚSCULAS, ü = "iu", ei = "ai", r final ≈ "a".' },
        { titulo: 'Pronunciación fácil', texto: 'Sílabas con guiones y notas entre paréntesis para los sonidos difíciles.' }
      ],
      categorias: [
        {
          id: 'aktivitaeten', titulo: 'Freizeitaktivitäten (las 12 fotos)', icono: 'jugar', color: 'verde',
          descripcion: '[LIBRO] Kapitel 6, ejercicio 1. Pregunta con du: Spielst du gern …?',
          palabras: [
            W('Fußball spielen', 'jugar fútbol', null, 'FUUS-bal SHPII-len', 'FUS-bal SHPI-len (ß = "s"; sp = "shp")', ['Spielst du gern Fußball?', '¿Te gusta jugar fútbol?'], 'du spielst, er spielt.'),
            W('Spiele spielen', 'jugar juegos (de mesa)', null, 'SHPII-le SHPII-len', 'SHPI-le SHPI-len', ['Wir spielen gern Spiele.', 'Nos gusta jugar juegos de mesa.'], 'das Spiel → die Spiele.'),
            W('klettern', 'escalar', null, 'KLE-tean', 'KLE-tern (doble t; -ern ≈ "ean")', ['Ich klettere gern.', 'Me gusta escalar.'], 'Como wandern: ich klettere, du kletterst.'),
            W('einen Film sehen', 'ver una película', null, 'AI-nen FILM ZEE-en', 'AI-nen FILM SE-en (s inicial = "z")', ['Siehst du gern Filme?', '¿Te gusta ver películas?'], 'sehen: du siehst, er sieht. Plural: die Filme.'),
            W('feiern', 'festejar, ir de fiesta', null, 'FAI-ean', 'FAI-ern (ei = "ai")', ['Feierst du gern?', '¿Te gusta festejar?'], 'ich feiere, du feierst.'),
            W('Fahrrad fahren', 'andar en bicicleta', null, 'FAA-raat FAA-ren', 'FA-rat FA-ren (a larga)', ['Fährst du gern Fahrrad?', '¿Te gusta andar en bici?'], 'fahren: du fährst, er fährt.'),
            W('ins Café gehen', 'ir al café', null, 'ins ka-FEE GEE-en', 'ins ka-FE GE-en', ['Gehst du gern ins Café?', '¿Te gusta ir al café?'], 'das Café = el lugar; der Kaffee = la bebida.'),
            W('Computer spielen', 'jugar en la computadora', null, 'kom-PIUU-ta SHPII-len', 'kom-PIU-ta SHPI-len (r final ≈ "a")', ['Spielst du gern Computer?', '¿Te gusta jugar en la compu?'], 'El verbo es spielen; Computer va al final.'),
            W('wandern', 'hacer senderismo', null, 'VAN-dean', 'VAN-dern (w = "v")', ['Wanderst du gern?', '¿Te gusta hacer senderismo?'], 'ich wandere, du wanderst.'),
            W('ins Fitnessstudio gehen', 'ir al gimnasio', null, 'ins FIT-nes-shtuu-dio GEE-en', 'ins FIT-nes-shtu-dio GE-en (st = "sht")', ['Ich gehe gern ins Fitnessstudio.', 'Me gusta ir al gimnasio.'], 'Fitnessstudio con tres s.'),
            W('grillen', 'hacer parrillada', null, 'GRI-len', 'GRI-len', ['Grillst du gern?', '¿Te gusta hacer parrillada?'], 'Regular: ich grille, du grillst.'),
            W('Ski fahren', 'esquiar', null, 'SHII FAA-ren', 'SHI FA-ren (Ski se dice "shi")', ['Im Winter fahre ich Ski.', 'En invierno esquío.'], 'Todo lo que es máquina o va sobre algo "se maneja": fahren.')
          ]
        },
        {
          id: 'freizeit-woerter', titulo: 'Palabras de clase', icono: 'lapiz', color: 'azul',
          descripcion: '[CLASE] Las palabras que escribieron para cada actividad.',
          palabras: [
            W('der Schnee', 'la nieve', 'der', 'SHNEE', 'SHNE (e larga)', ['Im Winter gibt es Schnee.', 'En invierno hay nieve.']),
            W('die Berge', 'las montañas', 'die', 'BEA-gue', 'BER-gue (g siempre suave como en "gato")', ['Wir wandern in den Bergen.', 'Hacemos senderismo en las montañas.'], 'Singular: der Berg.'),
            W('die Natur', 'la naturaleza', 'die', 'na-TUUA', 'na-TUR (u larga)', ['Ich mag die Natur.', 'Me gusta la naturaleza.']),
            W('ruhig', 'tranquilo', null, 'RUU-ij', 'RU-ich (-ig final ≈ "ich")', ['Der Park ist ruhig.', 'El parque es tranquilo.'], 'die Ruhe = la tranquilidad.'),
            W('das Tor', 'el gol, la portería', 'das', 'TOOA', 'TOA (r final ≈ "a")', ['Er schießt ein Tor.', 'Él mete un gol.'], null, 'die Tore'),
            W('das Videospiel', 'el videojuego', 'das', 'VII-de-o-shpiil', 'VI-de-o-shpil', ['Ich spiele ein Videospiel.', 'Juego un videojuego.'], null, 'die Videospiele'),
            W('gewinnen', 'ganar', null, 'gue-VI-nen', 'gue-VI-nen (w = "v")', ['Ich gewinne nie.', 'Nunca gano.']),
            W('das Glück', 'la suerte', 'das', 'GLIUK', 'GLIUK (ü = "iu")', ['Ich habe nie Glück.', 'Nunca tengo suerte.']),
            W('der Spaß', 'la diversión', 'der', 'SHPAAS', 'SHPAS (sp = "shp"; ß = "s")', ['Das macht Spaß!', '¡Es divertido!']),
            W('das Fahrrad', 'la bicicleta', 'das', 'FAA-raat', 'FA-rat', ['Mein Fahrrad ist neu.', 'Mi bici es nueva.'], null, 'die Fahrräder'),
            W('die Freizeit', 'el tiempo libre', 'die', 'FRAI-tsait', 'FRAI-tsait (z = "ts")', ['In der Freizeit lese ich.', 'En el tiempo libre leo.'])
          ]
        },
        {
          id: 'geburtstag', titulo: 'Eine Überraschung für Sofia', icono: 'regalo', color: 'rosa',
          descripcion: '[LIBRO] El cumpleaños de Sofia y la invitación de Mark y Anne.',
          palabras: [
            W('der Geburtstag', 'el cumpleaños', 'der', 'gue-BUUATS-taak', 'gue-BURTS-tak', ['Ich habe am dritten Mai Geburtstag.', 'Mi cumpleaños es el 3 de mayo.'], null, 'die Geburtstage'),
            W('die Überraschung', 'la sorpresa', 'die', 'iu-ba-RA-shung', 'iu-ber-RA-shung (ü = "iu")', ['Das ist eine Überraschung für Sofia.', 'Es una sorpresa para Sofia.']),
            W('das Geschenk', 'el regalo', 'das', 'gue-SHENK', 'gue-SHENK', ['Der Tag ist das Geschenk.', 'El día es el regalo.'], null, 'die Geschenke'),
            W('schenken', 'regalar', null, 'SHEN-ken', 'SHEN-ken', ['Was möchtest du ihr schenken?', '¿Qué le quieres regalar?']),
            W('die Einladung', 'la invitación', 'die', 'AIN-laa-dung', 'AIN-la-dung', ['Danke für die Einladung!', '¡Gracias por la invitación!']),
            W('einladen', 'invitar', null, 'AIN-laa-den', 'AIN-la-den', ['Wir laden Sofia ein.', 'Invitamos a Sofia.'], 'Separable e irregular: du lädst … ein, er lädt … ein.'),
            W('abholen', 'pasar a buscar', null, 'AP-hoo-len', 'AP-ho-len', ['Wir holen Sofia ab.', 'Pasamos a buscar a Sofia.'], 'Separable.'),
            W('anfangen', 'empezar', null, 'AN-fan-guen', 'AN-fan-guen', ['Der Tag fängt um 10 Uhr an.', 'El día empieza a las 10.'], 'Separable: er fängt … an.'),
            W('mitbringen', 'traer, llevar (algo)', null, 'MIT-brin-guen', 'MIT-brin-guen', ['Getränke bringen wir mit.', 'Las bebidas las llevamos nosotros.'], 'Separable.'),
            W('mitkommen', 'venir también', null, 'MIT-ko-men', 'MIT-ko-men', ['Hoffentlich könnt ihr alle mitkommen!', '¡Ojalá puedan venir todos!'], 'Separable.'),
            W('einsammeln', 'juntar (dinero)', null, 'AIN-za-meln', 'AIN-sa-meln', ['Wir sammeln zehn Euro ein.', 'Juntamos diez euros.'], 'Separable.'),
            W('der Treffpunkt', 'el punto de encuentro', 'der', 'TREF-punkt', 'TREF-punkt', ['Treffpunkt ist am Bahnhof.', 'El punto de encuentro es la estación.']),
            W('die Fahrradtour', 'el paseo en bicicleta', 'die', 'FAA-raat-tuua', 'FA-rat-tur', ['Wir machen eine Fahrradtour.', 'Hacemos un paseo en bici.']),
            W('das Picknick', 'el picnic', 'das', 'PIK-nik', 'PIK-nik', ['Wir machen ein Picknick.', 'Hacemos un picnic.']),
            W('der Ausflug', 'la excursión', 'der', 'AUS-fluuk', 'AUS-fluk', ['Wir machen einen Ausflug.', 'Hacemos una excursión.'], null, 'die Ausflüge')
          ]
        },
        {
          id: 'freizeit-frases', titulo: 'Frases para quedar', icono: 'mensaje', color: 'naranja',
          descripcion: '[LIBRO] Frases de los audios y del diálogo de Mark y Anne.',
          palabras: [
            W('Hast du schon was vor?', '¿Ya tienes planes?', null, 'hast du shoon vas FOOA', 'hast du shon vas FOR (v = "f")', null, 'vorhaben es separable.'),
            W('Hast du Lust?', '¿Tienes ganas?', null, 'hast du LUST', 'hast du LUST'),
            W('Das ist eine gute Idee.', 'Es una buena idea.', null, 'das ist AI-ne GUU-te i-DEE', 'das ist AI-ne GU-te i-DE'),
            W('Wer ist dran?', '¿A quién le toca?', null, 'vea ist DRAN', 'ver ist DRAN (w = "v")'),
            W('Das geht nicht.', 'No se puede.', null, 'das GEET nijt', 'das GET nicht'),
            W('Klingt gut!', '¡Suena bien!', null, 'KLINKT guut', 'KLINKT gut'),
            W('Macht ihr mit?', '¿Participan?', null, 'majt iia MIT', 'macht ir MIT', null, 'mitmachen, separable.'),
            W('Hoffentlich!', '¡Ojalá!', null, 'HO-fent-lij', 'HO-fent-lich'),
            W('Achtung!', '¡Atención!', null, 'AJ-tung', 'ACH-tung (ch áspera)')
          ]
        }
      ]
    }
  });
})();
