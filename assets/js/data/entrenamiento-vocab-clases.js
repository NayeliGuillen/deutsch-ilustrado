/* ============================================================
   data/entrenamiento-vocab-clases.js — Vocabulario de las clases
   ------------------------------------------------------------
   Entrenador de vocabulario por tema de clase: comida (Kap. 4),
   rutina y familia (Kap. 5), tiempo libre (Kap. 6). Usa los
   generadores de vocabulario con `fuente`.
   ============================================================ */

(function () {
  'use strict';

  var K4 = ['k4-vocabulario'], K5 = ['k5-vocabulario'], K6 = ['vocab-freizeit'], FAM = ['vocab-familia-comida'];
  function mixto(parts) { return { tipo: 'mixto', n: parts.reduce(function (s, p) { return s + p.n; }, 0), mezcla: parts }; }

  DE.registrarLeccion({
    id: 'entrena-vocab-clases',
    titulo: 'Entrenamiento: vocabulario de las clases',
    icono: 'jugar',
    grupo: 'Vocabulario y uso',
    color: 'verde',
    resumen: 'Comida y compras, rutina diaria, familia y tiempo libre: significado, artículo, plural y frases.',
    vista: 'entrenador',
    datos: {
      intro: 'Un nivel por tema y uno final con todo. Las palabras salen de Kap. 4, Kap. 5, la ampliación de familia y comida y el vocabulario de tiempo libre.',
      niveles: [
        { id: 'n1', dificultad: 'Fácil', titulo: 'Comida y compras', descripcion: 'Comidas, tiendas y supermercado.',
          auto: mixto([{ tipo: 'v-traducir', n: 6, fuente: K4 }, { tipo: 'v-articulo', n: 4, fuente: K4 }, { tipo: 'v-unir', n: 1, fuente: K4 }]), ejercicios: [] },
        { id: 'n2', dificultad: 'Fácil', titulo: 'Rutina diaria', descripcion: 'El día de Kaan, lugares y el domingo.',
          auto: mixto([{ tipo: 'v-traducir', n: 8, fuente: K5 }, { tipo: 'v-completar', n: 3, fuente: K5 }]), ejercicios: [] },
        { id: 'n3', dificultad: 'Medio', titulo: 'Familia', descripcion: 'Parientes y estado civil.',
          auto: mixto([{ tipo: 'v-traducir', n: 6, fuente: FAM, categorias: ['fam-parientes', 'fam-estado'] }, { tipo: 'v-articulo', n: 4, fuente: FAM, categorias: ['fam-parientes'] }]), ejercicios: [] },
        { id: 'n4', dificultad: 'Medio', titulo: 'Tiempo libre y cumpleaños', descripcion: 'Actividades, invitación y regalo.',
          auto: mixto([{ tipo: 'v-traducir', n: 6, fuente: K6 }, { tipo: 'v-articulo', n: 3, fuente: K6 }, { tipo: 'v-ordenar', n: 3, fuente: K6 }]), ejercicios: [] },
        { id: 'n5', dificultad: 'Difícil', titulo: 'Todo mezclado', descripcion: 'Los cuatro temas, con plurales y frases.',
          auto: mixto([{ tipo: 'v-traducir', n: 6, fuente: K4.concat(K5, K6, FAM) }, { tipo: 'v-articulo', n: 4, fuente: K4.concat(K5, K6, FAM) },
            { tipo: 'v-plural', n: 3, fuente: K4.concat(K6) }, { tipo: 'v-frase-es', n: 3, fuente: K4.concat(K5, K6) }, { tipo: 'v-completar', n: 3, fuente: K4.concat(K5, K6) }]), ejercicios: [] }
      ]
    }
  });
})();
