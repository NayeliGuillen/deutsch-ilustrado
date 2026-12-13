/* ============================================================
   data/hora-fechas.js — Sección general "Hora y fechas"
   ------------------------------------------------------------
   Lámina general con la hora (23 nov) y las fechas con números
   ordinales y el cumpleaños (7 dic), más su entrenador.
   La hora a fondo sigue en "Kap. 5 · La hora a fondo".
   ============================================================ */

(function () {
  'use strict';

  DE.registrarLeccion({
    id: 'hora-fechas',
    titulo: 'La hora y las fechas',
    icono: 'reloj',
    grupo: 'Hora y fechas',
    color: 'turquesa',
    resumen: 'Coloquial y oficial, la trampa de halb, Uhr o Stunde, ordinales (-ten / -sten), am + fecha y Wann hast du Geburtstag?',
    vista: 'infografia',
    datos: {
      titulo: 'Hora y fechas',
      subtitulo: 'Wie spät ist es? · Wann hast du Geburtstag?',
      cinta: 'clases 23 nov y 7 dic',
      resumen: 'La hora tiene dos formas (coloquial para hablar, oficial para trenes, citas y TV). Las fechas se dicen con números ordinales: el día y también el mes.',
      tarjetas: [
        {
          n: 1, color: 'turquesa', icono: 'reloj', titulo: 'La hora coloquial', etiqueta: 'CLASE',
          bloques: [
            { tipo: 'lista', items: [
              'Hasta :20 → nach la hora: fünf / zehn / Viertel / zwanzig nach sieben.',
              'Desde :40 → vor la hora siguiente: zwanzig / Viertel / zehn / fünf vor acht.',
              'Entre :25 y :35 → halb: fünf vor halb acht (7:25), halb acht (7:30), fünf nach halb acht (7:35).',
              '1–2 minutos → kurz: kurz vor sieben (6:58), kurz nach sieben (7:02).'
            ] },
            { tipo: 'aviso', icono: 'alerta', texto: 'La trampa: halb acht = 7:30, no 8:30. Es "media hora hacia las ocho".' }
          ]
        },
        {
          n: 2, color: 'azul', icono: 'tabla', titulo: 'Coloquial y oficial', etiqueta: 'CLASE',
          bloques: [
            { tipo: 'tabla', encabezados: ['Hora', 'Oficial (24 h)', 'Coloquial (12 h)'], filas: [
              ['13:10', 'dreizehn Uhr zehn', { de: 'zehn nach eins' }],
              ['16:45', 'sechzehn Uhr fünfundvierzig', { de: 'Viertel vor fünf' }],
              ['18:30', 'achtzehn Uhr dreißig', { de: 'halb sieben' }],
              ['20:15', 'zwanzig Uhr fünfzehn', { de: 'Viertel nach acht' }]
            ] },
            { tipo: 'ejemplos', items: [
              { de: 'Wie spät ist es? / Wie viel Uhr ist es?', es: '¿Qué hora es?' },
              { de: 'Wann beginnt der Film? – Um acht Uhr.', es: '¿Cuándo empieza la película? – A las ocho.' },
              { de: 'Der Kurs dauert drei Stunden.', es: 'El curso dura tres horas. (duración → Stunden)' }
            ] }
          ]
        },
        {
          n: 3, color: 'naranja', icono: 'numeros', titulo: 'Los números ordinales', etiqueta: 'CLASE',
          bloques: [
            { tipo: 'texto', texto: 'Número + -ten (hasta 19) · número + -sten (desde 20). Con am terminan en -en.' },
            { tipo: 'tabla', encabezados: ['Fecha', 'Se dice', 'Ojo'], filas: [
              ['1.', { de: 'am ersten' }, 'no "einsten"'],
              ['2.', { de: 'am zweiten' }, ''],
              ['3.', { de: 'am dritten' }, 'no "dreiten"'],
              ['7.', { de: 'am siebten' }, 'sieben pierde -en'],
              ['8.', { de: 'am achten' }, 'una sola t'],
              ['16.', { de: 'am sechzehnten' }, 'sechzehn sin s'],
              ['20.', { de: 'am zwanzigsten' }, 'desde 20: -sten'],
              ['24.', { de: 'am vierundzwanzigsten' }, 'no "zwanzigsten vierten"'],
              ['31.', { de: 'am einunddreißigsten' }, '']
            ] }
          ]
        },
        {
          n: 4, color: 'rojo', icono: 'regalo', titulo: 'Decir la fecha y el cumpleaños', etiqueta: 'CLASE',
          bloques: [
            { tipo: 'texto', texto: 'Escrito, el punto marca el ordinal: 16.7. = el 16.º del 7.º. Se lee am sechzehnten siebten (el punto no se lee). Con el nombre del mes es más fácil: am sechzehnten Juli.' },
            { tipo: 'ejemplos', items: [
              { de: 'Wann hast du Geburtstag?', es: '¿Cuándo es tu cumpleaños?' },
              { de: 'Ich habe am fünfzehnten November Geburtstag.', es: 'Mi cumpleaños es el 15 de noviembre.' },
              { de: 'Sofia hat am 16.7. Geburtstag. Sie wird 30.', es: 'Sofia cumple el 16 de julio. Cumple 30.' }
            ] },
            { tipo: 'aviso', icono: 'idea', texto: 'Meses: Januar, Februar, März, April, Mai, Juni, Juli, August, September, Oktober, November, Dezember. Todos son der y llevan mayúscula.' }
          ]
        }
      ]
    }
  });

  DE.registrarLeccion({
    id: 'entrena-hora-fechas',
    titulo: 'Entrenamiento: hora y fechas',
    icono: 'jugar',
    grupo: 'Hora y fechas',
    color: 'turquesa',
    resumen: 'Relojes, halb y Viertel, oficial ⇄ coloquial, ordinales, fechas con am y meses. Siempre distinto.',
    vista: 'entrenador',
    datos: {
      intro: 'Casi todo se genera al azar: repite los niveles las veces que quieras. halb = media hora ANTES de la hora siguiente.',
      niveles: [
        { id: 'n1', dificultad: 'Fácil', titulo: 'Leer relojes', descripcion: 'En punto, Viertel y halb.',
          auto: { tipo: 'mixto', n: 12, mezcla: [{ tipo: 'hora-leer', n: 6 }, { tipo: 'hora-halb', n: 3 }, { tipo: 'hora-reloj', n: 3 }] }, ejercicios: [] },
        { id: 'n2', dificultad: 'Medio', titulo: 'Oficial y coloquial', descripcion: 'Convertir y escribir la hora.',
          auto: { tipo: 'mixto', n: 14, mezcla: [{ tipo: 'hora-oficial', n: 4 }, { tipo: 'hora-convertir', n: 4 }, { tipo: 'hora-escribir', n: 3 }, { tipo: 'ex14-banco', n: 3, temas: ['hora'] }] }, ejercicios: [] },
        { id: 'n3', dificultad: 'Medio', titulo: 'Ordinales y fechas', descripcion: 'am ersten, am dritten, am zwanzigsten…',
          auto: { tipo: 'mixto', n: 16, mezcla: [{ tipo: 'ordinal', n: 6 }, { tipo: 'fecha-leer', n: 4 }, { tipo: 'ex14-banco', n: 6, temas: ['fechas'] }] }, ejercicios: [] },
        { id: 'n4', dificultad: 'Difícil', titulo: 'Todo mezclado', descripcion: 'Hora, fechas, meses y días.',
          auto: { tipo: 'mixto', n: 20, mezcla: [{ tipo: 'hora-leer', n: 3 }, { tipo: 'hora-escribir', n: 3 }, { tipo: 'hora-um', n: 2 }, { tipo: 'ordinal', n: 4 }, { tipo: 'fecha-leer', n: 3 }, { tipo: 'mes-vecino', n: 2 }, { tipo: 'ex14-banco', n: 3, temas: ['fechas', 'hora'] }] }, ejercicios: [] }
      ]
    }
  });
})();
