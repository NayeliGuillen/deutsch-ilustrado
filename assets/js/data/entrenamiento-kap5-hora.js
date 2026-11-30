/* ============================================================
   data/entrenamiento-kap5-hora.js — La hora a fondo (entrenador)
   ------------------------------------------------------------
   Once niveles que se abren de uno en uno; 90 % o más.
   Los relojes y horas son al azar: cada intento es distinto.
   ============================================================ */

(function () {
  'use strict';

  function op(p, ok, otros, why, extra) {
    var e = { t: 'opcion', p: p, ops: [ok].concat(otros), ok: 0, why: why };
    if (extra) for (var k in extra) e[k] = extra[k];
    return e;
  }
  function esc(p, ok, why) { return { t: 'escribir', p: p, ok: ok, why: why }; }
  function mix(n, mezcla) { return { tipo: 'mixto', n: n, mezcla: mezcla }; }

  DE.registrarLeccion({
    id: 'k5-hora-entrenamiento',
    titulo: 'Kap. 5 · La hora · Entrenamiento',
    icono: 'jugar',
    grupo: 'Libro · Kapitel 5',
    color: 'turquesa',
    resumen: 'Once niveles que se abren de uno en uno: en punto, Viertel, halb, nach/vor, kurz, oficial, um/gegen y práctica ilimitada.',
    vista: 'entrenador',

    datos: {
      intro: 'Entrena la hora con relojes al azar. Supera cada nivel con 90 % o más para abrir el siguiente.',

      niveles: [
        { id: 'n1', dificultad: 'Fácil', titulo: 'Horas en punto', descripcion: 'Lee el reloj y escucha: sieben Uhr, acht Uhr…',
          auto: mix(8, [{ tipo: 'hora-leer', n: 4, enPunto: true }, { tipo: 'hora-reloj', n: 4, enPunto: true }]),
          ejercicios: [
            op('¿Qué significa "Uhr"?', 'hora / reloj', ['día', 'minuto', 'tarde'], 'die Uhr = el reloj, y tras la cifra "…Uhr" = "…en punto".', { audio: 'die Uhr' }),
            op('¿Cómo se dice "Son las tres" en punto?', 'Es ist drei Uhr.', ['Es ist drei Viertel.', 'Es ist halb drei.', 'Es ist drei nach.'], 'En punto: Es ist + hora + Uhr.')
          ] },
        { id: 'n2', dificultad: 'Fácil', titulo: 'Viertel nach / Viertel vor', descripcion: 'Los :15 y :45.',
          auto: mix(8, [{ tipo: 'hora-leer', n: 4, minutos: [15, 45] }, { tipo: 'hora-reloj', n: 4, minutos: [15, 45] }]),
          ejercicios: [
            op('¿Cómo se dice 7:15?', 'Viertel nach sieben', ['Viertel vor sieben', 'Viertel nach acht', 'halb acht'], ':15 = Viertel nach + la hora que pasó.'),
            op('¿Cómo se dice 7:45?', 'Viertel vor acht', ['Viertel nach acht', 'Viertel vor sieben', 'halb acht'], ':45 = Viertel vor + la hora SIGUIENTE.')
          ] },
        { id: 'n3', dificultad: 'Fácil', titulo: 'nach y vor', descripcion: ':05, :10, :20 y :40, :50, :55.',
          auto: mix(10, [{ tipo: 'hora-leer', n: 5, minutos: [5, 10, 20, 40, 50, 55] }, { tipo: 'hora-reloj', n: 5, minutos: [5, 10, 20, 40, 50, 55] }]),
          ejercicios: [
            esc('Escribe en alemán 7:10 (forma de calle).', ['zehn nach sieben', 'es ist zehn nach sieben'], 'Hasta :20 → nach + la hora que pasó.'),
            esc('Escribe en alemán 7:50.', ['zehn vor acht', 'es ist zehn vor acht'], 'Desde :40 → vor + la hora SIGUIENTE.')
          ] },
        { id: 'n4', dificultad: 'Medio', titulo: 'La trampa de halb', descripcion: 'halb acht = 7:30.',
          auto: mix(10, [{ tipo: 'hora-halb', n: 6 }, { tipo: 'hora-leer', n: 4, minutos: [25, 30, 35] }]),
          ejercicios: [
            op('¿Qué hora es "halb neun"?', '8:30', ['9:30', '9:00', '8:00'], 'halb cuenta hacia la hora siguiente: 9:00 − media hora = 8:30.'),
            esc('Escribe en alemán 6:30.', ['halb sieben', 'es ist halb sieben'], 'Nombras la hora SIGUIENTE (sieben).')
          ] },
        { id: 'n5', dificultad: 'Medio', titulo: 'fünf vor halb / fünf nach halb', descripcion: ':25 y :35 con relojes y cifras.',
          auto: mix(10, [{ tipo: 'hora-leer', n: 4, minutos: [25, 35] }, { tipo: 'hora-reloj', n: 3, minutos: [25, 35] }, { tipo: 'hora-halb', n: 3 }]),
          ejercicios: [
            op('¿Cómo se dice 7:25?', 'fünf vor halb acht', ['fünf vor halb sieben', 'fünf nach halb acht', 'fünf nach sieben'], ':25 = cinco antes de la media hacia las ocho.')
          ] },
        { id: 'n6', dificultad: 'Medio', titulo: 'Todo el reloj', descripcion: 'Mezcla de todas las posiciones, leyendo y oyendo.',
          auto: mix(12, [{ tipo: 'hora-leer', n: 4 }, { tipo: 'hora-reloj', n: 4 }, { tipo: 'hora-oir', n: 4 }]) },
        { id: 'n7', dificultad: 'Medio', titulo: 'Escribir la hora', descripcion: 'Escribe la hora en alemán.',
          auto: mix(8, [{ tipo: 'hora-escribir', n: 8 }]) },
        { id: 'n8', dificultad: 'Difícil', titulo: 'kurz vor / kurz nach', descripcion: 'Minutos sueltos: 6:58, 7:02, 7:28…',
          auto: mix(8, [{ tipo: 'hora-kurz', n: 8 }]),
          ejercicios: [
            op('"kurz vor acht" es…', 'poco antes de las 8', ['poco después de las 8', 'las 8 y media', 'las 8 en punto'], 'kurz = un ratito; vor = antes.')
          ] },
        { id: 'n9', dificultad: 'Difícil', titulo: 'Oficial: de 0 a 24', descripcion: 'dreizehn Uhr zehn, neunzehn Uhr fünfzehn…',
          auto: mix(10, [{ tipo: 'hora-oficial', n: 4 }, { tipo: 'hora-convertir', n: 3 }, { tipo: 'hora-digital', n: 3 }]) },
        { id: 'n10', dificultad: 'Difícil', titulo: 'Dentro de… y um', descripcion: 'Calcula la hora que será y usa um / gegen.',
          auto: mix(8, [{ tipo: 'hora-despues', n: 4 }, { tipo: 'hora-um', n: 4 }]),
          ejercicios: [
            op('"Ich komme gegen acht" significa…', 'Llego hacia las ocho', ['Llego a las ocho exactas', 'Llego después de las ocho', 'Me voy a las ocho'], 'gegen = aproximadamente; um = hora exacta.'),
            op('Para decir "a las ocho" usas…', 'um acht Uhr', ['in acht Uhr', 'an acht Uhr', 'zu acht Uhr'], '"A las" + hora = um.')
          ] },
        { id: 'n12', dificultad: 'Medio', titulo: 'Libro p. 56: 4b, 5b y 6', descripcion: 'Los ejercicios del libro con relojes de práctica.',
          ejercicios: [
            { t: 'unir', p: '4b: une cada hora con su cifra.',
              pares: [['fünf vor zwei', '1:55'], ['halb sieben', '6:30'], ['zwanzig vor acht', '7:40'], ['zehn nach neun', '9:10']],
              why: 'fünf vor zwei = 1:55 · halb sieben = 6:30 (media hora antes de las 7) · zwanzig vor acht = 7:40 · zehn nach neun = 9:10.' },
            esc('5b (ejemplo del libro): escribe 13:10 en forma oficial.', ['dreizehn uhr zehn', 'um dreizehn uhr zehn'], 'Oficial: hora (0–24) + Uhr + minutos.'),
            { t: 'ordenar', p: 'Modelo 6: ordena la respuesta.', ok: 'Um Viertel nach sieben.', extra: [], why: 'Wann …? → Um + hora.' },
            op('Wie spät ist es? – 14:45. Forma oficial:', 'Es ist vierzehn Uhr fünfundvierzig.', ['Es ist Viertel vor drei.', 'Es ist vierzig Uhr fünfzehn.', 'Es ist zwei Uhr fünfundvierzig.'], 'Oficial: vierzehn Uhr fünfundvierzig. (Viertel vor drei es la forma de calle.)'),
            op('"Wie viel Uhr ist es?" significa lo mismo que…', 'Wie spät ist es?', ['Wann beginnt der Kurs?', 'Wie lange dauert es?', 'Um wie viel Uhr?'], 'Las dos preguntan la hora ahora.')
          ],
          auto: mix(6, [{ tipo: 'hora-oficial', n: 3 }, { tipo: 'hora-convertir', n: 3 }]) },
        { id: 'n13', dificultad: 'Fácil', titulo: 'Las partes del reloj', descripcion: 'Zifferblatt, Stundenzeiger, Minutenzeiger, Wecker…',
          ejercicios: [
            { t: 'unir', p: 'Une cada palabra con su significado.',
              pares: [['das Zifferblatt', 'la esfera'], ['der Stundenzeiger', 'la aguja de las horas'], ['der Minutenzeiger', 'la aguja de los minutos'],
                ['die Ziffer', 'el número del reloj'], ['der Wecker', 'el despertador'], ['die Armbanduhr', 'el reloj de pulsera']],
              why: 'Zeiger = aguja (de zeigen, señalar). Stunden = de las horas; Minuten = de los minutos.' },
            { t: 'clasificar', p: 'Arrastra cada palabra a su artículo: der (rojo) · die (azul) · das (verde).',
              cajas: [{ etiqueta: 'der', color: 'rojo' }, { etiqueta: 'die', color: 'azul' }, { etiqueta: 'das', color: 'verde' }],
              items: [{ t: 'Zeiger', c: 0 }, { t: 'Stundenzeiger', c: 0 }, { t: 'Minutenzeiger', c: 0 }, { t: 'Wecker', c: 0 },
                { t: 'Uhr', c: 1 }, { t: 'Ziffer', c: 1 }, { t: 'Armbanduhr', c: 1 }, { t: 'Zifferblatt', c: 2 }],
              why: 'Una palabra compuesta toma el artículo de su ÚLTIMA parte: der Zeiger → der Stundenzeiger; die Uhr → die Armbanduhr; das Blatt → das Zifferblatt.' },
            op('¿Qué significa "Stundenzeiger"?', 'la aguja de las horas', ['la aguja de los minutos', 'el segundero', 'el despertador'], 'Stunde (hora) + Zeiger (aguja).', { audio: 'Stundenzeiger' }),
            op('¿Cuál es la aguja LARGA?', 'der Minutenzeiger', ['der Stundenzeiger', 'der Sekundenzeiger', 'das Zifferblatt'], 'La larga marca los minutos: Minutenzeiger.'),
            op('Der Stundenzeiger steht auf der Sieben, der Minutenzeiger auf der Zwölf. ¿Qué hora es?', 'Sieben Uhr', ['Halb sieben', 'Zwölf Uhr', 'Sieben nach zwölf'], 'La corta en el 7 y la larga en el 12 = 7:00.'),
            op('Der große Zeiger steht auf der Sechs. ¿Qué es?', 'halb (:30)', ['en punto (:00)', 'Viertel nach (:15)', 'Viertel vor (:45)'], 'La aguja grande en el 6 = 30 minutos = halb.'),
            esc('Escribe en alemán (con artículo): la aguja de los minutos.', ['der Minutenzeiger'], 'der + Minuten + Zeiger.'),
            esc('Escribe el plural de "die Ziffer".', ['die Ziffern'], 'Ziffer → Ziffern (+n).')
          ] },
        { id: 'n11', dificultad: 'Maestro', titulo: 'Práctica ilimitada', descripcion: 'Relojes y horas al azar, sin límite.',
          partida: 10,
          auto: mix(30, [{ tipo: 'hora-leer', n: 6 }, { tipo: 'hora-reloj', n: 6 }, { tipo: 'hora-kurz', n: 6 }, { tipo: 'hora-halb', n: 6 }, { tipo: 'hora-despues', n: 3 }, { tipo: 'hora-digital', n: 3 }]) }
      ]
    }
  });
})();
