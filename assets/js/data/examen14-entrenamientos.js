/* ============================================================
   data/examen14-entrenamientos.js — Entrenadores del examen 14 dic
   ------------------------------------------------------------
   Uno por clase (16 nov, 23 nov, 30 nov, 7 dic) y el simulacro
   del examen escrito. Mezclan el banco fijo (examen14-banco.js)
   con los generadores al azar del sitio, así que cada intento
   es distinto. Se supera un nivel con 90 % o más.
   ============================================================ */

(function () {
  'use strict';

  var B = DE.ex14;

  function lecc(id, titulo, resumen, intro, niveles, color) {
    DE.registrarLeccion({
      id: id, titulo: titulo, icono: 'jugar', grupo: 'Examen 14 dic', color: color || 'rojo',
      resumen: resumen, vista: 'entrenador', datos: { intro: intro, niveles: niveles }
    });
  }
  function nivel(id, dif, titulo, desc, auto, ejercicios) {
    var n = { id: id, dificultad: dif, titulo: titulo, descripcion: desc };
    if (auto) n.auto = auto;
    n.ejercicios = ejercicios || [];
    return n;
  }
  function mixto(parts) {
    return { tipo: 'mixto', n: parts.reduce(function (s, p) { return s + (p.n || 1); }, 0), mezcla: parts };
  }
  var K4 = ['k4-vocabulario'], K5 = ['k5-vocabulario'], K6 = ['vocab-freizeit'];

  /* ---------- 16 nov · Guten Appetit ---------- */
  lecc('ex14-comida', 'Clase 16 nov · comida y Akkusativ',
    'Comidas, tiendas, precios, Akkusativ (den/einen/keinen), schmeckt/schmecken y möchten/mögen/gern.',
    'Regla de oro: en Akkusativ solo cambia el masculino (der → den, ein → einen, kein → keinen).',
    [
      nivel('n1', 'Fácil', 'Vocabulario de comida', 'Palabras y artículos de Kapitel 4.', mixto([
        { tipo: 'v-traducir', n: 6, fuente: K4 }, { tipo: 'v-articulo', n: 6, fuente: K4 }
      ])),
      nivel('n2', 'Medio', 'Akkusativ y compras', 'den, einen, keinen; precios y tiendas.', mixto([
        { tipo: 'ex14-banco', n: 10, temas: ['comida'] }, { tipo: 'caso-indef', n: 4, modo: 'akk' }, { tipo: 'precio-leer', n: 3 }
      ])),
      nivel('n3', 'Medio', 'möchten · mögen · gern', 'Pedir, gustar y gustar hacer.', { tipo: 'ex14-banco', n: 11, temas: ['gustos'] }),
      nivel('n4', 'Difícil', 'Todo el tema', 'Sin pistas, mezclado.', mixto([
        { tipo: 'ex14-banco', n: 12, temas: ['comida', 'gustos'] }, { tipo: 'art-akk', n: 4 }, { tipo: 'v-completar', n: 4, fuente: K4 }
      ]))
    ], 'naranja');

  /* ---------- 23 nov · Alltag und Familie ---------- */
  lecc('ex14-alltag', 'Clase 23 nov · mi día, posición 2 y la hora',
    'Rutina diaria, el verbo en posición 2, morgens / am Morgen, verbos que cambian la vocal y la hora.',
    'El verbo conjugado va siempre en la posición 2. Si empiezas con un día, una hora o dann, el sujeto pasa detrás del verbo.',
    [
      nivel('n1', 'Fácil', 'Vocabulario del día', 'Rutina, lugares y el domingo de Kaan.', mixto([
        { tipo: 'v-traducir', n: 8, fuente: K5, categorias: ['tag', 'orte', 'sonntag'] }, { tipo: 'v2-vocal', n: 4 }
      ])),
      nivel('n2', 'Medio', 'Posición 2', 'Ordena y elige la frase correcta.', mixto([
        { tipo: 'ex14-banco', n: 10, temas: ['v2'] }, { tipo: 'v2-ordenar', n: 4 }
      ])),
      nivel('n3', 'Medio', 'La hora', 'Relojes, halb, Viertel, oficial y coloquial.', mixto([
        { tipo: 'hora-leer', n: 5 }, { tipo: 'hora-halb', n: 3 }, { tipo: 'hora-oficial', n: 3 }, { tipo: 'ex14-banco', n: 4, temas: ['hora'] }
      ])),
      nivel('n4', 'Difícil', 'Todo el tema', 'Posición 2, vocales y hora mezclados.', mixto([
        { tipo: 'ex14-banco', n: 8, temas: ['v2', 'hora'] }, { tipo: 'v2-ordenar', n: 3 }, { tipo: 'v2-vocal', n: 3 }, { tipo: 'hora-escribir', n: 3 }, { tipo: 'hora-um', n: 3 }
      ]))
    ], 'azul');

  /* ---------- 30 nov · Familie und Termine ---------- */
  lecc('ex14-familie', 'Clase 30 nov · familia, am/um, posesivos y modales',
    'am / um / von … bis, mein / dein / sein…, können / müssen / wollen / sollen / dürfen y la familia.',
    'Posesivos: el dueño elige la raíz (mein, dein, sein, ihr…) y la cosa la terminación. Modales: el modal en 2 y el otro verbo al final en infinitivo.',
    [
      nivel('n1', 'Fácil', 'am · um · von … bis', 'Cuándo y cuánto tiempo.', { tipo: 'ex14-banco', n: 11, temas: ['cuando'] }),
      nivel('n2', 'Medio', 'Possessivartikel', 'mein, meine, meinen y los demás dueños.', mixto([
        { tipo: 'ex14-banco', n: 8, temas: ['posesivos'] }, { tipo: 'poses-forma', n: 5 }, { tipo: 'poses-duenyo', n: 3 }
      ])),
      nivel('n3', 'Medio', 'Modalverben', 'Conjugación, significado e infinitivo al final.', mixto([
        { tipo: 'ex14-banco', n: 8, temas: ['modales'] }, { tipo: 'modal-forma', n: 5 }, { tipo: 'modal-orden', n: 3 }
      ])),
      nivel('n4', 'Difícil', 'Todo el tema', 'Sin pistas.', mixto([
        { tipo: 'ex14-banco', n: 10, temas: ['cuando', 'posesivos', 'modales'] }, { tipo: 'poses-escribir', n: 3 }, { tipo: 'modal-escribir', n: 3 }, { tipo: 'modal-verbo', n: 3 }
      ]))
    ], 'indigo');

  /* ---------- 7 dic · Zeit mit Freunden ---------- */
  lecc('ex14-freizeit', 'Clase 7 dic · tiempo libre, separables y fechas',
    'Freizeitaktivitäten, Spielst du gern …?, verbos separables (también con modal) y fechas con ordinales.',
    'Separables: el verbo en 2 y el prefijo al final (Wir laden Sofia ein). Con modal, todo junto al final (Wir wollen Sofia einladen).',
    [
      nivel('n1', 'Fácil', 'Vocabulario: tiempo libre', 'Actividades, cumpleaños e invitación.', mixto([
        { tipo: 'v-traducir', n: 8, fuente: K6 }, { tipo: 'v-unir', n: 2, fuente: K6 }
      ])),
      nivel('n2', 'Medio', 'Spielst du gern …?', 'Preguntas y respuestas con gern.', { tipo: 'ex14-banco', n: 12, temas: ['gernDu'] }),
      nivel('n3', 'Medio', 'Verbos separables', 'Prefijo al final; con modal, junto.', { tipo: 'ex14-banco', n: 12, temas: ['separables'] }),
      nivel('n4', 'Medio', 'Fechas y ordinales', 'am ersten, am dritten, am vierundzwanzigsten…', mixto([
        { tipo: 'ex14-banco', n: 8, temas: ['fechas'] }, { tipo: 'ordinal', n: 4 }, { tipo: 'fecha-leer', n: 3 }
      ])),
      nivel('n5', 'Difícil', 'Todo el tema', 'Mezclado y sin pistas.', mixto([
        { tipo: 'ex14-banco', n: 14, temas: ['gernDu', 'separables', 'fechas'] }, { tipo: 'v-completar', n: 3, fuente: K6 }, { tipo: 'ordinal', n: 3 }
      ]))
    ], 'verde');

  /* ---------- Simulacro del examen escrito ---------- */
  function simulacro(n) {
    return mixto([
      { tipo: 'ex14-banco', n: Math.round(n * 0.55) },
      { tipo: 'v-traducir', n: Math.round(n * 0.08), fuente: K4.concat(K5, K6) },
      { tipo: 'v-articulo', n: Math.round(n * 0.05), fuente: K4.concat(K5) },
      { tipo: 'hora-leer', n: Math.round(n * 0.05) },
      { tipo: 'hora-oficial', n: Math.round(n * 0.03) },
      { tipo: 'poses-forma', n: Math.round(n * 0.05) },
      { tipo: 'modal-forma', n: Math.round(n * 0.05) },
      { tipo: 'ordinal', n: Math.round(n * 0.05) },
      { tipo: 'art-akk', n: Math.round(n * 0.05) },
      { tipo: 'mapa-azar', n: Math.max(1, Math.round(n * 0.04)), modo: 'mixto', min: 2, max: 3 }
    ]);
  }

  lecc('ex14-simulacro', 'Simulacro escrito (14 dic)',
    'Todas las clases mezcladas como en el examen: comida, posición 2, hora, am/um, posesivos, modales, gern, separables, fechas y direcciones.',
    'Cada intento es distinto. Hazlo como el examen: sin apuntes y de un tirón. Objetivo: 90 % o más a la primera.',
    [
      nivel('n1', 'Medio', 'Simulacro corto', 'Unos 25 ejercicios de todos los temas.', simulacro(25)),
      nivel('n2', 'Difícil', 'Simulacro completo', 'Unos 45 ejercicios: el tamaño de un examen largo.', simulacro(45)),
      nivel('n3', 'Experto', 'Solo el banco de clase', 'Las frases y trampas que salieron en clase, todas mezcladas.', { tipo: 'ex14-banco', n: 40 })
    ], 'rojo');
})();
