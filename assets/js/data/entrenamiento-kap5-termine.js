/* ============================================================
   data/entrenamiento-kap5-termine.js — Familie und Termine (entrenador)
   ------------------------------------------------------------
   Cuatro niveles; 90 % o más para abrir el siguiente.
   ============================================================ */

(function () {
  'use strict';

  function op(p, ok, otros, why, extra) {
    var e = { t: 'opcion', p: p, ops: [ok].concat(otros), ok: 0, why: why };
    if (extra) for (var k in extra) e[k] = extra[k];
    return e;
  }
  function esc(p, ok, why) { return { t: 'escribir', p: p, ok: ok, why: why }; }

  DE.registrarLeccion({
    id: 'k5-termine-entrenamiento',
    titulo: 'Kap. 5 · Familie und Termine · Entrenamiento',
    icono: 'jugar',
    grupo: 'Libro · Kapitel 5',
    color: 'naranja',
    resumen: 'Cuatro niveles: am / um / von … bis, el calendario de los Dobart, mein / meine y la "r" final.',
    vista: 'entrenador',

    datos: {
      intro: 'Practica los Termine (citas), la familia y la pronunciación de la "r". 90 % o más para pasar de nivel.',
      niveles: [
        { id: 'n1', dificultad: 'Fácil', titulo: 'am, um o von … bis', descripcion: 'Elige la palabra correcta para el día, la hora y la duración.',
          ejercicios: [
            op('Der Kurs beginnt ___ Montag.', 'am', ['um', 'in', 'bis'], 'Día de la semana → am.'),
            op('Der Kurs beginnt ___ neun Uhr.', 'um', ['am', 'in', 'von'], 'Hora → um.'),
            op('Ich arbeite ___ 9 ___ 17 Uhr.', 'von … bis', ['um … am', 'am … um', 'bis … von'], 'Duración → von … bis.'),
            op('___ Vormittag habe ich Unterricht.', 'Am', ['Um', 'Von', 'Bis'], 'Momentos del día (Vormittag, Abend) → am.'),
            op('Hannes ist ___ Sonntag ___ Dienstag in Hamburg.', 'von … bis', ['am … um', 'um … am', 'bis … von'], 'Duración entre dos días → von … bis.'),
            op('Wir treffen uns ___ Viertel nach vier.', 'um', ['am', 'von', 'bis'], 'Con una hora (aunque sea Viertel nach vier) → um.'),
            op('"Wann?" pregunta por…', 'cuándo (día u hora)', ['cuánto dura', 'dónde', 'quién'], 'Wann? = cuándo. Wie lange? = cuánto tiempo.'),
            op('"Wie lange?" pregunta por…', 'la duración', ['la hora exacta', 'el lugar', 'el día'], 'Wie lange? = ¿cuánto tiempo?')
          ] },
        { id: 'n2', dificultad: 'Medio', titulo: 'El calendario de los Dobart', descripcion: 'Preguntas sobre la agenda de la familia (p. 57).',
          ejercicios: [
            op('Wann hat Florian Training?', 'Am Montag um Viertel vor fünf.', ['Am Dienstag um halb fünf.', 'Am Samstag um zwei.', 'Am Freitag um neun.'], 'Mo 5: 16:45 Training = Viertel vor fünf.'),
            op('Wann spielt Florian? (Spiel)', 'Am Samstag um zwei Uhr.', ['Am Montag um fünf.', 'Am Freitag um neun.', 'Am Dienstag um halb fünf.'], 'Sa 3: 14:00 Spiel = zwei Uhr (de calle).'),
            op('Wann hat Lena Geigenunterricht?', 'Am Montag um fünf Uhr.', ['Am Samstag um zwei Uhr.', 'Am Dienstag um halb fünf.', 'Am Freitag um neun Uhr.'], 'Mo 5: 17:00 Geige = fünf Uhr.'),
            op('Wann hat Florian Trompetenunterricht?', 'Am Dienstag um halb fünf.', ['Am Montag um halb fünf.', 'Am Dienstag um halb sechs.', 'Am Samstag um halb fünf.'], 'Di 6: 16:30 = halb fünf (hacia las 5).'),
            op('Wie lange arbeitet Mara am Freitag?', 'Von neun bis siebzehn Uhr.', ['Von sieben bis vierzehn Uhr.', 'Von neun bis vierzehn Uhr.', 'Von sieben bis siebzehn Uhr.'], 'Fr 2: Arbeit 9:00–17:00.'),
            op('Wie lange ist Hannes in Hamburg?', 'Von Sonntag bis Dienstag.', ['Von Freitag bis Sonntag.', 'Von Montag bis Mittwoch.', 'Nur am Sonntag.'], 'So 4, Mo 5 y Di 6 = Hamburg.'),
            esc('Escribe: Florian tiene entrenamiento el lunes a las cinco menos cuarto (Viertel vor fünf).', ['am montag um viertel vor fünf', 'florian hat am montag um viertel vor fünf training'], 'am + día, um + hora.')
          ] },
        { id: 'n3', dificultad: 'Medio', titulo: 'mein / meine', descripcion: 'Posesivos con la familia.',
          ejercicios: [
            { t: 'completar', p: 'Completa el texto de Mara.',
              partes: ['Ich bin Ärztin. ', { ok: ['Mein'], ancho: 6 }, ' Sohn heißt Florian, ', { ok: ['meine'], ancho: 7 }, ' Tochter heißt Lena. ',
                { ok: ['Mein'], ancho: 6 }, ' Mann heißt Hannes. Am Wochenende besuche ich ', { ok: ['meinen'], ancho: 8 }, ' Bruder und ',
                { ok: ['meine'], ancho: 7 }, ' Schwester.'],
              sinMayus: true,
              why: 'der Sohn → mein; die Tochter → meine; der Mann → mein. Besuchen pide Akkusativ: meinen Bruder (masculino cambia), meine Schwester (femenino no cambia).' },
            op('Das ist ___ Kind. (das Kind)', 'mein', ['meine', 'meinen', 'meins'], 'das + Nominativ → mein.'),
            op('Ich besuche ___ Vater. (der Vater, Akkusativ)', 'meinen', ['mein', 'meine', 'meiner'], 'Masculino + Akkusativ → meinen.'),
            op('Das sind ___ Kinder. (plural)', 'meine', ['mein', 'meinen', 'meinem'], 'Plural → meine.'),
            op('Ich sehe ___ Mutter oft. (die Mutter, Akkusativ)', 'meine', ['mein', 'meinen', 'meiner'], 'Femenino no cambia en Akkusativ: meine.'),
            esc('Escribe en alemán: Mi hermana vive en Kiel.', ['meine schwester wohnt in kiel'], 'die Schwester → meine; wohnen → wohnt.')
          ] },
        { id: 'n4', dificultad: 'Medio', titulo: 'La "r" final', descripcion: '¿Suena como "r" o como "a"?',
          ejercicios: [
            { t: 'clasificar', p: 'Clasifica cada palabra por cómo suena su "r" final o de sílaba.',
              cajas: [{ etiqueta: 'suena "r"', color: 'azul' }, { etiqueta: 'suena "a"', color: 'naranja' }],
              items: [{ t: 'hören', c: 0 }, { t: 'Büro', c: 0 }, { t: 'Trompete', c: 0 }, { t: 'treffen', c: 0 },
                { t: 'Vater', c: 1 }, { t: 'Schwester', c: 1 }, { t: 'Computer', c: 1 }, { t: 'Uhr', c: 1 }],
              why: 'Regla: "r" o "er" al final de palabra/sílaba → "a". Antes de vocal (hö-ren, Bü-ro) → r.' },
            op('¿Cómo suena "Vater"?', 'FAA-ta', ['FAA-ter', 'BAA-ter', 'VAA-der'], 'v = f; la -er final suena "a".', { audio: 'Vater' }),
            op('¿Cómo suena "Uhr"?', 'UUA', ['UUR', 'UUER', 'JUUR'], 'u larga + a corta; la r casi desaparece.', { audio: 'Uhr' }),
            op('¿Qué sonido tiene la -er de "Schwester"?', 'una "a" relajada', ['una "r" vibrante', 'una "e" larga', 'una "j"'], 'El sufijo -er suena a final de palabra como "a".', { audio: 'Schwester' })
          ] }
      ]
    }
  });
})();
