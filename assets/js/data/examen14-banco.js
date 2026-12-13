/* ============================================================
   data/examen14-banco.js — Banco de ejercicios del examen 14 dic
   ------------------------------------------------------------
   Ejercicios fijos, agrupados por tema de clase (16 nov – 7 dic
   y Kapitel 3–6). Los usan los entrenadores del examen y los de
   las secciones generales (Verbos, Gramática, Hora y fechas).

   Además registra el generador 'ex14-banco', que en cada intento
   saca ejercicios al azar del banco:
     auto: { tipo: 'ex14-banco', n: 8, temas: ['modales', 'separables'] }
   ============================================================ */

(function () {
  'use strict';

  function op(p, ok, otras, why) { return { t: 'opcion', p: p, ops: [ok].concat(otras), ok: 0, why: why }; }
  function es(p, ok, why) { return { t: 'escribir', p: p, ok: [].concat(ok), why: why }; }
  function ord(p, ok, why, extra) { var e = { t: 'ordenar', p: p, ok: ok, why: why }; if (extra) e.extra = extra; return e; }

  var B = {};

  /* ---------- 16 nov · Guten Appetit: comida, compras, Akkusativ ---------- */
  B.comida = [
    op('Wir haben ___ Käse mehr. (der Käse)', 'keinen', ['keine', 'kein'], 'der Käse + haben (Akkusativ): kein → keinen. "Ya no tenemos queso."'),
    op('Ich kaufe ___ Brot. (das Brot)', 'das', ['den', 'die'], 'En Akkusativ solo cambia el masculino. das Brot se queda igual.'),
    op('Wir brauchen ___ Gurke. (die Gurke)', 'eine', ['einen', 'ein'], 'die Gurke → eine. El femenino no cambia en Akkusativ.'),
    op('Wir machen ___ Salat. (der Salat)', 'einen', ['ein', 'eine'], 'der Salat es masculino y es lo que hacemos (Akkusativ): ein → einen.'),
    op('Wir brauchen ___ Kaffee. (der Kaffee)', 'den', ['das', 'der'], 'Error de la clase: "das Kaffee". Kaffee es der, y con brauchen va en Akkusativ: den.'),
    op('___ Kaffee schmeckt sehr gut.', 'Der', ['Den', 'Das'], 'Aquí el café es el sujeto (Nominativ): der Kaffee. El Akkusativ (den) es solo para el objeto.'),
    op('___ Kuchen ist sehr lecker.', 'Der', ['Das', 'Den'], 'der Kuchen. Con ist todo va en Nominativ.'),
    op('Die Würstchen ___ sehr gut.', 'schmecken', ['schmeckt', 'schmeckst'], 'Würstchen está en plural → schmecken. (Der Kuchen schmeckt / Die Würstchen schmecken.)'),
    op('Katrin und Lukas kaufen ___ Fleisch.', 'das', ['die', 'den'], 'das Fleisch es neutro y no cambia en Akkusativ.'),
    op('A un grupo: ___ ihr noch Kuchen?', 'Möchtet', ['Möchtest', 'Möchten'], 'ihr → -t: möchtet. (du → möchtest.)'),
    op('A una persona: ___ du noch Kuchen?', 'Möchtest', ['Möchtet', 'Möchte'], 'du → -st: möchtest. noch = más (ya comiste antes).'),
    op('"No, gracias, estoy lleno." (forma educada)', 'Nein, danke, ich bin satt.', ['Nein, danke, ich bin voll.', 'Nein, danke, ich habe satt.'], 'satt = lleno/saciado. "Ich bin voll" suena a "estoy borracho".'),
    op('Guten Appetit! – ___', 'Danke, gleichfalls!', ['Bitte, gleichfalls!', 'Danke, auch Appetit!'], 'Danke, gleichfalls = gracias, igualmente.'),
    op('Was ___ der Apfelsaft?', 'kostet', ['kosten', 'kostest'], 'Un solo producto → kostet. Plural → kosten.'),
    op('Die Bananen ___ 4,30 €.', 'kosten', ['kostet', 'kostest'], 'Plural → kosten.'),
    op('¿Cómo se lee 18,65 €?', 'achtzehn Euro fünfundsechzig', ['achtzehn Komma fünfundsechzig', 'achtzig Euro fünfundsechzig'], 'Euros + céntimos, sin decir "Komma". 65 = fünf-und-sechzig (al revés).'),
    op('¿Cómo se lee 0,99 €?', 'neunundneunzig Cent', ['null Euro neunundneunzig', 'neunzigneun Cent'], 'Menos de un euro: solo los céntimos → neunundneunzig Cent.'),
    op('Brot, Brötchen und Kuchen kauft man…', 'in der Bäckerei', ['in der Metzgerei', 'auf dem Markt'], 'die Bäckerei = la panadería.'),
    op('Fleisch, Wurst und Schinken kauft man…', 'in der Metzgerei', ['in der Bäckerei', 'im Café'], 'die Metzgerei = la carnicería.'),
    op('Du magst keine Schokolade? – ___! Ich esse sehr gern Schokolade.', 'Doch', ['Ja', 'Nein'], 'Pregunta en negativo y quieres decir que SÍ → doch.'),
    op('Artículo de Brötchen', 'das', ['der', 'die'], 'Todo lo que termina en -chen es das: das Brötchen, das Würstchen, das Mädchen.'),
    op('Artículo de Mittagessen', 'das', ['der', 'die'], 'La palabra compuesta toma el género de la última parte: das Essen → das Mittagessen.'),
    op('Artículo de Apfelsaft', 'der', ['die', 'das'], 'der Apfel + der Saft → der Apfelsaft (manda la última parte).'),
    op('"Hacemos el desayuno."', 'Wir machen Frühstück.', ['Wir kochen Frühstück.', 'Wir essen Frühstück machen.'], 'Las comidas del día se "hacen": Frühstück machen (o el verbo frühstücken).'),
    es('Escribe en alemán: "Tengo hambre."', ['Ich habe Hunger'], 'Hunger y Durst se "tienen" (haben): Ich habe Hunger. Ich habe Durst.'),
    es('Escribe en alemán: "Tengo sed."', ['Ich habe Durst'], 'Ich habe Durst. (der Durst)'),
    ord('Ya no tenemos queso.', 'Wir haben keinen Käse mehr.', 'kein + der Käse en Akkusativ → keinen. mehr va al final.', ['keine']),
    ord('Quisiera un pedazo de Emmentaler, por favor.', 'Ich möchte ein Stück Emmentaler, bitte.', 'möchte en posición 2. ein Stück = un pedazo.'),
    ord('¿Dónde encuentro arroz?', 'Wo finde ich Reis?', 'Pregunta con W: W-palabra + verbo + sujeto.'),
    { t: 'completar', p: 'Completa la lista de compras (Akkusativ).',
      partes: ['Ich kaufe ', { ok: ['den'], ops: ['der', 'den', 'das'] }, ' Käse, ', { ok: ['das'], ops: ['den', 'das', 'die'] }, ' Brot und ', { ok: ['die'], ops: ['den', 'die', 'das'] }, ' Tomaten.'],
      why: 'der Käse → den · das Brot → das · die Tomaten (plural) → die. Solo cambia el masculino.' },
    { t: 'clasificar', p: 'Arrastra cada comida a su artículo.',
      cajas: [{ etiqueta: 'der', color: 'rojo' }, { etiqueta: 'die', color: 'azul' }, { etiqueta: 'das', color: 'verde' }],
      items: [{ t: 'Käse', c: 0 }, { t: 'Apfel', c: 0 }, { t: 'Kuchen', c: 0 }, { t: 'Salat', c: 0 },
        { t: 'Gurke', c: 1 }, { t: 'Wurst', c: 1 }, { t: 'Suppe', c: 1 }, { t: 'Milch', c: 1 },
        { t: 'Brot', c: 2 }, { t: 'Ei', c: 2 }, { t: 'Fleisch', c: 2 }, { t: 'Öl', c: 2 }],
      why: 'der Käse, der Apfel, der Kuchen, der Salat · die Gurke, die Wurst, die Suppe, die Milch · das Brot, das Ei, das Fleisch, das Öl.' }
  ];

  /* ---------- möchten · mögen · gern ---------- */
  B.gustos = [
    op('Pides algo ahora: Ich ___ einen Kaffee, bitte.', 'möchte', ['mag', 'gern'], 'möchten = quisiera (ahora). Es lo educado para pedir.'),
    op('Te gusta en general: Ich ___ Schokolade.', 'mag', ['möchte', 'gern'], 'mögen = gustar (una cosa o persona, en general).'),
    op('Te gusta hacer algo: Ich trinke ___ Orangensaft.', 'gern', ['mag', 'möchte'], 'verbo + gern = me gusta hacerlo.'),
    op('Du ___ Pizza? (mögen)', 'magst', ['mögst', 'mag'], 'mögen: ich mag, du magst, er mag, wir mögen, ihr mögt.'),
    op('Ihr ___ Kaffee. (mögen)', 'mögt', ['magt', 'mögen'], 'Con ihr vuelve la ö: ihr mögt.'),
    op('Er ___ ein Stück Kuchen. (möchten)', 'möchte', ['möchtet', 'möchtest'], 'er möchte (igual que ich möchte, sin -t).'),
    op('gern → lieber → ___', 'am liebsten', ['am gernsten', 'mehr gern'], 'Me gusta → prefiero → lo que más me gusta: gern, lieber, am liebsten.'),
    op('"Ich esse nicht gern Fisch. Ich nehme ___ das Steak."', 'lieber', ['gern', 'am liebsten'], 'lieber = prefiero / mejor.'),
    ord('No me gusta el pescado.', 'Ich esse nicht gern Fisch.', 'nicht gern va después del verbo conjugado.'),
    ord('¿Qué te gusta beber?', 'Was trinkst du gern?', 'W-palabra + verbo + du + gern.'),
    op('Was möchtest du trinken? – ___', 'Einen Orangensaft, bitte.', ['Ich mag Orangensaft trinken gern.', 'Ein Orangensaft möchte, bitte.'], 'Respuesta corta en Akkusativ: der Orangensaft → einen Orangensaft.')
  ];

  /* ---------- 7 dic · Spielst du gern …? ---------- */
  B.gernDu = [
    es('Pregunta con du + gern: Fußball spielen', ['Spielst du gern Fußball?'], 'Verbo primero y con -st, después du gern, al final el resto: Spielst du gern Fußball?'),
    es('Pregunta con du + gern: wandern', ['Wanderst du gern?'], 'wandern termina en -ern: solo se quita la -n → wanderst.'),
    es('Pregunta con du + gern: feiern', ['Feierst du gern?'], 'feiern → feierst (solo se quita la -n).'),
    es('Pregunta con du + gern: grillen', ['Grillst du gern?'], 'grillen es regular: grill- + -st. (No "Grillest".)'),
    es('Pregunta con du + gern: Fahrrad fahren', ['Fährst du gern Fahrrad?'], 'fahren cambia la vocal con du: du fährst.'),
    es('Pregunta con du + gern: ins Café gehen', ['Gehst du gern ins Café?'], 'El verbo es gehen → gehst. "ins Café" se queda al final.'),
    es('Pregunta con du + gern: Computer spielen', ['Spielst du gern Computer?'], 'El verbo es spielen; Computer va al final. (No "Computerspielen du gern?")'),
    es('Pregunta con du + gern: einen Film sehen → Filme', ['Siehst du gern Filme?'], 'sehen → du siehst (e → ie). Plural: die Filme.'),
    op('Gehst du gern ins Fitnessstudio? – Respuesta negativa:', 'Nein, ich gehe nicht gern ins Fitnessstudio.', ['Nein, ich gehe ins Fitnessstudio.', 'Nein, ich nicht gehe gern ins Fitnessstudio.'], 'Para decir que no te gusta: nicht gern, después del verbo.'),
    op('Wanderst du gern? – Ja, ich ___ gern.', 'wandere', ['wander', 'wanderst'], 'Con ich: wandere (la -e se escribe).'),
    op('Feierst du gern? – Ja, ich ___ gern.', 'feiere', ['feier', 'feierst'], 'Forma escrita: ich feiere (como ich wandere).'),
    op('Siehst du gern Filme? – Ja, ich ___ gern Filme.', 'sehe', ['siehe', 'siehst'], 'Con ich no cambia la vocal: ich sehe.'),
    op('Plural de der Film', 'die Filme', ['die Films', 'die Filmen'], 'der Film → die Filme.'),
    op('Gehst du gern ins ___? (el lugar)', 'Café', ['Kaffee'], 'das Café = el lugar · der Kaffee = la bebida.'),
    op('¿Cuál es correcta?', 'Ja, ich sehe gern Filme.', ['Ja, ich gern sehen Films.', 'Ja, ich gern sehe Filme.'], 'Verbo conjugado en posición 2, gern después.'),
    { t: 'unir', p: 'Une cada actividad con su significado.',
      pares: [['klettern', 'escalar'], ['wandern', 'hacer senderismo'], ['feiern', 'festejar'], ['grillen', 'hacer parrillada'], ['Ski fahren', 'esquiar'], ['Spiele spielen', 'jugar juegos de mesa']],
      why: 'Son las actividades de las 12 fotos del libro (Kapitel 6).' }
  ];

  /* ---------- 23 nov · el verbo en posición 2 ---------- */
  B.v2 = [
    ord('El domingo Kaan duerme hasta tarde.', 'Am Sonntag schläft Kaan lange.', 'Empieza con el día → el verbo sigue en la posición 2 y el sujeto pasa detrás.'),
    ord('En las mañanas tomo un café.', 'Morgens trinke ich einen Kaffee.', 'Morgens (pos. 1) + trinke (pos. 2) + ich.'),
    ord('Después él se ducha.', 'Dann duscht er.', 'dann ocupa la posición 1: el verbo va justo detrás.'),
    ord('A las tres él se encuentra con Felix y Sarah.', 'Um drei trifft er Felix und Sarah.', 'Um drei (pos. 1) + trifft (pos. 2) + er.'),
    ord('En la noche veo una película.', 'Am Abend sehe ich einen Film.', 'Verbo en posición 2: Am Abend sehe ich…', ['ich sehe']),
    op('Am Sonntag ___ Kaan Zeitung.', 'liest', ['lest', 'lesen'], 'lesen cambia e → ie con er: Kaan liest.'),
    op('¿Cuál es correcta?', 'Am Abend sehe ich einen Film.', ['Am Abend ich sehe einen Film.', 'Am Abend sehe einen Film ich.'], 'Si empiezas con otra cosa, el verbo sigue en el lugar 2 y el sujeto va detrás.'),
    op('Todas las mañanas (siempre): ___ trinke ich Kaffee.', 'Morgens', ['Am morgens', 'Am Morgens'], '"siempre" = morgens (minúscula, -s, sin am). "una vez" = am Morgen.'),
    op('Er ___ mit dem Bus in die Uni. (ir en bus)', 'fährt', ['fahrt', 'geht'], 'Con ruedas → fahren; con er cambia a → ä: fährt.'),
    op('Kaan ___ Marie. (treffen)', 'trifft', ['treffet', 'treft'], 'treffen: e → i con du y er: du triffst, er trifft.'),
    op('Du ___ lange. (schlafen)', 'schläfst', ['schlafst', 'schläft'], 'a → ä con du y er: du schläfst.'),
    op('Er ___ ein Brötchen. (essen)', 'isst', ['esst', 'isse'], 'essen: du isst, er isst.'),
    op('Afirmación o pregunta: "Arbeitet Mara am Freitag?"', 'Es una pregunta (verbo primero).', ['Es una afirmación.', 'Es una orden.'], 'Con el verbo en la posición 1 es pregunta. Afirmación: Mara arbeitet am Freitag.'),
    op('Ich trinke Kaffee und ___ Müsli.', 'ich esse', ['esse ich', 'ich isst'], 'und, aber y oder NO ocupan la posición 1: después va sujeto + verbo normal.'),
    op('Er geht ___ Büro.', 'ins', ['im', 'in der'], 'A dónde (a un lugar cerrado): ins Büro (in + das).')
  ];

  /* ---------- 30 nov · am / um / von … bis ---------- */
  B.cuando = [
    op('___ Montag habe ich Deutsch.', 'Am', ['Um', 'Im'], 'Días y momentos del día → am.'),
    op('Der Film beginnt ___ acht Uhr.', 'um', ['am', 'von'], 'Una hora exacta → um.'),
    op('Hannes ist ___ Sonntag ___ Dienstag in Hamburg.', 'von … bis', ['am … um', 'um … bis'], 'Cuánto tiempo (Wie lange?) → von … bis.'),
    op('Mara trifft am Dienstag ___ 19:30 Uhr Annalisa.', 'um', ['von', 'am'], 'Una sola hora → um. von siempre necesita su bis.'),
    op('Todos los lunes (siempre): ___ habe ich Kurs.', 'Montags', ['Am Montags', 'Montag'], 'Siempre = montags (minúscula, -s). Una vez = am Montag.'),
    op('¿Qué orden es el normal?', 'am Dienstag um halb acht', ['um halb acht am Dienstag', 'um Dienstag am halb acht'], 'Primero el día, después la hora.'),
    op('Wann beginnt der Kurs? – ___', 'Um sieben Uhr.', ['Am sieben Uhr.', 'Von sieben Uhr.'], 'Wann? + hora → Um …'),
    op('Wie lange arbeitest du? – ___', 'Von neun bis siebzehn Uhr.', ['Um neun Uhr.', 'Am neun Uhr.'], 'Wie lange? = ¿cuánto tiempo? → von … bis.'),
    op('17 = ', 'siebzehn', ['siebzig', 'fünfzehn'], 'siebzehn = 17 (sieben pierde -en) · siebzig = 70 · fünfzehn = 15.'),
    { t: 'completar', p: 'Completa con am, um, von o bis.',
      partes: ['Lena hat ', { ok: ['am'], ops: ['am', 'um', 'von'] }, ' Montag ', { ok: ['um'], ops: ['am', 'um', 'bis'] }, ' 17 Uhr Geigenunterricht.\nMara arbeitet ',
        { ok: ['von'], ops: ['am', 'um', 'von'] }, ' 9 ', { ok: ['bis'], ops: ['bis', 'um', 'am'] }, ' 17 Uhr.'],
      why: 'Día → am · hora → um · cuánto tiempo → von … bis.' },
    ord('Primero, después, al final', 'Zuerst frühstücke ich, dann gehe ich zur Arbeit.', 'zuerst y dann ocupan la posición 1: el verbo va justo detrás.')
  ];

  /* ---------- 30 nov · Possessivartikel ---------- */
  B.posesivos = [
    op('Das ist ___ Tasche. (de mí)', 'meine', ['mein', 'meinen'], 'die Tasche → meine (die y plural llevan -e).'),
    op('Am Wochenende besuche ich ___ Bruder.', 'meinen', ['mein', 'meine'], 'besuchen pide Akkusativ y Bruder es der → meinen.'),
    op('Lena und ___ Geige (de ella)', 'ihre', ['seine', 'ihr'], 'De ella → ihr-. die Geige → ihre.'),
    op('Hannes und ___ Motorrad (de él)', 'sein', ['seine', 'ihr'], 'De él → sein-. das Motorrad → sein (sin terminación).'),
    op('Unser Hund Otto liebt ___ Ball.', 'seinen', ['sein', 'seine'], 'De él (Otto) → sein-. der Ball en Akkusativ → seinen.'),
    op('Hey Lena, ___ Hund Otto ist süß. (de ustedes)', 'euer', ['eure', 'ihr'], 'ihr (ustedes) → euer. der Hund en Nominativ → euer.'),
    op('Frau Dobart, ist das ___ Auto? (de usted)', 'Ihr', ['ihr', 'dein'], 'Sie (usted) → Ihr con mayúscula.'),
    op('___ Tochter Nadine spielt Saxofon. (de nosotros)', 'Unsere', ['Unser', 'Unseren'], 'wir → unser-. die Tochter → unsere.'),
    op('"mein Mann" significa…', 'mi esposo', ['el hombre', 'mi hermano'], 'der Mann = el hombre; con posesivo, mein Mann = mi esposo.'),
    op('Ich habe ___ Bücher. (de mí, plural)', 'meine', ['mein', 'meinen'], 'Plural → meine.'),
    { t: 'completar', p: 'Completa: Mara presenta a su familia.',
      partes: [{ ok: ['Mein'], ops: ['Mein', 'Meine', 'Meinen'] }, ' Sohn Florian ist 12, ', { ok: ['meine'], ops: ['mein', 'meine', 'meinen'] }, ' Tochter Lena ist 14. ',
        { ok: ['Mein'], ops: ['Mein', 'Meine', 'Meinen'] }, ' Mann heißt Hannes. Am Wochenende besuche ich oft ', { ok: ['meinen'], ops: ['mein', 'meine', 'meinen'] }, ' Bruder.'],
      why: 'der Sohn → mein · die Tochter → meine · der Mann → mein · besuchen + der Bruder (Akk.) → meinen.' }
  ];

  /* ---------- Modalverben ---------- */
  B.modales = [
    op('Ich ___ Fußball spielen. (können)', 'kann', ['könne', 'kanne'], 'ich kann (sin -e). ich = er: ich kann, er kann.'),
    op('Mara ___ jeden Tag arbeiten. (müssen)', 'muss', ['müsst', 'müssen'], 'Mara = sie → muss.'),
    op('Ihr ___ viel lernen. (müssen)', 'müsst', ['muss', 'müssen'], 'ihr müsst (con -t). er muss.'),
    op('Mara kann morgen ___.', 'arbeiten', ['arbeitet', 'arbeite'], 'El modal ya está conjugado (kann); el otro verbo va al final en infinitivo.'),
    op('Consejo del médico: Du ___ Wasser trinken.', 'sollst', ['darfst', 'kannst'], 'sollen = consejo ("deberías"). müssen = obligación.'),
    op('Tener permiso: Ich ___ zur Party gehen.', 'darf', ['soll', 'will'], 'dürfen = tener permiso.'),
    op('Du ___ ins Kino gehen. (wollen)', 'willst', ['wollst', 'will'], 'wollen: ich will, du willst, er will.'),
    op('Er ___ heute nicht kommen. (dürfen)', 'darf', ['darft', 'dürft'], 'dürfen: ich darf, er darf (sin -t).'),
    op('¿Puedes ir a yoga? (pregunta)', 'Kannst du zum Yoga gehen?', ['Kannst du gehen zum Yoga?', 'Du kannst zum Yoga gehen?'], 'Pregunta: el modal adelante; el infinitivo se queda al final.'),
    ord('No podemos ir al cine.', 'Wir können nicht ins Kino gehen.', 'nicht después del modal; el infinitivo al final.'),
    ord('Mañana tengo que trabajar. (empieza con "Morgen")', 'Morgen muss ich arbeiten.', 'Morgen (pos. 1) + muss (pos. 2) + ich … arbeiten (final).'),
    ord('¿Quieren venir? (ihr)', 'Wollt ihr kommen?', 'ihr wollt; kommen al final.'),
    { t: 'unir', p: 'Une cada modal con su significado.',
      pares: [['können', 'poder / saber hacer'], ['müssen', 'tener que'], ['wollen', 'querer'], ['sollen', 'deber (consejo)'], ['dürfen', 'tener permiso'], ['mögen', 'gustar']],
      why: 'La misma frase con otro modal cambia el significado: Ich kann / muss / will / soll / darf Deutsch lernen.' }
  ];

  /* ---------- 7 dic · verbos separables ---------- */
  B.separables = [
    ord('Invitamos a Sofia.', 'Wir laden Sofia ein.', 'einladen se separa: laden en posición 2, ein al final.', ['einladen']),
    ord('Ellos pasan a buscar a Sofia.', 'Sie holen Sofia ab.', 'abholen: holen en posición 2, ab al final.'),
    ord('El día empieza a las diez.', 'Der Tag fängt um zehn Uhr an.', 'anfangen: fängt (a → ä) … an.'),
    ord('¿A quién queremos invitar?', 'Wen wollen wir einladen?', 'Con modal, el separable va junto al final, en infinitivo.', ['ein', 'laden']),
    ord('¿Puedo llevar algo?', 'Kann ich etwas mitbringen?', 'Pregunta: el modal va primero; mitbringen va junto al final.'),
    ord('Me levanto a las seis.', 'Ich stehe um sechs Uhr auf.', 'aufstehen: stehe … auf.'),
    op('Eike ___ seine Freunde ein. (einladen)', 'lädt', ['ladet', 'einlädt'], 'laden es irregular: er lädt. El prefijo ein se va al final.'),
    op('Wir wollen Sofia ___.', 'abholen', ['holen ab', 'abholt'], 'Con modal: el separable va al final, junto y en infinitivo.'),
    op('Du ___ Sofia ab. (abholen)', 'holst', ['abholst', 'holt'], 'Se conjuga solo la parte del verbo: du holst … ab.'),
    op('Ich rufe meine Mutter ___. (anrufen)', 'an', ['ein', 'mit'], 'anrufen = llamar por teléfono → rufe … an.'),
    op('Getränke ___ wir mit. (mitbringen)', 'bringen', ['mitbringen', 'bringt'], 'Empieza con Getränke (pos. 1): bringen (pos. 2) + wir … mit.'),
    op('Hoffentlich könnt ihr alle ___!', 'mitkommen', ['kommen mit', 'mitkommt'], 'Modal (könnt) + separable junto al final.'),
    es('Escribe con ich: einkaufen + im Supermarkt', ['Ich kaufe im Supermarkt ein'], 'kaufe en posición 2, ein al final.'),
    { t: 'completar', p: 'Completa la invitación con la parte que falta.',
      partes: ['Wir ', { ok: ['laden'], ops: ['laden', 'einladen', 'lädt'] }, ' Sofia ein. Der Tag fängt um 10 Uhr ', { ok: ['an'], ops: ['an', 'ab', 'mit'] },
        '. Wir sammeln zehn Euro pro Person ', { ok: ['ein'], ops: ['ein', 'an', 'mit'] }, '.'],
      why: 'einladen → laden … ein · anfangen → fängt … an · einsammeln → sammeln … ein.' },
    { t: 'unir', p: 'Une cada verbo separable con su significado.',
      pares: [['einladen', 'invitar'], ['abholen', 'pasar a buscar'], ['anfangen', 'empezar'], ['mitbringen', 'traer / llevar (algo)'], ['anrufen', 'llamar por teléfono'], ['einsammeln', 'juntar (dinero)']],
      why: 'Prefijos separables típicos: ein-, ab-, an-, mit-, auf-.' }
  ];

  /* ---------- 7 dic · fechas y ordinales ---------- */
  B.fechas = [
    op('Am 16.7. se lee…', 'am sechzehnten siebten', ['am sechzehn Punkt sieben', 'am sechzehnten sieben'], 'El punto no se lee: día y mes van en ordinal.'),
    op('El 1.', 'am ersten', ['am einsten', 'am einten'], 'Excepción: erste.'),
    op('El 3.', 'am dritten', ['am dreiten', 'am dreisten'], 'Excepción: dritte.'),
    op('El 7.', 'am siebten', ['am siebsten', 'am siebenen'], 'sieben pierde -en: siebte.'),
    op('El 8.', 'am achten', ['am achtten', 'am achtsten'], 'acht ya tiene t: achte.'),
    op('El 24.', 'am vierundzwanzigsten', ['am vierundzwanzigten', 'am zwanzigsten vierten'], 'Desde 20: -sten. 24 = vierundzwanzig + -sten.'),
    op('El 30.', 'am dreißigsten', ['am dreißigten', 'am dreizigsten'], 'dreißig (con ß) + -sten.'),
    op('El 19.', 'am neunzehnten', ['am neunzehnsten', 'am neunzigsten'], 'Hasta 19: -ten.'),
    es('Wann hast du Geburtstag? (15.11.) – Am ___ November.', ['fünfzehnten'], 'Con am el ordinal termina en -en: am fünfzehnten.'),
    op('Wann hast du Geburtstag?', 'Ich habe am zweiten März Geburtstag.', ['Ich habe am zwei März Geburtstag.', 'Ich habe im zweiten März Geburtstag.'], 'Fecha → am + ordinal (-ten / -sten).'),
    op('Sofia hat Geburtstag. Sie ___ 30.', 'wird', ['ist werden', 'hat'], 'Sie wird 30 = cumple 30.'),
    op('Escrito, "15.11." significa…', 'el 15 de noviembre', ['las 15:11', 'el 11 de mayo'], 'Primero el día y después el mes; el punto marca el ordinal.')
  ];

  /* ---------- la hora (repaso rápido) ---------- */
  B.hora = [
    op('halb acht =', '7:30', ['8:30', '8:00'], 'halb = media hora ANTES de la hora siguiente: halb acht = 7:30.'),
    op('Viertel vor fünf =', '4:45', ['5:15', '5:45'], 'vor = antes de: 15 min antes de las 5.'),
    op('6:58 (coloquial)', 'kurz vor sieben', ['kurz nach sieben', 'zwei nach sieben'], 'Uno o dos minutos antes → kurz vor.'),
    op('Der Kurs dauert drei ___.', 'Stunden', ['Uhr', 'Uhren'], 'Duración → Stunden. En el reloj → Uhr.'),
    op('20:15 (coloquial)', 'Viertel nach acht', ['Viertel vor acht', 'halb neun'], 'nach = después de: 15 min después de las 8.'),
    op('16:45 (oficial)', 'sechzehn Uhr fünfundvierzig', ['Viertel vor sechzehn', 'sechzehn Uhr Viertel'], 'Oficial (24 h): hora + Uhr + minutos.'),
    op('Wie spät ist es?', '¿Qué hora es?', ['¿Cuándo empieza?', '¿Cuánto dura?'], 'Wie spät ist es? = Wie viel Uhr ist es?')
  ];

  /* ---------- Kapitel 3 · ciudad y direcciones ---------- */
  B.stadt = [
    op('Wie komme ich ___ Bahnhof? (der)', 'zum', ['zur', 'zu'], 'zu + dem = zum (palabras der y das).'),
    op('Wie komme ich ___ Post? (die)', 'zur', ['zum', 'zu'], 'zu + der = zur (palabras die).'),
    op('Wie komme ich ___ Kino? (das)', 'zum', ['zur', 'zu'], 'das Kino → zum.'),
    op('"todo recto"', 'geradeaus', ['links', 'rechts'], 'geradeaus = recto · links = izquierda · rechts = derecha.'),
    op('Nehmen Sie die ___ Straße links. (2.ª)', 'zweite', ['zweiten', 'zweit'], 'die Straße → zweite (+ -e).'),
    op('Ich bin ___ Markt. (¿dónde?)', 'auf dem', ['auf den', 'zum'], 'Dónde estoy → auf dem Markt. A dónde voy → zum Markt.')
  ];

  /* ---------- Examen oral: piezas del texto ---------- */
  B.oral = [
    ord('Me llamo Ana y vivo en Madrid.', 'Ich heiße Ana und ich wohne in Madrid.', 'Dos frases unidas con und: cada una con su verbo en posición 2.'),
    ord('En la mañana tomo un café.', 'Morgens trinke ich einen Kaffee.', 'Morgens + verbo + ich.'),
    ord('Después voy a la universidad.', 'Dann fahre ich in die Uni.', 'Dann + verbo + ich.'),
    ord('Mi hermano se llama Carlos.', 'Mein Bruder heißt Carlos.', 'der Bruder → mein.'),
    ord('Los fines de semana me gusta jugar fútbol.', 'Am Wochenende spiele ich gern Fußball.', 'Am Wochenende + spiele + ich + gern…'),
    ord('Mi cumpleaños es el 15 de noviembre.', 'Ich habe am fünfzehnten November Geburtstag.', 'am + ordinal en -ten.'),
    ord('Mi comida favorita es la pizza.', 'Mein Lieblingsessen ist Pizza.', 'das Lieblingsessen → mein.'),
    ord('Puedo cocinar bien.', 'Ich kann gut kochen.', 'Modal en posición 2, infinitivo al final.')
  ];

  DE.ex14 = B;

  /* ---------- generador: ejercicios al azar del banco ---------- */
  function copia(o) { return JSON.parse(JSON.stringify(o)); }
  DE.gen.registrar('ex14-banco', function (n, cfg) {
    var temas = cfg.temas && cfg.temas.length ? cfg.temas : Object.keys(B), pool = [];
    temas.forEach(function (t) { (B[t] || []).forEach(function (e) { pool.push(e); }); });
    return DE.barajar(pool.slice()).slice(0, Math.min(n, pool.length)).map(copia);
  });
})();
