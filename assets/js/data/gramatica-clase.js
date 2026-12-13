/* ============================================================
   data/gramatica-clase.js — Sección general "Gramática esencial"
   ------------------------------------------------------------
   Láminas generales con la gramática de las clases 16 nov – 7 dic:
     · El orden de la frase (verbo en posición 2)
     · Acompañantes del sustantivo: der, ein, kein, mein (Nom. y Akk.)
     · ¿Cuándo? am, um, von … bis, morgens / am Morgen
   y un entrenador común (banco del examen + generadores).
   ============================================================ */

(function () {
  'use strict';

  /* ---------- El orden de la frase ---------- */
  DE.registrarLeccion({
    id: 'gram-orden-frase',
    titulo: 'El orden de la frase (posición 2)',
    icono: 'orden',
    grupo: 'Gramática esencial',
    color: 'azul',
    resumen: 'El verbo conjugado siempre en 2: afirmación, pregunta, und/aber, modales y separables en una sola lámina.',
    vista: 'infografia',
    datos: {
      titulo: 'El orden de la frase',
      subtitulo: 'el verbo conjugado va en la posición 2',
      cinta: 'clases 23 nov, 30 nov y 7 dic',
      resumen: 'Cambia lo que va en la posición 1 (sujeto, día, hora, dann…), pero el verbo conjugado no se mueve de la 2. Lo que no está conjugado (infinitivo, prefijo) se va al final.',
      tarjetas: [
        {
          n: 1, color: 'azul', icono: 'orden', titulo: 'Afirmación', etiqueta: 'CLASE',
          bloques: [
            { tipo: 'tabla', encabezados: ['Posición 1', 'Posición 2 · verbo', 'Sujeto', 'Resto'], filas: [
              ['Kaan', 'liest', '—', 'am Sonntag Zeitung.'],
              ['Am Sonntag', 'liest', 'Kaan', 'Zeitung.'],
              ['Morgens', 'trinke', 'ich', 'einen Kaffee.'],
              ['Um drei', 'trifft', 'er', 'Felix und Sarah.'],
              ['Dann', 'duscht', 'er.', '']
            ] },
            { tipo: 'aviso', icono: 'idea', texto: 'Conectores que ocupan la posición 1: zuerst, dann, danach, später, am Ende. und, aber, oder NO cuentan: Ich trinke Kaffee und ich esse Müsli.' }
          ]
        },
        {
          n: 2, color: 'verde', icono: 'pregunta', titulo: 'Preguntas', etiqueta: 'CLASE',
          bloques: [
            { tipo: 'ejemplos', items: [
              { de: 'Arbeitet Mara am Freitag?', es: 'sí/no: el verbo primero' },
              { de: 'Wann arbeitet Mara?', es: 'W-pregunta: W-palabra + verbo' },
              { de: 'Spielst du gern Fußball?', es: 'sí/no con gern' }
            ] },
            { tipo: 'aviso', icono: 'alerta', texto: 'Error de clase: decir "Arbeitet Mara am Freitag" como afirmación. Con el verbo primero es pregunta.' }
          ]
        },
        {
          n: 3, color: 'indigo', icono: 'llave', titulo: 'El paréntesis: modal o separable', etiqueta: 'CLASE',
          bloques: [
            { tipo: 'tabla', encabezados: ['Posición 1', 'Posición 2', '…', 'Final'], filas: [
              ['Ich', 'kann', 'gut', 'kochen.'],
              ['Morgen', 'muss', 'ich', 'arbeiten.'],
              ['Wir', 'laden', 'Sofia', 'ein.'],
              ['Wir', 'wollen', 'Sofia', 'einladen.']
            ] },
            { tipo: 'texto', texto: 'Posición 2 = la parte conjugada. Final = infinitivo (con modal) o prefijo (separable). Con modal + separable, el separable va junto al final.' }
          ]
        },
        {
          n: 4, color: 'naranja', icono: 'alerta', titulo: 'Verbos que cambian la vocal', etiqueta: 'CLASE',
          bloques: [
            { tipo: 'tabla', encabezados: ['infinitivo', 'ich', 'du', 'er/sie/es'], filas: [
              ['schlafen', 'schlafe', 'schläfst', 'schläft'],
              ['fahren', 'fahre', 'fährst', 'fährt'],
              ['essen', 'esse', 'isst', 'isst'],
              ['treffen', 'treffe', 'triffst', 'trifft'],
              ['lesen', 'lese', 'liest', 'liest'],
              ['sehen', 'sehe', 'siehst', 'sieht'],
              ['einladen', 'lade … ein', 'lädst … ein', 'lädt … ein']
            ] },
            { tipo: 'aviso', icono: 'idea', texto: 'Solo cambian con du y er/sie/es. Con ich, wir, ihr y sie/Sie la vocal se queda igual.' }
          ]
        }
      ]
    }
  });

  /* ---------- Acompañantes del sustantivo ---------- */
  DE.registrarLeccion({
    id: 'gram-acompanantes',
    titulo: 'der, ein, kein, mein: Nominativ y Akkusativ',
    icono: 'tabla',
    grupo: 'Gramática esencial',
    color: 'rojo',
    resumen: 'Una sola tabla para artículos, negación y posesivos en Nominativ y Akkusativ, con los verbos que piden Akkusativ.',
    vista: 'infografia',
    datos: {
      titulo: 'Los acompañantes',
      subtitulo: 'der · ein · kein · mein en Nom. y Akk.',
      cinta: 'clases 16 nov y 30 nov',
      resumen: 'Todo lo que va delante del sustantivo sigue la misma lógica: en Akkusativ solo cambia el masculino, y siempre con -n / -en.',
      tarjetas: [
        {
          n: 1, color: 'rojo', icono: 'tabla', titulo: 'La tabla de todo', etiqueta: 'CLASE',
          bloques: [
            { tipo: 'tabla', encabezados: ['', 'der (m.)', 'die (f.)', 'das (n.)', 'die (pl.)'], filas: [
              ['Nom. definido', 'der', 'die', 'das', 'die'],
              ['Nom. ein / kein', 'ein / kein', 'eine / keine', 'ein / kein', '– / keine'],
              ['Nom. posesivo', 'mein', 'meine', 'mein', 'meine'],
              ['Akk. definido', 'den', 'die', 'das', 'die'],
              ['Akk. ein / kein', 'einen / keinen', 'eine / keine', 'ein / kein', '– / keine'],
              ['Akk. posesivo', 'meinen', 'meine', 'mein', 'meine']
            ] },
            { tipo: 'aviso', icono: 'idea', texto: 'Regla de oro: en Akkusativ solo cambia el masculino: der → den, ein → einen, kein → keinen, mein → meinen.' }
          ]
        },
        {
          n: 2, color: 'azul', icono: 'pregunta', titulo: '¿Nominativ o Akkusativ?', etiqueta: 'CLASE',
          bloques: [
            { tipo: 'texto', texto: 'Nominativ = el sujeto (quién hace la acción) y todo lo que va con sein. Akkusativ = lo que recibe la acción (¿qué? ¿a quién?).' },
            { tipo: 'texto', texto: 'Truco: si en español puedes cambiarlo por "lo/la" ("compro el queso" → "lo compro"), es Akkusativ.' },
            { tipo: 'ejemplos', items: [
              { de: 'Der Käse ist teuer.', es: 'Nominativ (con ist)' },
              { de: 'Ich kaufe den Käse.', es: 'Akkusativ (lo compro)' },
              { de: 'Unser Hund Otto liebt seinen Ball.', es: 'Otto = Nom. · seinen Ball = Akk.' }
            ] },
            { tipo: 'texto', texto: 'Verbos con Akkusativ: haben, brauchen, kaufen, essen, trinken, machen, kochen, nehmen, möchten, mögen, besuchen, lieben, es gibt.' }
          ]
        },
        {
          n: 3, color: 'morado', icono: 'personas', titulo: 'El posesivo: dueño + cosa', etiqueta: 'CLASE',
          bloques: [
            { tipo: 'tabla', encabezados: ['Dueño', 'Raíz', 'der / das', 'die / plural', 'der Akk.'], filas: [
              ['ich', 'mein-', 'mein', 'meine', 'meinen'],
              ['du', 'dein-', 'dein', 'deine', 'deinen'],
              ['er / es', 'sein-', 'sein', 'seine', 'seinen'],
              ['sie (ella)', 'ihr-', 'ihr', 'ihre', 'ihren'],
              ['wir', 'unser-', 'unser', 'unsere', 'unseren'],
              ['ihr (ustedes)', 'euer-', 'euer', 'eure', 'euren'],
              ['sie (ellos)', 'ihr-', 'ihr', 'ihre', 'ihren'],
              ['Sie (usted)', 'Ihr-', 'Ihr', 'Ihre', 'Ihren']
            ] },
            { tipo: 'aviso', icono: 'alerta', texto: 'ihr = de ella / de ellos · Ihr = de usted · ihr (pronombre) = ustedes → su posesivo es euer.' }
          ]
        }
      ]
    }
  });

  /* ---------- ¿Cuándo? ---------- */
  DE.registrarLeccion({
    id: 'gram-cuando',
    titulo: '¿Cuándo? am, um, von … bis',
    icono: 'calendario',
    grupo: 'Gramática esencial',
    color: 'verde',
    resumen: 'am Montag, um drei Uhr, von neun bis fünf, morgens o am Morgen, am + fecha y los conectores del día.',
    vista: 'infografia',
    datos: {
      titulo: '¿Cuándo?',
      subtitulo: 'am · um · von … bis',
      cinta: 'clases 23 nov, 30 nov y 7 dic',
      resumen: 'Tres preguntas: Wann? (¿cuándo?) → am / um. Wie lange? (¿cuánto tiempo?) → von … bis. Wie oft? (¿cada cuánto?) → morgens, montags, oft, manchmal.',
      tarjetas: [
        {
          n: 1, color: 'verde', icono: 'calendario', titulo: 'am · um · von … bis', etiqueta: 'CLASE',
          bloques: [
            { tipo: 'tabla', encabezados: ['Palabra', 'Con qué', 'Ejemplo'], filas: [
              ['am', 'días, partes del día, fechas', { de: 'am Montag · am Abend · am dritten Mai' }],
              ['um', 'una hora exacta', { de: 'um drei Uhr · um halb acht' }],
              ['von … bis', 'cuánto tiempo', { de: 'von neun bis siebzehn Uhr' }]
            ] },
            { tipo: 'aviso', icono: 'alerta', texto: 'Primero el día, después la hora: am Dienstag um halb acht. Una sola hora → um. von siempre lleva su bis.' }
          ]
        },
        {
          n: 2, color: 'azul', icono: 'repetir', titulo: 'Una vez o siempre', etiqueta: 'CLASE',
          bloques: [
            { tipo: 'tabla', encabezados: ['Una vez (ese día)', 'Siempre', 'Español'], filas: [
              ['am Morgen', 'morgens', 'en la mañana'],
              ['am Mittag', 'mittags', 'al mediodía'],
              ['am Nachmittag', 'nachmittags', 'en la tarde'],
              ['am Abend', 'abends', 'en la noche'],
              ['in der Nacht', 'nachts', 'de madrugada'],
              ['am Montag', 'montags', 'el lunes / los lunes']
            ] },
            { tipo: 'aviso', icono: 'alerta', texto: '"Am morgens" está mal: es Morgens o Am Morgen. La forma de "siempre" va en minúscula, con -s y sin am.' }
          ]
        },
        {
          n: 3, color: 'naranja', icono: 'orden', titulo: 'Contar tu día en orden', etiqueta: 'CLASE',
          bloques: [
            { tipo: 'texto', texto: 'zuerst (primero) · dann / danach (después) · später (más tarde) · am Ende (al final). Todos van en la posición 1: el verbo justo detrás.' },
            { tipo: 'ejemplos', items: [
              { de: 'Zuerst frühstücke ich. Dann fahre ich zur Arbeit.', es: 'Primero desayuno. Después voy al trabajo.' },
              { de: 'Hannes ist von Sonntag bis Dienstag in Hamburg.', es: 'Hannes está del domingo al martes en Hamburgo.' }
            ] },
            { tipo: 'texto', texto: 'Frecuencia: immer (siempre) · meistens (casi siempre) · oft (a menudo) · manchmal (a veces) · nie (nunca).' }
          ]
        }
      ]
    }
  });

  /* ---------- Entrenador común ---------- */
  DE.registrarLeccion({
    id: 'entrena-gramatica-clase',
    titulo: 'Entrenamiento: orden, Akkusativ, posesivos y am/um',
    icono: 'jugar',
    grupo: 'Gramática esencial',
    color: 'azul',
    resumen: 'Verbo en posición 2, den/einen/keinen, mein/meine/meinen y am/um/von … bis, con ejercicios nuevos en cada intento.',
    vista: 'entrenador',
    datos: {
      intro: 'Mezcla las frases de clase con ejercicios generados al azar. Se supera cada nivel con 90 % o más.',
      niveles: [
        { id: 'n1', dificultad: 'Fácil', titulo: 'Posición 2', descripcion: 'Ordena frases que empiezan con día, hora o dann.',
          auto: { tipo: 'mixto', n: 13, mezcla: [{ tipo: 'ex14-banco', n: 8, temas: ['v2'] }, { tipo: 'v2-ordenar', n: 5 }] }, ejercicios: [] },
        { id: 'n2', dificultad: 'Medio', titulo: 'Akkusativ', descripcion: 'den, einen, keinen con comida y objetos.',
          auto: { tipo: 'mixto', n: 14, mezcla: [{ tipo: 'ex14-banco', n: 6, temas: ['comida'] }, { tipo: 'caso-articulo', n: 4, modo: 'akk' }, { tipo: 'caso-indef', n: 4, modo: 'akk' }] }, ejercicios: [] },
        { id: 'n3', dificultad: 'Medio', titulo: 'Posesivos', descripcion: 'mein, dein, sein, ihr, unser, euer.',
          auto: { tipo: 'mixto', n: 14, mezcla: [{ tipo: 'ex14-banco', n: 7, temas: ['posesivos'] }, { tipo: 'poses-forma', n: 4 }, { tipo: 'poses-escribir', n: 3 }] }, ejercicios: [] },
        { id: 'n4', dificultad: 'Medio', titulo: 'am · um · von … bis', descripcion: 'Cuándo, cuánto tiempo y una vez / siempre.',
          auto: { tipo: 'mixto', n: 14, mezcla: [{ tipo: 'ex14-banco', n: 11, temas: ['cuando'] }, { tipo: 'hora-um', n: 3 }] }, ejercicios: [] },
        { id: 'n5', dificultad: 'Difícil', titulo: 'Todo mezclado', descripcion: 'Sin pistas.',
          auto: { tipo: 'mixto', n: 22, mezcla: [{ tipo: 'ex14-banco', n: 14, temas: ['v2', 'comida', 'posesivos', 'cuando'] }, { tipo: 'caso-rol', n: 3 }, { tipo: 'poses-duenyo', n: 2 }, { tipo: 'v2-vocal', n: 3 }] }, ejercicios: [] }
      ]
    }
  });
})();
