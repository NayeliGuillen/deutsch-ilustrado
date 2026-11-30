/* ============================================================
   data/entrenamiento-nom-akk.js — Nominativ y Akkusativ (entrenador)
   ------------------------------------------------------------
   Ocho niveles que se abren de uno en uno; 90 % o más.
   Las frases se generan al azar (core/generadores-casos.js).
   ============================================================ */

(function () {
  'use strict';

  function op(p, ok, otros, why, extra) {
    var e = { t: 'opcion', p: p, ops: [ok].concat(otros), ok: 0, why: why };
    if (extra) for (var k in extra) e[k] = extra[k];
    return e;
  }
  function mix(n, mezcla) { return { tipo: 'mixto', n: n, mezcla: mezcla }; }

  DE.registrarLeccion({
    id: 'nom-akk-entrenamiento',
    titulo: 'Nominativ y Akkusativ · Entrenamiento',
    icono: 'jugar',
    grupo: 'Gramática esencial',
    color: 'azul',
    resumen: 'Ocho niveles: wer / wen, solo el masculino cambia, ein / einen, verbos con y sin objeto, pronombres, sein vs haben y práctica ilimitada.',
    vista: 'entrenador',

    datos: {
      intro: 'Entrena a hacer las dos preguntas (wer? / wen o was?). Las frases son distintas cada vez. 90 % o más para abrir el siguiente nivel.',

      niveles: [
        { id: 'n1', dificultad: 'Fácil', titulo: '¿Wer? o ¿Wen / Was?', descripcion: 'Encuentra el sujeto y el objeto de la frase.',
          ejercicios: [
            op('Kaan trifft Marie. ¿Quién es el sujeto (wer)?', 'Kaan', ['Marie', 'trifft', 'nadie'], 'Wer trifft? → Kaan. Es el Nominativ.'),
            op('Kaan trifft Marie. ¿Cuál es el objeto (wen)?', 'Marie', ['Kaan', 'trifft', 'ninguno'], 'Wen trifft Kaan? → Marie. Es el Akkusativ.'),
            op('Wen o was pregunta por…', 'el objeto (Akkusativ)', ['el sujeto (Nominativ)', 'el verbo', 'el lugar'], 'Wen/Was + verbo + sujeto = objeto directo.')
          ],
          auto: mix(8, [{ tipo: 'caso-rol', n: 8 }]) },

        { id: 'n2', dificultad: 'Fácil', titulo: 'Solo el masculino cambia', descripcion: 'der → den en Akkusativ; die y das no cambian.',
          ejercicios: [
            op('En Akkusativ, ¿qué artículo cambia?', 'der → den', ['die → dei', 'das → dem', 'ninguno'], 'Solo el masculino: der → den.')
          ],
          auto: mix(10, [{ tipo: 'caso-articulo', n: 10, modo: 'akk' }]) },

        { id: 'n3', dificultad: 'Fácil', titulo: 'ein → einen', descripcion: 'El artículo indefinido en Akkusativ.',
          auto: mix(10, [{ tipo: 'caso-indef', n: 10, modo: 'akk' }]) },

        { id: 'n4', dificultad: 'Medio', titulo: '¿Pide Akkusativ este verbo?', descripcion: 'Verbos con y sin objeto directo.',
          ejercicios: [
            { t: 'clasificar', p: 'Clasifica cada verbo: ¿lleva objeto (Akkusativ) o no?',
              cajas: [{ etiqueta: 'pide Akkusativ', color: 'azul' }, { etiqueta: 'sin objeto / sein', color: 'naranja' }],
              items: [{ t: 'haben', c: 0 }, { t: 'brauchen', c: 0 }, { t: 'suchen', c: 0 }, { t: 'kaufen', c: 0 }, { t: 'lesen', c: 0 }, { t: 'besuchen', c: 0 },
                { t: 'sein', c: 1 }, { t: 'heißen', c: 1 }, { t: 'gehen', c: 1 }, { t: 'kommen', c: 1 }, { t: 'wohnen', c: 1 }, { t: 'schlafen', c: 1 }],
              why: 'haben, brauchen, suchen, kaufen, lesen y besuchen contestan wen/was. sein y heißen llevan Nominativ; gehen, kommen, wohnen y schlafen no tienen objeto.' },
            op('Ich bin ___ Student. (der Student)', 'ein', ['einen', 'eine', 'einem'], 'sein: dos lados iguales = Nominativ.'),
            op('Ich habe ___ Bruder. (der Bruder)', 'einen', ['ein', 'eine', 'einem'], 'haben pide Akkusativ; masculino: ein → einen.'),
            op('Er heißt Kaan. ¿Hay objeto directo?', 'No, heißen lleva Nominativ', ['Sí, Kaan es Akkusativ', 'Sí, er es Akkusativ', 'No hay verbo'], 'heißen funciona como sein.'),
            op('Es gibt ___ Park in der Nähe. (der Park)', 'einen', ['ein', 'eine', 'der'], '"es gibt" siempre pide Akkusativ.'),
            op('Truco español: "Veo el libro" → "lo veo". ¿Qué indica?', 'objeto directo (Akkusativ)', ['sujeto (Nominativ)', 'lugar', 'tiempo'], 'Si puedes cambiarlo por lo/la/los/las, es objeto directo.')
          ],
          auto: mix(6, [{ tipo: 'caso-indef', n: 6 }]) },

        { id: 'n5', dificultad: 'Medio', titulo: 'mich, dich, ihn, uns, euch', descripcion: 'Los pronombres también cambian.',
          ejercicios: [
            op('ich → ?', 'mich', ['mir', 'mein', 'ich'], 'Akkusativ de ich: mich.'),
            op('er → ?', 'ihn', ['ihm', 'er', 'ihr'], 'Akkusativ de er: ihn.'),
            op('"Tú me tienes" en alemán:', 'Du hast mich.', ['Du hast ich.', 'Du hast mir.', 'Du habe mich.'], 'Objeto: ich → mich.')
          ],
          auto: mix(8, [{ tipo: 'caso-pronombre', n: 8 }]) },

        { id: 'n6', dificultad: 'Medio', titulo: 'Das ist … / Ich habe …', descripcion: 'Con sein, Nominativ; con haben, Akkusativ.',
          ejercicios: [
            op('Das ist ___ Bahnhof.', 'ein', ['einen', 'eine', 'einem'], 'sein → Nominativ. Aunque Bahnhof sea masculino, no cambia.'),
            op('Ich suche ___ Bahnhof.', 'einen', ['ein', 'eine', 'einem'], 'suchen pide Akkusativ.')
          ],
          auto: mix(12, [{ tipo: 'caso-indef', n: 6 }, { tipo: 'caso-articulo', n: 6 }]) },

        { id: 'n7', dificultad: 'Difícil', titulo: 'Orden de la frase', descripcion: 'El verbo en posición 2; el objeto puede ir primero.',
          ejercicios: [
            { t: 'ordenar', p: 'Ordena: El hombre ve al perro.', ok: 'Der Mann sieht den Hund.', extra: ['dem'], why: 'Sujeto + verbo + objeto. den Hund = Akkusativ.' },
            { t: 'ordenar', p: 'Ordena (el objeto primero): Al perro lo ve el hombre.', ok: 'Den Hund sieht der Mann.', extra: [], why: 'El verbo sigue en posición 2; "den" marca el objeto.' },
            { t: 'ordenar', p: 'Ordena: Yo busco un bolígrafo. (der Stift)', ok: 'Ich suche einen Stift.', extra: ['ein'], why: 'suchen + Akkusativ; masculino: einen.' },
            { t: 'ordenar', p: 'Ordena: Eso es un café. (der Kaffee)', ok: 'Das ist ein Kaffee.', extra: ['einen'], why: 'sein → Nominativ: ein.' },
            op('Den Apfel isst das Kind. ¿Quién come?', 'das Kind', ['den Apfel', 'nadie', 'el Apfel y el Kind'], 'Den = objeto (Akkusativ); el sujeto es das Kind.')
          ],
          auto: mix(6, [{ tipo: 'caso-rol', n: 6 }]) },

        { id: 'n8', dificultad: 'Maestro', titulo: 'Práctica ilimitada', descripcion: 'Todo mezclado, sin límite.',
          partida: 10,
          auto: mix(30, [{ tipo: 'caso-rol', n: 8 }, { tipo: 'caso-articulo', n: 8 }, { tipo: 'caso-indef', n: 8 }, { tipo: 'caso-pronombre', n: 6 }]) }
      ]
    }
  });
})();
