/* ============================================================
   data/entrenamiento-kap5-posesivos.js — Possessivartikel (entrenador)
   ------------------------------------------------------------
   Seis niveles que se abren de uno en uno; 90 % o más.
   Las frases se generan al azar (core/posesivos.js).
   ============================================================ */

(function () {
  'use strict';

  function op(p, ok, otros, why) { return { t: 'opcion', p: p, ops: [ok].concat(otros), ok: 0, why: why }; }
  function mix(mezcla) { return { tipo: 'mixto', n: mezcla.reduce(function (a, x) { return a + x.n; }, 0), mezcla: mezcla }; }

  DE.registrarLeccion({
    id: 'k5-posesivos-entrenamiento',
    titulo: 'Kap. 5 · Possessivartikel · Entrenamiento',
    icono: 'jugar',
    grupo: 'Libro · Kapitel 5',
    color: 'verde',
    resumen: 'Seis niveles: la raíz (dueño), la terminación (cosa), Akkusativ masculino, trampas sein/ihr y práctica ilimitada.',
    vista: 'entrenador',

    datos: {
      intro: 'Recuerda: 1) el dueño elige la raíz · 2) la cosa elige la terminación. 90 % o más para pasar de nivel.',
      niveles: [
        { id: 'n1', dificultad: 'Fácil', titulo: 'Paso 1: la raíz', descripcion: '¿Quién posee? Elige la raíz correcta.',
          ejercicios: [
            op('ich (yo) → ___-', 'mein', ['dein', 'sein', 'unser'], 'ich → mein- (mi).'),
            op('du (tú) → ___-', 'dein', ['mein', 'ihr', 'euer'], 'du → dein- (tu).'),
            op('er (él) → ___-', 'sein', ['ihr', 'dein', 'mein'], 'er → sein- (su, de él).'),
            op('sie (ella) → ___-', 'ihr', ['sein', 'dein', 'unser'], 'sie (ella) → ihr- (su, de ella).'),
            op('wir (nosotros) → ___-', 'unser', ['euer', 'mein', 'sein'], 'wir → unser- (nuestro).'),
            op('ihr (vosotros) → ___-', 'euer', ['unser', 'ihr', 'dein'], 'ihr (vosotros) → euer- (vuestro).'),
            op('Sie (usted) → ___-', 'Ihr', ['ihr', 'sein', 'dein'], 'Sie → Ihr- (con mayúscula).'),
            op('Marie und ___ Bruder', 'ihr', ['sein', 'mein', 'dein'], 'Marie es mujer → ihr, no sein.'),
            op('Tim und ___ Schwester', 'seine', ['ihre', 'meine', 'deine'], 'Tim es hombre → sein-; Schwester es die → -e: seine.'),
            op('Die Kinder und ___ Eltern', 'ihre', ['seine', 'deine', 'eure'], 'Die Kinder (ellos) → ihr-; Eltern es plural → -e: ihre.')
          ] },
        { id: 'n2', dificultad: 'Fácil', titulo: 'Paso 2: la terminación (Nominativ)', descripcion: 'La cosa elige: der → nada, die → -e, das → nada, plural → -e.',
          auto: mix([{ tipo: 'poses-forma', n: 10, caso: 'nom', duenos: ['ich', 'du', 'wir'] }]) },
        { id: 'n3', dificultad: 'Medio', titulo: 'Akkusativ: el masculino cambia', descripcion: 'Solo der + Akkusativ gana -en. Los demás no cambian.',
          auto: mix([{ tipo: 'poses-forma', n: 10, caso: 'akk', duenos: ['ich', 'du', 'wir'] }]) },
        { id: 'n4', dificultad: 'Medio', titulo: 'Dueño y cosa, juntos', descripcion: 'Raíz por el dueño y terminación por la cosa, a la vez. Incluye sein, ihr y euer.',
          auto: mix([{ tipo: 'poses-duenyo', n: 6 }, { tipo: 'poses-forma', n: 8 }]) },
        { id: 'n5', dificultad: 'Difícil', titulo: 'Escribe tú el posesivo', descripcion: 'Sin opciones: escribe la forma completa.',
          auto: mix([{ tipo: 'poses-escribir', n: 10 }]) },
        { id: 'n6', dificultad: 'Experto', titulo: 'Maestro de los posesivos', descripcion: 'Un poco de todo, sin ayudas.',
          auto: mix([{ tipo: 'poses-forma', n: 8 }, { tipo: 'poses-duenyo', n: 4 }, { tipo: 'poses-escribir', n: 8 }]) }
      ]
    }
  });
})();
