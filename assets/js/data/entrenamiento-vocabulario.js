/* ============================================================
   data/entrenamiento-vocabulario.js — Entrenamiento de vocabulario
   ------------------------------------------------------------
   Todos los niveles son automáticos: se arman al azar con el
   vocabulario de TODAS las lecciones (esencial, Colonia, Kapitel 1
   y 2, ciudad y direcciones). Cada intento es distinto.
   ============================================================ */

/** Cinco niveles de repaso, uno por fuente de vocabulario del libro. */
function por_capitulo() {
  function m(tipo, n, fuente) { return { tipo: tipo, n: n, fuente: fuente }; }
  function nivel(id, dif, titulo, desc, fuente, soloVerbos) {
    var mezcla = soloVerbos
      ? [m('v-traducir', 8, fuente), m('v-escuchar', 4, fuente), m('v-frase-es', 4, fuente), m('v-unir', 2, fuente)]
      : [m('v-traducir', 6, fuente), m('v-articulo', 5, fuente), m('v-plural', 3, fuente), m('v-completar', 4, fuente), m('v-escuchar', 3, fuente), m('v-ordenar', 2, fuente)];
    return { id: id, dificultad: dif, titulo: titulo, descripcion: desc,
      auto: { tipo: 'mixto', n: mezcla.reduce(function (a, x) { return a + x.n; }, 0), mezcla: mezcla } };
  }
  return [
    nivel('n12', 'Medio', 'Solo Kapitel 3', 'Taxifahrt, Links-rechts-geradeaus, Events, estaciones.', ['k3-vocabulario']),
    nivel('n13', 'Medio', 'Solo Kapitel 4', 'Guten Appetit: comida, supermercado, preferencias.', ['k4-vocabulario']),
    nivel('n14', 'Medio', 'Solo Kapitel 5', 'Alltag und Familie: el día, la familia y la hora.', ['k5-vocabulario']),
    nivel('n15', 'Medio', 'Tiempo: hora, días y meses', 'Vocabulario del tiempo del Kapitel 5 y la guía.', ['vocabulario-tiempo']),
    nivel('n17', 'Medio', 'Familia y comida (ampliación)', 'Parientes, estado civil, mesa, sabores y restaurante: unas 85 palabras nuevas.', ['vocab-familia-comida']),
    nivel('n16', 'Difícil', 'Verbos nuevos', 'Los 64 verbos de la guía: significado, dictado y frases.', ['verbos-a1'], true)
  ];
}

DE.registrarLeccion({
  id: 'entrena-vocabulario',
  titulo: 'Entrenamiento: vocabulario',
  icono: 'jugar',
  grupo: 'Entrenamiento',
  color: 'naranja',
  resumen: 'Dieciséis niveles que se abren de uno en uno, siempre con ejercicios nuevos de TODO tu vocabulario: significados, artículos, plurales, frases y dictado; y además repaso por capítulo (Kap. 3, 4 y 5, la hora y los verbos).',
  vista: 'entrenador',

  datos: {
    intro: 'Las preguntas salen al azar de todas las palabras de la guía (esencial, Colonia, Kapitel 1 a 5, ciudad, tiempo y verbos), con sus dibujos cuando los tienen. ' +
           'Repite los niveles las veces que quieras: nunca son iguales. Meta: 100 %.',

    niveles: [
      {
        id: 'n1', dificultad: 'Fácil', titulo: 'Alemán → español',
        descripcion: 'Ves la palabra alemana y eliges su significado.',
        auto: { tipo: 'de-es', n: 15 }
      },
      {
        id: 'n2', dificultad: 'Básico', titulo: 'Español → alemán',
        descripcion: 'Ves el significado y eliges la palabra alemana con su artículo correcto.',
        auto: { tipo: 'es-de', n: 15 }
      },
      {
        id: 'n3', dificultad: 'Medio', titulo: 'El artículo de cada palabra',
        descripcion: 'La misma práctica de der / die / das, con vocabulario de toda la guía.',
        auto: { tipo: 'articulo', n: 20 }
      },
      {
        id: 'n4', dificultad: 'Avanzado', titulo: 'Escribe la palabra',
        descripcion: 'Teclea la palabra alemana con su artículo y su mayúscula.',
        auto: { tipo: 'escribir-de', n: 12 }
      },
      {
        id: 'n5', dificultad: 'Experto', titulo: 'Artículo escrito, sin opciones',
        descripcion: 'Escribe tú el artículo (der, die o das) de sustantivos al azar.',
        auto: { tipo: 'articulo-escribir', n: 20 }
      }
    ].concat(DE.nivelesVocab({ fuente: null, desde: 6, nombre: 'de todo tu vocabulario', maestro: 'vocabulario' }), por_capitulo())
  }
});
