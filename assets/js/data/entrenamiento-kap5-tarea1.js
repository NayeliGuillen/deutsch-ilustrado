/* ============================================================
   data/entrenamiento-kap5-tarea1.js — Tarea 1 (entrenador)
   ------------------------------------------------------------
   Repite con ejercicios nuevos lo que pide la p. 58-59.
   ============================================================ */

(function () {
  'use strict';

  function op(p, ok, otros, why) { return { t: 'opcion', p: p, ops: [ok].concat(otros), ok: 0, why: why }; }
  function esc(p, ok, why) { return { t: 'escribir', p: p, ok: ok, why: why }; }

  DE.registrarLeccion({
    id: 'k5-tarea1-entrenamiento',
    titulo: 'Kap. 5 · Tarea 1 · Entrenamiento',
    icono: 'jugar',
    grupo: 'Libro · Kapitel 5',
    color: 'rojo',
    resumen: 'Cuatro niveles: am/um, la familia (8a/8b), mein/meine/meinen y el calendario de Lea.',
    vista: 'entrenador',

    datos: {
      intro: 'Ejercicios nuevos con el mismo patrón que tu tarea. 90 % o más para pasar de nivel.',
      niveles: [
        { id: 'n1', dificultad: 'Fácil', titulo: 'am o um (7a)', descripcion: 'Día o parte del día → am. Hora exacta → um.',
          ejercicios: [
            op('Hast du ___ Nachmittag Zeit?', 'am', ['um', 'von', 'bis'], 'Nachmittag = parte del día → am.'),
            op('Ich habe ___ 18 Uhr Zeit.', 'um', ['am', 'von', 'in'], '18 Uhr = hora → um.'),
            op('Gehen wir ___ Samstag ins Kino?', 'am', ['um', 'bis', 'von'], 'Samstag = día → am.'),
            op('___ Wochenende fahre ich nach Hamburg.', 'Am', ['Um', 'Von', 'Bis'], 'Wochenende → am.'),
            op('Wann ist der Test? – ___ Freitag.', 'Am', ['Um', 'In', 'Von'], 'Día → am.'),
            op('Wir treffen uns ___ halb acht.', 'um', ['am', 'bis', 'von'], 'halb acht = hora → um.'),
            op('Ich habe ___ Viertel nach vier Training.', 'um', ['am', 'bis', 'von'], 'Viertel nach vier = hora → um.'),
            op('___ Abend gehe ich ins Kino.', 'Am', ['Um', 'Von', 'In'], 'Abend → am.')
          ] },
        { id: 'n2', dificultad: 'Medio', titulo: 'Die Verwandten (8a)', descripcion: 'Artículo y pareja masculino–femenino.',
          ejercicios: [
            op('der Opa = der ___', 'Großvater', ['Vater', 'Bruder', 'Onkel'], 'Opa = Großvater (más coloquial).'),
            op('die Oma = die ___', 'Großmutter', ['Mutter', 'Tante', 'Schwester'], 'Oma = Großmutter.'),
            op('Mutter + Vater = die ___', 'Eltern', ['Kinder', 'Geschwister', 'Großeltern'], 'Eltern = padres.'),
            op('Sohn + Tochter = die ___', 'Kinder', ['Eltern', 'Geschwister', 'Verwandten'], 'Kinder = hijos.'),
            op('Bruder + Schwester = die ___', 'Geschwister', ['Kinder', 'Eltern', 'Großeltern'], 'Geschwister = hermanos.'),
            op('Opa + Oma = die ___', 'Großeltern', ['Eltern', 'Kinder', 'Geschwister'], 'Großeltern = abuelos.'),
            op('Das Mädchen es…', 'das', ['die', 'der', 'plural'], 'Diminutivo -chen → neutro.'),
            op('Foto: un hombre adulto = ___', 'der Mann', ['die Frau', 'der Junge', 'das Baby'], 'der Mann.'),
            op('Foto: un niño = ___', 'der Junge', ['das Mädchen', 'der Mann', 'das Baby'], 'der Junge.'),
            op('Foto: un bebé = ___', 'das Baby', ['der Junge', 'das Mädchen', 'die Frau'], 'das Baby (neutro).')
          ] },
        { id: 'n3', dificultad: 'Medio', titulo: 'mein, meine o meinen (8d)', descripcion: 'Pregunta: ¿der, die, das o plural? ¿sujeto u objeto?',
          ejercicios: [
            op('Ich besuche ___ Großeltern.', 'meine', ['mein', 'meinen', 'meines'], 'Großeltern = plural → -e.'),
            op('___ Schwester wohnt in Berlin.', 'Meine', ['Mein', 'Meinen', 'Meiner'], 'Schwester = die → -e.'),
            op('Siehst du ___ Bruder?', 'meinen', ['mein', 'meine', 'meines'], 'der Bruder en Akkusativ → -en.'),
            op('Ich treffe ___ Mann in Hamburg.', 'meinen', ['mein', 'meine', 'meines'], 'der Mann, objeto → -en.'),
            op('Am Sonntag sehe ich ___ Familie.', 'meine', ['mein', 'meinen', 'meines'], 'die Familie → -e.'),
            op('___ Kinder gehen in die Schule.', 'Meine', ['Mein', 'Meinen', 'Meiner'], 'Kinder = plural → -e.'),
            op('Ich mag ___ Geschwister sehr.', 'meine', ['mein', 'meinen', 'meines'], 'Geschwister = plural → -e.'),
            op('Das ist ___ Auto.', 'mein', ['meine', 'meinen', 'meines'], 'das Auto → sin terminación.'),
            op('Ich habe ___ Hund.', 'meinen', ['mein', 'meine', 'meiner'], 'der Hund en Akkusativ (haben) → -en.'),
            op('Er besucht ___ Oma.', 'seine', ['sein', 'seinen', 'ihre'], 'Er → sein-; die Oma → -e.')
          ] },
        { id: 'n4', dificultad: 'Difícil', titulo: 'Wochenkalender von Lea (7c)', descripcion: 'Responde escribiendo la frase completa.',
          ejercicios: [
            esc('Lea geht ins Kino: Donnerstag, 20 Uhr. Wann geht Lea ins Kino?', ['Am Donnerstag um 20 Uhr.', 'Am Donnerstag um 20 Uhr'], 'am + día + um + hora.'),
            esc('Familienfeier: Samstag, 15 Uhr. Wann ist die Familienfeier?', ['Am Samstag um 15 Uhr.', 'Am Samstag um 15 Uhr'], 'am Samstag um 15 Uhr.'),
            esc('Oma besuchen: Freitag, 16 Uhr. Wann besucht Lea Oma?', ['Am Freitag um 16 Uhr.', 'Am Freitag um 16 Uhr'], 'am Freitag um 16 Uhr.'),
            esc('Schwimmen: Mittwoch, 8–10 Uhr. Wann geht Lea ins Schwimmbad?', ['Am Mittwoch von 8 bis 10 Uhr.', 'Am Mittwoch von 8 bis 10 Uhr'], 'Duración → von … bis.'),
            esc('Arbeiten: Dienstag, 16–21 Uhr. Wann arbeitet Lea?', ['Am Dienstag von 16 bis 21 Uhr.', 'Am Dienstag von 16 bis 21 Uhr'], 'am + día + von … bis.'),
            esc('Paula treffen: Sonntag, 18 Uhr. Wann trifft Lea Paula?', ['Am Sonntag um 18 Uhr.', 'Am Sonntag um 18 Uhr'], 'am Sonntag um 18 Uhr.')
          ] }
      ]
    }
  });
})();
