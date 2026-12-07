/* ============================================================
   data/entrenamiento-clase-alltag.js — Alltag und Familie (entrenador)
   ------------------------------------------------------------
   Seis niveles que se abren de uno en uno; 90 % o más.
   ============================================================ */

(function () {
  'use strict';
  function op(p, ok, otros, why) { return { t: 'opcion', p: p, ops: [ok].concat(otros), ok: 0, why: why }; }
  function mix(mezcla) { return { tipo: 'mixto', n: mezcla.reduce(function (a, x) { return a + x.n; }, 0), mezcla: mezcla }; }

  DE.registrarLeccion({
    id: 'alltag-familia-entrenamiento',
    titulo: 'Alltag und Familie · Entrenamiento',
    icono: 'jugar',
    grupo: 'Libro · Kapitel 5',
    color: 'rosa',
    resumen: 'Seis niveles: la familia, el verbo en posición 2, cambio de vocal, morgens / am Morgen y práctica ilimitada.',
    vista: 'entrenador',

    datos: {
      intro: 'Practica la familia y cómo contar tu día. 90 % o más para pasar de nivel.',
      niveles: [
        { id: 'n1', dificultad: 'Fácil', titulo: 'La familia', descripcion: 'Parientes y su significado.',
          ejercicios: [
            op('der Vater =', 'el padre', ['el hermano', 'el abuelo', 'el tío'], 'der Vater = padre.'),
            op('die Großmutter =', 'la abuela', ['la madre', 'la tía', 'la hermana'], 'Großmutter = Oma = abuela.'),
            op('die Geschwister =', 'los hermanos (hermanos y hermanas)', ['los padres', 'los hijos', 'los primos'], 'Solo plural.'),
            op('der Onkel =', 'el tío', ['el sobrino', 'el primo', 'el abuelo'], 'der Onkel.'),
            op('die Nichte =', 'la sobrina', ['la prima', 'la nieta', 'la tía'], 'die Nichte = sobrina.'),
            op('der Sohn =', 'el hijo', ['el nieto', 'el hermano', 'el sobrino'], 'der Sohn.'),
            op('Sohn + Tochter = die ___', 'Kinder', ['Eltern', 'Geschwister', 'Großeltern'], 'die Kinder = hijos.'),
            op('Das Mädchen es…', 'das', ['die', 'der', 'plural'], 'Diminutivo -chen → neutro.'),
            op('Opa + Oma = die ___', 'Großeltern', ['Eltern', 'Kinder', 'Verwandten'], 'die Großeltern.'),
            op('"Mi tía" =', 'meine Tante', ['mein Tante', 'meinen Tante', 'meine Onkel'], 'die Tante → meine.')
          ] },
        { id: 'n2', dificultad: 'Medio', titulo: 'Cambio de vocal', descripcion: 'er schläft, er isst, er liest… Elige la forma correcta.',
          auto: mix([{ tipo: 'v2-vocal', n: 10 }]) },
        { id: 'n3', dificultad: 'Medio', titulo: 'morgens o am Morgen', descripcion: '"siempre" va sin am y con -s.',
          ejercicios: [
            op('En las mañanas (siempre): ___ trinke ich Kaffee.', 'Morgens', ['Am morgens', 'Am Morgens', 'Morgen'], 'Siempre → morgens, sin "am".'),
            op('Esta mañana (un día): ___ trinke ich Kaffee.', 'Am Morgen', ['Morgens', 'Mittags', 'In Morgen'], 'Un día → am Morgen.'),
            op('Todas las noches: ___ sehe ich einen Film.', 'Abends', ['Am abends', 'Abend', 'In Abend'], 'abends.'),
            op('"Los lunes" =', 'montags', ['am Montags', 'Montag', 'in Montag'], 'montags.'),
            op('"Al mediodía (siempre)" =', 'mittags', ['am mittags', 'Mittag', 'im Mittag'], 'mittags.'),
            op('"De madrugada" =', 'nachts', ['am Nacht', 'Nacht', 'in Nachts'], 'nachts.'),
            op('"El sábado (esta vez)" =', 'am Samstag', ['samstags', 'um Samstag', 'in Samstag'], 'Un día concreto → am.'),
            op('"Gute Nacht" es correcto porque Nacht es…', 'die', ['der', 'das', 'plural'], 'die Nacht → gute.')
          ] },
        { id: 'n4', dificultad: 'Difícil', titulo: 'Ordena: verbo en posición 2', descripcion: 'Sujeto detrás del verbo cuando empiezas con otra cosa.',
          auto: mix([{ tipo: 'v2-ordenar', n: 8 }]) },
        { id: 'n5', dificultad: 'Difícil', titulo: 'gehen o fahren · in o zu', descripcion: 'Elige el verbo y la preposición.',
          ejercicios: [
            op('Er ___ mit dem Bus in die Uni.', 'fährt', ['geht', 'fahrt', 'gehen'], 'Con bus → fahren; er fährt.'),
            op('Ich ___ ins Büro. (a pie)', 'gehe', ['fahre', 'gehst', 'gehen'], 'A pie → gehen.'),
            op('Ich gehe ___ Uni.', 'zur', ['zum', 'zu', 'ins'], 'zu + der = zur (die Uni).'),
            op('Er lernt ___ der Bibliothek. (¿dónde?)', 'in', ['auf', 'zu', 'nach'], 'Lugar cerrado → in.'),
            op('Wir spielen ___ dem Fußballplatz.', 'auf', ['in', 'zu', 'nach'], 'Superficie abierta → auf.'),
            op('Kaan ___ Marie. (er trifft)', 'trifft', ['triffst', 'treffe', 'treffen'], 'treffen → er trifft.')
          ] },
        { id: 'n6', dificultad: 'Experto', titulo: 'Maestro de Alltag und Familie', descripcion: 'Un poco de todo.',
          auto: mix([{ tipo: 'v2-vocal', n: 6 }, { tipo: 'v2-ordenar', n: 5 }, { tipo: 'poses-forma', n: 5 }, { tipo: 'poses-escribir', n: 4 }]) }
      ]
    }
  });
})();
