/* ============================================================
   data/examen14-mi-texto.js — Mi texto para el examen oral
   ------------------------------------------------------------
   El texto personal de Nayeli (≈ 75 palabras) frase por frase:
   audio, pronunciación, traducción y cómo está armada cada
   oración (posición 1, verbo, sujeto, resto, final).
   ============================================================ */

(function () {
  'use strict';

  var F = [
    { de: 'Ich heiße Nayeli und ich wohne in San Pedro Sula.', es: 'Me llamo Nayeli y vivo en San Pedro Sula.',
      fon: 'ij JAI-se na-YE-li unt ij VOO-ne in san PE-dro SU-la',
      piezas: [['Ich', 'sujeto'], ['heiße', 'verbo (heißen)'], ['Nayeli', 'tu nombre'], ['und', 'conector: une, no cuenta'], ['ich', 'sujeto'], ['wohne', 'verbo (wohnen)'], ['in San Pedro Sula', 'dónde']],
      x: ['Dos oraciones unidas con und; cada una con su verbo conjugado con ich (terminación -e).', 'ß suena "s"; ei suena "ai"; w suena "v".'] },
    { de: 'Ich bin vierundzwanzig Jahre alt.', es: 'Tengo 24 años.',
      fon: 'ij bin FIIA-unt-tsvan-tsij YAA-re ALT',
      piezas: [['Ich', 'sujeto'], ['bin', 'verbo (sein)'], ['vierundzwanzig Jahre alt', 'la edad']],
      x: ['La edad se dice con sein (ser/estar), no con haben: Ich bin 24 Jahre alt.', 'Los números van "al revés": 24 = vier-und-zwanzig (cuatro y veinte), todo junto.', 'z = "ts" · J = "y".'] },
    { de: 'Ich habe am dreißigsten Januar Geburtstag.', es: 'Mi cumpleaños es el 30 de enero.',
      fon: 'ij JAA-be am DRAI-sij-sten YA-nu-ar gue-BUURTS-taak',
      piezas: [['Ich', 'sujeto'], ['habe', 'verbo (haben)'], ['am dreißigsten Januar', 'cuándo'], ['Geburtstag', 'cumpleaños']],
      x: ['Fórmula fija: Ich habe am … Geburtstag (literal: "tengo el … cumpleaños").', 'Fecha = am + número ordinal. Desde 20 se agrega -sten: dreißig → dreißigsten.', 'Geburtstag va con mayúscula (sustantivo); la g siempre suena como en "gato".'] },
    { de: 'Ich stehe um sechs Uhr auf und trinke einen Kaffee.', es: 'Me levanto a las seis y tomo un café.',
      fon: 'ij SHTEE-e um ZEKS UUA AUF unt TRIN-ke AI-nen KA-fe',
      piezas: [['Ich', 'sujeto'], ['stehe', 'verbo (aufstehen)'], ['um sechs Uhr', 'hora'], ['auf', 'final: prefijo'], ['und', 'conector'], ['trinke', 'verbo (trinken)'], ['einen Kaffee', 'Akkusativ']],
      x: ['aufstehen es separable: stehe va en la posición 2 y auf se va al final.', 'um + hora exacta.', 'Después de und no se repite ich porque es el mismo sujeto.', 'der Kaffee es masculino; lo que tomas va en Akkusativ: ein → einen.'] },
    { de: 'Von Montag bis Freitag arbeite ich als Programmiererin.', es: 'De lunes a viernes trabajo como programadora.',
      fon: 'fon MOON-taak bis FRAI-taak AR-bai-te ij als pro-gra-MII-re-rin',
      piezas: [['Von Montag bis Freitag', 'posición 1'], ['arbeite', 'verbo (arbeiten)'], ['ich', 'sujeto'], ['als Programmiererin', 'profesión']],
      x: ['Empieza con el tiempo (von … bis) → el verbo sigue en la posición 2 e ich pasa detrás.', 'als = como (profesión). -in = forma femenina: Programmierer → Programmiererin.', 'v suena "f" (von) · los días van con mayúscula.'] },
    { de: 'Am Wochenende gehe ich gern ins Kino oder ich spiele Videospiele.', es: 'Los fines de semana me gusta ir al cine o juego videojuegos.',
      fon: 'am VO-jen-en-de GUEE-e ij guern ins KII-no OO-da ij SHPII-le VII-de-o-shpii-le',
      piezas: [['Am Wochenende', 'posición 1'], ['gehe', 'verbo (gehen)'], ['ich', 'sujeto'], ['gern ins Kino', 'gusto + a dónde'], ['oder', 'conector'], ['ich', 'sujeto'], ['spiele', 'verbo (spielen)'], ['Videospiele', 'qué']],
      x: ['Posición 1 = Am Wochenende → verbo + sujeto.', 'gern va justo después del verbo y el sujeto: "me gusta hacerlo".', 'ins = in + das (das Kino). oder no ocupa posición.', 'sp al inicio suena "shp"; ie = "i" larga.'] },
    { de: 'Ich höre auch gern Musik und ich male gern.', es: 'También me gusta escuchar música y me gusta pintar.',
      fon: 'ij JOE-re auj guern mu-ZIIK unt ij MAA-le guern',
      piezas: [['Ich', 'sujeto'], ['höre', 'verbo (hören)'], ['auch gern Musik', 'también + gusto'], ['und', 'conector'], ['ich', 'sujeto'], ['male', 'verbo (malen)'], ['gern', 'gusto']],
      x: ['auch (también) va antes de gern.', 'malen = pintar (un cuadro); verbo regular: ich male.', 'ö: di "e" con los labios redondos como para "o". Musik: fuerza al final, mu-ZIIK.'] },
    { de: 'Ich koche nicht gern, ich esse lieber im Restaurant.', es: 'No me gusta cocinar; prefiero comer en un restaurante.',
      fon: 'ij KO-je nijt guern, ij E-se LII-ba im res-to-RANG',
      piezas: [['Ich', 'sujeto'], ['koche', 'verbo (kochen)'], ['nicht gern', 'no me gusta'], ['ich', 'sujeto'], ['esse', 'verbo (essen)'], ['lieber im Restaurant', 'prefiero + dónde']],
      x: ['nicht gern = no me gusta hacerlo.', 'lieber = prefiero (gern → lieber → am liebsten).', 'im = in + dem. ch después de o = "j" áspera (koche).', 'Con ich, essen no cambia: ich esse (du/er isst).'] },
    { de: 'Mein Hund heißt Max.', es: 'Mi perro se llama Max.',
      fon: 'main JUNT JAIST MAKS',
      piezas: [['Mein Hund', 'sujeto'], ['heißt', 'verbo (heißen)'], ['Max', 'nombre']],
      x: ['der Hund es masculino → mein (sin -e). Con una mujer o plural sería meine.', 'El sujeto es "mein Hund" (él) → heißt con -t.', 'La d final suena "t": Hund = "junt".'] }
  ];

  var COLORES = ['rosa', 'azul', 'rojo', 'naranja', 'indigo', 'verde', 'morado', 'turquesa', 'rojo'];
  var ICONOS = ['personas', 'regalo', 'calendario', 'reloj', 'lapiz', 'jugar', 'corazon', 'comida', 'corazon'];

  var tarjetas = [{
    n: 1, color: 'rosa', icono: 'mensaje', titulo: 'El texto completo', etiqueta: 'EXTRA',
    bloques: [
      { tipo: 'lectura', titulo: 'Über mich', lineas: F.map(function (f) { return { de: f.de, es: f.es }; }) },
      { tipo: 'aviso', icono: 'idea', texto: 'Escucha una frase, repítela en voz alta dos veces y sigue. Al final, dilo completo sin mirar.' }
    ]
  }].concat(F.map(function (f, i) {
    return {
      n: i + 2, color: COLORES[i], icono: ICONOS[i] || 'mensaje', titulo: 'Frase ' + (i + 1), etiqueta: 'EXTRA',
      bloques: [
        { tipo: 'ejemplos', items: [{ de: f.de, es: f.es, fon: f.fon }] },
        { tipo: 'tabla', encabezados: ['Pieza', 'Qué es'], filas: f.piezas.map(function (p) { return [p[0], p[1]]; }) },
        { tipo: 'lista', items: f.x }
      ]
    };
  }));

  DE.registrarLeccion({
    id: 'ex14-mi-texto',
    titulo: 'Mi texto oral (Nayeli)',
    icono: 'mensaje',
    grupo: 'Examen 14 dic',
    color: 'rosa',
    resumen: 'Tu texto de unas 75 palabras frase por frase: audio, pronunciación, traducción y cómo está armada cada oración.',
    vista: 'infografia',
    datos: {
      titulo: 'Mi texto oral',
      subtitulo: 'Ich heiße Nayeli …',
      cinta: 'para decirlo sin leer',
      resumen: 'Posición 2, gern, separables, am + fecha, von … bis, Akkusativ y posesivo: todo en un solo texto. Cada tarjeta explica una frase.',
      tarjetas: tarjetas
    }
  });
})();
