/* ============================================================
   data/entrenamiento-escritura.js — De palabras a párrafos
   ------------------------------------------------------------
   Doce niveles que suben de dificultad: ordenar palabras, frases
   cortas, preguntas, frases unidas y, al final, textos que redactas
   tú con corrección automática (tipo "redactar").
   Solo usa lo visto hasta el Kapitel 5 (A1): presente, sein/haben,
   Akkusativ, kein, verbo en 2.ª posición, hora, familia y rutina.
   ============================================================ */

(function () {
  'use strict';

  function ord(p, ok, extra, why, alt) {
    var e = { t: 'ordenar', p: p, ok: ok, extra: extra || [], why: why };
    if (alt) e.alt = alt;
    return e;
  }
  function esc(es, ok, why) { return { t: 'escribir', p: 'Escribe en alemán: ' + es, ok: ok, why: why }; }
  function mix(n, mezcla) { return { tipo: 'mixto', n: n, mezcla: mezcla }; }

  var MAYUS = ['Kaffee', 'Tee', 'Buch', 'Brot', 'Oma', 'Familie', 'Vater', 'Mutter', 'Bruder', 'Schwester', 'Deutsch', 'Uni'];

  DE.registrarLeccion({
    id: 'entrena-escritura',
    titulo: 'Entrenamiento: de palabras a párrafos',
    icono: 'jugar',
    grupo: 'Entrenamiento',
    color: 'rosa',
    resumen: 'Doce niveles que suben poco a poco: ordena palabras, forma frases, haz preguntas, une ideas y, al final, redacta párrafos completos con corrección automática.',
    vista: 'entrenador',

    datos: {
      intro: 'Empiezas ordenando fichas y terminas escribiendo un párrafo tuyo. En los niveles de redactar el texto lo corrijo con reglas ' +
             '(frases, mayúsculas, palabras clave); si todo sale en verde, cumples lo pedido, y siempre puedes ver un modelo para comparar. ' +
             'Solo uso lo que ya has visto hasta el Kapitel 5.',

      niveles: [

        { id: 'n1', dificultad: 'Fácil', titulo: 'Ordena las palabras',
          descripcion: 'Frases cortas de presentación: sujeto + verbo + resto.',
          ejercicios: [
            ord('Me llamo Nayeli.', 'Ich heiße Nayeli.', ['heißt'], 'ich + verbo en -e. El nombre va al final.'),
            ord('Vengo de Honduras.', 'Ich komme aus Honduras.', ['bin', 'von'], 'Origen: kommen + aus.'),
            ord('Vivo en Tegucigalpa.', 'Ich wohne in Tegucigalpa.', ['wohnst'], 'wohnen → ich wohne; lugar con in.'),
            ord('Soy estudiante.', 'Ich bin Studentin.', ['habe'], 'Profesión con sein, sin artículo.'),
            ord('Tengo un hermano.', 'Ich habe einen Bruder.', ['ein', 'bin'], 'haben pide Akkusativ: der Bruder → einen Bruder.'),
            ord('Bebo café.', 'Ich trinke Kaffee.', ['trinkt'], 'ich → trinke; Kaffee con mayúscula (sustantivo).'),
            ord('Aprendemos alemán.', 'Wir lernen Deutsch.', ['lernt'], 'wir → -en, igual que el infinitivo.'),
            ord('Mi madre trabaja.', 'Meine Mutter arbeitet.', ['Mein', 'arbeite'], 'die Mutter → meine; er/sie/es → arbeitet.')
          ] },

        { id: 'n2', dificultad: 'Fácil', titulo: 'Completa la frase',
          descripcion: 'Elige la forma correcta del verbo o el artículo.',
          auto: mix(10, [{ tipo: 'conj-frase', n: 6 }, { tipo: 'caso-indef', n: 4 }]) },

        { id: 'n3', dificultad: 'Básico', titulo: 'Traduce frases sobre ti',
          descripcion: 'Escribe frases cortas con ich, mein y meine.',
          ejercicios: [
            esc('Me llamo Nayeli.', ['Ich heiße Nayeli.', 'Mein Name ist Nayeli.'], 'Dos formas válidas: Ich heiße… / Mein Name ist…'),
            esc('Vengo de Honduras.', ['Ich komme aus Honduras.'], 'kommen + aus.'),
            esc('Vivo en Tegucigalpa.', ['Ich wohne in Tegucigalpa.'], 'wohnen + in + ciudad.'),
            esc('Tengo hambre.', ['Ich habe Hunger.'], 'En alemán el hambre se "tiene" (haben), no se "está".'),
            esc('Estudio alemán.', ['Ich lerne Deutsch.'], 'lernen = estudiar/aprender un idioma.'),
            esc('Hablo español e inglés.', ['Ich spreche Spanisch und Englisch.'], 'sprechen (ich spreche). Los idiomas llevan mayúscula.'),
            esc('Mi hermana vive en Frankfurt.', ['Meine Schwester wohnt in Frankfurt.'], 'die Schwester → meine; sie → wohnt.'),
            esc('Mi padre se llama Carlos.', ['Mein Vater heißt Carlos.'], 'der Vater → mein; er → heißt (ß: sin segunda s).')
          ] },

        { id: 'n4', dificultad: 'Básico', titulo: 'Con Akkusativ y kein',
          descripcion: 'Escribe frases con objeto directo y negativas.',
          ejercicios: [
            esc('Tengo un hermano.', ['Ich habe einen Bruder.'], 'haben + Akkusativ: der Bruder → einen.'),
            esc('No tengo coche.', ['Ich habe kein Auto.'], 'Negación de un sustantivo sin artículo → kein.'),
            esc('No tengo hermano.', ['Ich habe keinen Bruder.'], 'kein + Akkusativ masculino → keinen.'),
            esc('Necesito un café.', ['Ich brauche einen Kaffee.'], 'brauchen pide Akkusativ; der Kaffee → einen.'),
            esc('Como una manzana.', ['Ich esse einen Apfel.'], 'essen: ich esse. der Apfel → einen.'),
            esc('Compro un libro.', ['Ich kaufe ein Buch.'], 'das Buch no cambia en Akkusativ: ein.'),
            esc('Busco la estación.', ['Ich suche den Bahnhof.'], 'der Bahnhof → den (Akkusativ).'),
            esc('No tengo hambre.', ['Ich habe keinen Hunger.'], 'der Hunger → keinen Hunger.')
          ] },

        { id: 'n5', dificultad: 'Medio', titulo: 'El verbo siempre en 2.ª posición',
          descripcion: 'Si empiezas con un momento del día, el sujeto pasa detrás del verbo.',
          ejercicios: [
            ord('Hoy trabajo.', 'Heute arbeite ich.', ['Heute ich'], 'Heute ocupa la 1.ª posición: verbo 2.º, sujeto 3.º.'),
            ord('Mañana visito a mi abuela.', 'Morgen besuche ich meine Oma.', ['meinen'], 'Morgen + verbo + ich. die Oma → meine (Akkusativ no cambia).'),
            ord('A las ocho desayuno.', 'Um acht Uhr frühstücke ich.', ['frühstückst'], '"Um acht Uhr" cuenta como una sola posición.'),
            ord('Por la mañana me ducho.', 'Morgens dusche ich.', ['duschst'], 'Morgens + verbo + ich.'),
            ord('Después estudio en la biblioteca.', 'Dann lerne ich in der Bibliothek.', ['Dann ich'], 'Dann en 1.ª posición → lerne ich.'),
            ord('El domingo duermo hasta tarde.', 'Am Sonntag schlafe ich lange.', ['schläfst'], 'Am Sonntag + verbo + ich. ich schlafe (sin cambio de vocal).'),
            ord('El fin de semana visito a mi hermano.', 'Am Wochenende besuche ich meinen Bruder.', ['mein'], 'der Bruder en Akkusativ → meinen.'),
            ord('A las siete y cuarto bebo café.', 'Um Viertel nach sieben trinke ich Kaffee.', ['Viertel vor'], 'Viertel nach sieben = 7:15.')
          ] },

        { id: 'n6', dificultad: 'Medio', titulo: 'Haz preguntas',
          descripcion: 'Palabra interrogativa + verbo + sujeto.',
          ejercicios: [
            esc('¿Cómo te llamas?', ['Wie heißt du?'], 'du → heißt.'),
            esc('¿De dónde vienes?', ['Woher kommst du?'], 'woher = de dónde.'),
            esc('¿Dónde vives?', ['Wo wohnst du?'], 'wo = dónde (lugar).'),
            esc('¿Qué hora es?', ['Wie spät ist es?', 'Wie viel Uhr ist es?'], 'Dos formas válidas.'),
            esc('¿Cuándo empieza el curso?', ['Wann beginnt der Kurs?'], 'wann = cuándo; der Kurs va al final.'),
            esc('¿A qué hora desayunas?', ['Um wie viel Uhr frühstückst du?', 'Wann frühstückst du?'], 'Um wie viel Uhr = a qué hora.'),
            esc('¿Tienes un hermano?', ['Hast du einen Bruder?'], 'Sin palabra interrogativa: el verbo va primero.'),
            esc('¿Qué bebes?', ['Was trinkst du?'], 'was = qué; du → trinkst.')
          ] },

        { id: 'n7', dificultad: 'Medio', titulo: 'Une ideas: und, aber, dann',
          descripcion: 'Con und y aber el verbo sigue en su lugar; con dann el verbo va antes del sujeto.',
          ejercicios: [
            ord('Como una manzana y bebo agua.', 'Ich esse einen Apfel und ich trinke Wasser.', ['trinkt'], 'und une dos frases completas, cada una con su sujeto y verbo.'),
            ord('Tomo café, pero no como pan.', 'Ich trinke Kaffee, aber ich esse kein Brot.', ['keinen'], 'aber = pero. das Brot → kein Brot.'),
            ord('Estudio alemán y leo un libro.', 'Ich lerne Deutsch und ich lese ein Buch.', ['liest'], 'ich → lese.'),
            ord('Ella tiene un hermano y una hermana.', 'Sie hat einen Bruder und eine Schwester.', ['habe'], 'sie → hat. Solo el masculino cambia a einen.'),
            ord('No tengo hermano, pero tengo una hermana.', 'Ich habe keinen Bruder, aber ich habe eine Schwester.', ['kein'], 'keinen (masc. Akkusativ) / eine (fem.).'),
            ord('Primero desayuno, después estudio alemán.', 'Zuerst frühstücke ich, dann lerne ich Deutsch.', ['Dann ich'], 'Zuerst y dann ocupan la 1.ª posición: verbo + ich.'),
            ord('Vivo en Honduras, pero estudio alemán.', 'Ich wohne in Honduras, aber ich lerne Deutsch.', ['komme'], 'Dos frases unidas con aber.'),
            ord('Me ducho y después desayuno.', 'Ich dusche und dann frühstücke ich.', ['duschst'], 'Tras und, dann ocupa la 1.ª posición de la 2.ª frase.')
          ] },

        { id: 'n8', dificultad: 'Difícil', titulo: 'Mini-textos con huecos',
          descripcion: 'Completa un texto corto con las palabras que faltan.',
          ejercicios: [
            { t: 'completar', p: 'Completa la presentación.',
              partes: ['Hallo! Ich ', { ok: ['heiße'], ancho: 8 }, ' Nayeli. Ich ', { ok: ['komme'], ancho: 8 }, ' aus Honduras und ich ',
                { ok: ['wohne'], ancho: 8 }, ' in Tegucigalpa. Ich ', { ok: ['lerne'], ancho: 8 }, ' Deutsch. Ich habe ', { ok: ['einen'], ancho: 8 }, ' Bruder und eine Schwester.'],
              sinMayus: true,
              why: 'heißen, kommen, wohnen y lernen con ich → -e. haben + Akkusativ masculino: einen Bruder.' },
            { t: 'completar', p: 'Completa el día de Kaan (cap. 5).',
              partes: ['Am Morgen ', { ok: ['duscht'], ancho: 8 }, ' Kaan. Dann ', { ok: ['frühstückt'], ancho: 11 }, ' er und ', { ok: ['liest'], ancho: 7 },
                ' Nachrichten. Er ', { ok: ['fährt'], ancho: 7 }, ' in die Uni. Am Nachmittag ', { ok: ['trifft'], ancho: 7 }, ' er Marie.'],
              sinMayus: true,
              why: 'er → -t. Con cambio de vocal: lesen → liest, fahren → fährt, treffen → trifft.' },
            { t: 'completar', p: 'Completa las citas.',
              partes: ['Der Kurs beginnt ', { ok: ['um'], ancho: 5 }, ' halb neun. Ich frühstücke ', { ok: ['um'], ancho: 5 }, ' sieben Uhr. Am Sonntag schlafe ich ',
                { ok: ['lange'], ancho: 8 }, '.'],
              sinMayus: true,
              why: 'Hora → um. lange schlafen = dormir hasta tarde.' }
          ] },

        { id: 'n9', dificultad: 'Difícil', titulo: 'Redacta: preséntate',
          descripcion: 'Escribe tu presentación (al menos 4 frases).',
          ejercicios: [
            { t: 'redactar', p: 'Preséntate: tu nombre, de dónde eres, dónde vives y qué estudias. Mínimo 4 frases.',
              pista: 'Ich heiße … / Ich komme aus … / Ich wohne in … / Ich lerne …',
              min: { frases: 4, palabras: 14 }, mayus: MAYUS,
              debe: [
                { etq: 'Dices tu nombre (Ich heiße… / Mein Name ist…).', re: /ich heisse|mein name ist/ },
                { etq: 'Dices de dónde eres (Ich komme aus…).', re: /ich komme aus|ich bin aus/ },
                { etq: 'Dices dónde vives (Ich wohne in…).', re: /ich wohne in/ },
                { etq: 'Hablas de lo que aprendes o hablas (lerne / spreche).', re: /ich (lerne|spreche)/ }
              ],
              modelo: 'Hallo! Ich heiße Nayeli. Ich komme aus Honduras. Ich wohne in Tegucigalpa. Ich lerne Deutsch.',
              why: 'Cuatro datos básicos con ich + verbo en -e.' }
          ] },

        { id: 'n10', dificultad: 'Difícil', titulo: 'Redacta: tu día',
          descripcion: 'Cuenta tu rutina con horas (al menos 5 frases).',
          ejercicios: [
            { t: 'redactar', p: 'Cuenta tu día: qué haces por la mañana, a qué hora y qué haces después. Mínimo 5 frases.',
              pista: 'Morgens … ich. / Um … Uhr … ich. / Dann … ich. (verbo en 2.ª posición)',
              min: { frases: 5, palabras: 25 }, mayus: MAYUS,
              debe: [
                { etq: 'Dices una hora con "um" (Um acht Uhr, Um Viertel nach sieben…).', re: /\bum\b/ },
                { etq: 'Usas un verbo de rutina (frühstücken, duschen, lernen, lesen, fahren, trinken, essen…).', re: /(fruehstuecke|dusche|lerne|lese|fahre|trinke|esse|arbeite|gehe)/ },
                { etq: 'Ordenas el día con dann / morgens / am Morgen / am Nachmittag / am Abend.', re: /\b(dann|morgens|abends|nachmittags|am morgen|am nachmittag|am abend|zuerst)\b/ },
                { etq: 'Hablas de ti con ich.', re: /\bich\b/ }
              ],
              modelo: 'Mein Tag ist lang. Morgens dusche ich und um Viertel nach sieben frühstücke ich. Um acht Uhr fahre ich in die Uni. Dann lerne ich Deutsch. Am Abend lese ich ein Buch.',
              why: 'Cada frase tiene el verbo en 2.ª posición, aunque empiece con un momento del día o con una hora.' }
          ] },

        { id: 'n11', dificultad: 'Experto', titulo: 'Redacta: tu familia',
          descripcion: 'Describe a tu familia (al menos 6 frases, con und o aber).',
          ejercicios: [
            { t: 'redactar', p: 'Describe tu familia (real o inventada): quiénes son, cómo se llaman y dónde viven. Mínimo 6 frases.',
              pista: 'Mein Vater heißt … / Ich habe einen Bruder und eine Schwester. / Meine Schwester wohnt in … / mein Bruder, aber meine Schwester…',
              min: { frases: 6, palabras: 32 }, mayus: MAYUS,
              debe: [
                { etq: 'Nombras a un familiar con mein / meine (mein Vater, meine Mutter, mein Bruder…).', re: /\b(mein|meine|meinen) (vater|mutter|bruder|schwester|mann|frau|sohn|tochter|oma|opa|kinder)/ },
                { etq: 'Dices cómo se llama alguien (heißt) o dónde vive/trabaja (wohnt / arbeitet).', re: /(heisst|wohnt|arbeitet)/ },
                { etq: 'Usas haben con un objeto (habe einen / eine / keinen / zwei…).', re: /\b(habe|hat) (einen|eine|ein|keinen|keine|kein|zwei|drei)\b/ },
                { etq: 'Unes ideas con und o aber.', re: /\b(und|aber)\b/ }
              ],
              modelo: 'Das ist meine Familie. Mein Vater heißt Carlos und meine Mutter heißt Ana. Ich habe einen Bruder und eine Schwester. Mein Bruder wohnt in Frankfurt, aber meine Schwester wohnt in Tegucigalpa. Am Wochenende besuche ich meine Oma. Ich habe keinen Hund.',
              why: 'Posesivos mein/meine, haben + Akkusativ y frases unidas con und / aber.' }
          ] },

        { id: 'n12', dificultad: 'Maestro', titulo: 'Redacta: un párrafo completo',
          descripcion: 'Un texto de 8 o más frases sobre tu domingo, con horas y conectores.',
          ejercicios: [
            { t: 'redactar', p: 'Escribe un párrafo sobre tu domingo (o tu fin de semana): qué haces, a qué hora, con quién. Mínimo 8 frases.',
              pista: 'Am Sonntag … ich. / Um halb neun … ich. / Dann … ich. / Ich besuche … / Wir trinken …, aber wir essen kein …',
              min: { frases: 8, palabras: 45 }, mayus: MAYUS,
              debe: [
                { etq: 'Empiezas o sitúas el texto con Am Sonntag / Am Wochenende / Am Samstag / Heute.', re: /\b(am sonntag|am samstag|am wochenende|heute)\b/ },
                { etq: 'Dices al menos una hora con "um".', re: /\bum\b/ },
                { etq: 'Usas "dann" para ordenar acciones.', re: /\bdann\b/ },
                { etq: 'Unes ideas con und o aber.', re: /\b(und|aber)\b/ },
                { etq: 'Usas al menos un objeto con Akkusativ (einen / eine / ein / meinen / meine / keinen / kein / den).', re: /\b(einen|eine|ein|meinen|meine|mein|keinen|keine|kein|den) [a-z]+/ }
              ],
              modelo: 'Am Sonntag schlafe ich lange. Um halb neun frühstücke ich und ich trinke einen Kaffee. Dann lese ich ein Buch. Um zwölf Uhr besuche ich meine Oma. Am Nachmittag treffe ich meine Freundin. Wir trinken Tee, aber wir essen kein Brot. Am Abend lerne ich Deutsch. Dann schlafe ich.',
              why: 'Un párrafo es una cadena de frases cortas bien ordenadas: momento + verbo + sujeto, conectadas con und, aber y dann.' }
          ] }
      ]
    }
  });
})();
