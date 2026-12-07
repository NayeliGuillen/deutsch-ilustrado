/* ============================================================
   data/entrenamiento-clase-appetit.js — Guten Appetit (entrenador)
   ------------------------------------------------------------
   Seis niveles que se abren de uno en uno; 90 % o más.
   ============================================================ */

(function () {
  'use strict';
  function op(p, ok, otros, why) { return { t: 'opcion', p: p, ops: [ok].concat(otros), ok: 0, why: why }; }
  function mix(mezcla) { return { tipo: 'mixto', n: mezcla.reduce(function (a, x) { return a + x.n; }, 0), mezcla: mezcla }; }

  DE.registrarLeccion({
    id: 'guten-appetit-entrenamiento',
    titulo: 'Guten Appetit · Entrenamiento',
    icono: 'jugar',
    grupo: 'Libro · Kapitel 4',
    color: 'verde',
    resumen: 'Seis niveles: comida con su artículo, tiendas, Akkusativ, precios, mesa y möchten / mögen / gern.',
    vista: 'entrenador',

    datos: {
      intro: 'Practica comer, comprar y pedir. 90 % o más para pasar de nivel.',
      niveles: [
        { id: 'n1', dificultad: 'Fácil', titulo: 'Comida con su artículo', descripcion: 'der, die o das: se memoriza con la palabra.',
          ejercicios: [
            { t: 'clasificar', p: 'Comida: ¿der, die o das?', cajas: [{ etiqueta: 'der', color: 'der' }, { etiqueta: 'die', color: 'die' }, { etiqueta: 'das', color: 'das' }],
              items: [{ t: 'Käse', c: 0 }, { t: 'Kaffee', c: 0 }, { t: 'Salat', c: 0 }, { t: 'Fisch', c: 0 }, { t: 'Suppe', c: 1 }, { t: 'Gurke', c: 1 }, { t: 'Milch', c: 1 }, { t: 'Wurst', c: 1 }, { t: 'Brot', c: 2 }, { t: 'Fleisch', c: 2 }, { t: 'Obst', c: 2 }, { t: 'Müsli', c: 2 }],
              why: 'Se memoriza con el artículo.' },
            op('Mittag + Essen = ___ Mittagessen', 'das', ['der', 'die', 'plural'], 'El compuesto toma el género de la última parte: das Essen.'),
            op('Apfel + Saft = ___ Apfelsaft', 'der', ['die', 'das', 'plural'], 'der Saft → der Apfelsaft.'),
            op('Brötchen es…', 'das', ['der', 'die', 'plural'], '-chen siempre "das".'),
            op('Nudeln es…', 'solo plural: die Nudeln', ['der Nudeln', 'das Nudel', 'die Nudel'], 'La pasta va en plural.'),
            op('Plural de das Ei:', 'die Eier', ['die Eis', 'die Eien', 'die Ei'], 'das Ei → die Eier.')
          ] },
        { id: 'n2', dificultad: 'Fácil', titulo: '¿Dónde se compra?', descripcion: 'Tiendas y lo que se vende.',
          ejercicios: [
            { t: 'unir', p: 'Une cada tienda con su significado.', pares: [['die Bäckerei', 'la panadería'], ['die Metzgerei', 'la carnicería'], ['der Supermarkt', 'el supermercado'], ['der Markt', 'el mercado']], why: 'Bäckerei (panadero) · Metzgerei (carne).' },
            op('Brot und Kuchen compro en…', 'der Bäckerei', ['der Metzgerei', 'dem Markt', 'dem Kiosk'], 'Bäckerei.'),
            op('Fleisch y Wurst compro en…', 'der Metzgerei', ['der Bäckerei', 'dem Supermarkt', 'dem Markt'], 'Metzgerei.'),
            op('Obst und Gemüse compro…', 'auf dem Markt', ['in der Metzgerei', 'in der Bäckerei', 'im Kino'], 'Markt.'),
            op('Ich gehe ___ Bäckerei.', 'zur', ['zum', 'zu', 'ins'], 'zu + der = zur.'),
            op('Ich gehe ___ Supermarkt.', 'zum', ['zur', 'zu', 'ins'], 'zu + dem = zum.')
          ] },
        { id: 'n3', dificultad: 'Medio', titulo: 'Akkusativ con comida', descripcion: 'der → den / einen / keinen.',
          auto: mix([{ tipo: 'caso-articulo', n: 5, modo: 'akk' }, { tipo: 'caso-indef', n: 5 }]) },
        { id: 'n4', dificultad: 'Medio', titulo: 'Lee los precios', descripcion: 'Euros primero, centavos después.',
          auto: mix([{ tipo: 'precio-leer', n: 10 }]) },
        { id: 'n5', dificultad: 'Difícil', titulo: 'möchten, mögen o gern', descripcion: 'Quisiera / me gusta / me gusta hacer.',
          ejercicios: [
            op('Ahora quiero un café: Ich ___ einen Kaffee.', 'möchte', ['mag', 'gern', 'mögen'], 'Pedir ahora → möchten.'),
            op('Me gusta el chocolate (en general): Ich ___ Schokolade.', 'mag', ['möchte', 'gern', 'mögt'], 'Gusto general → mögen.'),
            op('Me gusta beber té: Ich trinke ___ Tee.', 'gern', ['mag', 'möchte', 'lieber'], 'Verbo + gern.'),
            op('du + möchten →', 'möchtest', ['möchte', 'möchtet', 'möchten'], 'du → -st.'),
            op('ihr + möchten →', 'möchtet', ['möchtest', 'möchte', 'möchten'], 'ihr → -t.'),
            op('er + mögen →', 'mag', ['mögt', 'mögen', 'magt'], 'er = ich: mag.'),
            op('Prefiero el café: Ich trinke ___ Kaffee.', 'lieber', ['gern', 'am liebsten', 'mag'], 'gern → lieber → am liebsten.'),
            op('"Du magst keine Schokolade?" – Sí me gusta:', 'Doch!', ['Ja!', 'Nein!', 'Gern!'], 'doch = sí contra pregunta negativa.')
          ] },
        { id: 'n6', dificultad: 'Experto', titulo: 'Maestro de Guten Appetit', descripcion: 'Un poco de todo.',
          auto: mix([{ tipo: 'caso-articulo', n: 4, modo: 'akk' }, { tipo: 'precio-leer', n: 4 }, { tipo: 'v-articulo', n: 4, fuente: ['k4-vocabulario'] }, { tipo: 'v-completar', n: 4, fuente: ['k4-vocabulario'] }]) }
      ]
    }
  });
})();
