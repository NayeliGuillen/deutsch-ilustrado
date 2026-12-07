/* ============================================================
   data/entrenamiento-kap5-modalverben.js — Modalverben (entrenador)
   ------------------------------------------------------------
   Seis niveles que se abren de uno en uno; 90 % o más.
   Las frases se generan al azar (core/modales.js).
   ============================================================ */

(function () {
  'use strict';

  function op(p, ok, otros, why) { return { t: 'opcion', p: p, ops: [ok].concat(otros), ok: 0, why: why }; }
  function mix(mezcla) { return { tipo: 'mixto', n: mezcla.reduce(function (a, x) { return a + x.n; }, 0), mezcla: mezcla }; }

  DE.registrarLeccion({
    id: 'k5-modalverben-entrenamiento',
    titulo: 'Kap. 5 · Modalverben · Entrenamiento',
    icono: 'jugar',
    grupo: 'Libro · Kapitel 5',
    color: 'indigo',
    resumen: 'Seis niveles: significado, conjugación, infinitivo al final, orden de la frase y práctica ilimitada.',
    vista: 'entrenador',

    datos: {
      intro: 'El modal va en 2.ª posición y conjugado; el otro verbo, al final y en infinitivo. 90 % o más para pasar de nivel.',
      niveles: [
        { id: 'n1', dificultad: 'Fácil', titulo: '¿Qué significa?', descripcion: 'können, müssen, wollen, sollen, dürfen y mögen.',
          ejercicios: [
            op('können significa…', 'poder / saber hacer', ['tener que', 'querer', 'tener permiso'], 'können = poder.'),
            op('müssen significa…', 'tener que', ['poder', 'querer', 'gustar'], 'müssen = tener que.'),
            op('wollen significa…', 'querer (hacer algo)', ['tener que', 'poder', 'deber'], 'wollen = querer.'),
            op('sollen significa…', 'deber / se supone que', ['querer', 'poder', 'gustar'], 'sollen = deber.'),
            op('dürfen significa…', 'tener permiso', ['tener que', 'querer', 'saber'], 'dürfen = tener permiso.'),
            op('mögen significa…', 'gustar', ['poder', 'tener permiso', 'tener que'], 'mögen = gustar.'),
            op('"Tengo que trabajar" = Ich ___ arbeiten.', 'muss', ['kann', 'will', 'darf'], 'tener que → müssen: ich muss.'),
            op('"No puedo venir" = Ich ___ nicht kommen.', 'kann', ['muss', 'will', 'mag'], 'poder → können: ich kann.'),
            op('"Quiero dormir" = Ich ___ schlafen.', 'will', ['kann', 'muss', 'soll'], 'querer → wollen: ich will.'),
            op('"Aquí no se puede fumar" (prohibido) = Hier ___ man nicht rauchen.', 'darf', ['kann', 'muss', 'will'], 'Permiso/prohibición → dürfen: man darf nicht.')
          ] },
        { id: 'n2', dificultad: 'Fácil', titulo: 'Conjuga können', descripcion: 'ich kann · du kannst · wir können…',
          auto: mix([{ tipo: 'modal-forma', n: 10, modales: ['können'] }]) },
        { id: 'n3', dificultad: 'Medio', titulo: 'können, müssen, wollen', descripcion: 'Los tres del Kursbuch.',
          auto: mix([{ tipo: 'modal-forma', n: 10 }]) },
        { id: 'n4', dificultad: 'Medio', titulo: 'El infinitivo al final', descripcion: 'El segundo verbo se queda en infinitivo (sin zu).',
          auto: mix([{ tipo: 'modal-verbo', n: 10 }]) },
        { id: 'n5', dificultad: 'Difícil', titulo: 'Ordena la frase', descripcion: 'Modal en 2.ª posición, infinitivo al final.',
          auto: mix([{ tipo: 'modal-orden', n: 8 }, { tipo: 'modal-escribir', n: 4 }]) },
        { id: 'n6', dificultad: 'Experto', titulo: 'Maestro de los modales', descripcion: 'Los seis modales, sin ayudas.',
          auto: mix([{ tipo: 'modal-forma', n: 5, modales: ['können', 'müssen', 'wollen', 'sollen', 'dürfen', 'mögen'] }, { tipo: 'modal-escribir', n: 5, modales: ['können', 'müssen', 'wollen', 'sollen', 'dürfen'] }, { tipo: 'modal-orden', n: 4 }, { tipo: 'modal-verbo', n: 4 }]) }
      ]
    }
  });
})();
