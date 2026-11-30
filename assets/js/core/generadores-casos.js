/* ============================================================
   core/generadores-casos.js — Nominativ y Akkusativ
   ------------------------------------------------------------
     caso-articulo   Ich sehe ___ Hund.           der / den / die / das
     caso-indef      Das ist ___ Tisch. / Ich habe ___ Tisch.   ein / eine / einen
     caso-rol        «Den Hund sieht der Mann.» ¿qué caso tiene «den Hund»?
     caso-pronombre  Ich kenne Paul. Ich kenne ___.   er / ihn …
   Todos aceptan cfg.modo = 'nom' | 'akk' (por defecto, mezcla).
   ============================================================ */

(function () {
  'use strict';

  function azar(l) { return l[Math.floor(Math.random() * l.length)]; }
  function barajar(l) { return DE.barajar(l.slice()); }

  var N = [
    { s: 'Hund', g: 'm', es: 'perro', k: 'cosa' }, { s: 'Tisch', g: 'm', es: 'mesa', k: 'cosa' }, { s: 'Bahnhof', g: 'm', es: 'estación', k: 'cosa' },
    { s: 'Brief', g: 'm', es: 'carta', k: 'leer' }, { s: 'Computer', g: 'm', es: 'ordenador', k: 'cosa' }, { s: 'Apfel', g: 'm', es: 'manzana', k: 'comer' },
    { s: 'Käse', g: 'm', es: 'queso', k: 'comer' }, { s: 'Kaffee', g: 'm', es: 'café', k: 'beber' },
    { s: 'Katze', g: 'f', es: 'gato', k: 'cosa' }, { s: 'Tasche', g: 'f', es: 'bolso', k: 'cosa' }, { s: 'Zeitung', g: 'f', es: 'periódico', k: 'leer' },
    { s: 'Banane', g: 'f', es: 'plátano', k: 'comer' }, { s: 'Tomate', g: 'f', es: 'tomate', k: 'comer' }, { s: 'Uhr', g: 'f', es: 'reloj', k: 'cosa' },
    { s: 'Buch', g: 'n', es: 'libro', k: 'leer' }, { s: 'Brot', g: 'n', es: 'pan', k: 'comer' }, { s: 'Auto', g: 'n', es: 'coche', k: 'cosa' },
    { s: 'Handy', g: 'n', es: 'móvil', k: 'cosa' }, { s: 'Wasser', g: 'n', es: 'agua', k: 'beber' }, { s: 'Ei', g: 'n', es: 'huevo', k: 'comer' }
  ];
  var PERSONAS = [
    { s: 'Mann', g: 'm', es: 'hombre' }, { s: 'Bruder', g: 'm', es: 'hermano' }, { s: 'Frau', g: 'f', es: 'mujer' },
    { s: 'Schwester', g: 'f', es: 'hermana' }, { s: 'Kind', g: 'n', es: 'niño' }
  ];
  var VERBOS = [
    { v: 'sieht', inf: 'sehen', es: 've', k: ['cosa', 'leer', 'comer', 'beber'] }, { v: 'sucht', inf: 'suchen', es: 'busca', k: ['cosa', 'leer'] },
    { v: 'braucht', inf: 'brauchen', es: 'necesita', k: ['cosa', 'leer', 'beber'] }, { v: 'kauft', inf: 'kaufen', es: 'compra', k: ['cosa', 'leer', 'comer', 'beber'] },
    { v: 'hat', inf: 'haben', es: 'tiene', k: ['cosa', 'leer'] }, { v: 'isst', inf: 'essen', es: 'come', k: ['comer'] },
    { v: 'trinkt', inf: 'trinken', es: 'bebe', k: ['beber'] }, { v: 'liest', inf: 'lesen', es: 'lee', k: ['leer'] },
    { v: 'nimmt', inf: 'nehmen', es: 'toma', k: ['cosa', 'comer', 'beber'] }, { v: 'findet', inf: 'finden', es: 'encuentra', k: ['cosa', 'leer'] }
  ];

  var DEF = { m: ['der', 'den'], f: ['die', 'die'], n: ['das', 'das'] };      // [nom, akk]
  var IND = { m: ['ein', 'einen'], f: ['eine', 'eine'], n: ['ein', 'ein'] };

  function modo(cfg) { return cfg && cfg.modo ? cfg.modo : azar(['nom', 'akk']); }
  function objetoPara(verbo, g) {
    var pool = N.filter(function (x) { return verbo.k.indexOf(x.k) >= 0 && (!g || x.g === g); });
    return azar(pool);
  }
  function nomBonito(x) { return x.s + ' (' + x.es + ')'; }

  /* ---------------------------------------------- artículo definido */
  function articulo(n, cfg) {
    var res = [];
    while (res.length < n) {
      var m = modo(cfg), x = azar(N), frase, ok, why;
      if (m === 'nom') {
        frase = azar(['Das ist ___ ' + x.s + '.', 'Hier ist ___ ' + x.s + '.', 'Wo ist ___ ' + x.s + '?']);
        ok = DEF[x.g][0];
        why = 'Con "ist" (sein) el sustantivo es sujeto/identificación: Nominativ, el artículo no cambia → ' + ok + ' ' + x.s + '.';
      } else {
        var vb = azar(VERBOS.filter(function (z) { return z.k.indexOf(x.k) >= 0; }));
        frase = 'Er ' + vb.v + ' ___ ' + x.s + '.';
        ok = DEF[x.g][1];
        why = vb.inf + ' pide objeto directo (¿wen/was ' + vb.v.replace(/t$/, 't') + ' er?) = Akkusativ. ' +
          (x.g === 'm' ? 'Masculino: der → den.' : 'Femenino y neutro no cambian: ' + ok + '.');
      }
      var ops = m === 'nom' ? ['der', 'die', 'das'] : ['der', 'den', 'die', 'das'];
      res.push({ t: 'opcion', fijo: true, p: frase + '   (' + x.es + ')', ops: ops, ok: ops.indexOf(ok), why: why + ' ' + frase.replace('___', ok), audio: frase.replace('___', ok) });
    }
    return res;
  }

  /* ---------------------------------------------- ein / eine / einen */
  function indef(n, cfg) {
    var res = [], NOM = ['Das ist', 'Hier ist', 'Dort ist', 'Wo ist'];
    while (res.length < n) {
      var m = modo(cfg), x = azar(N), frase, ok, why;
      if (m === 'nom') {
        var ini = azar(NOM);
        frase = ini === 'Wo ist' ? 'Wo ist ___ ' + x.s + '?' : ini + ' ___ ' + x.s + '.';
        ok = IND[x.g][0];
        why = '"' + ini + '" = sein → Nominativ: ' + ok + ' ' + x.s + '. Con sein no existe "einen".';
      } else {
        var vb = azar(VERBOS.filter(function (z) { return z.k.indexOf(x.k) >= 0 && z.inf !== 'sehen'; }));
        var ini2 = azar(['Ich ' + vbYo(vb), 'Es gibt', 'Wir ' + vbYo(vb, true)]);
        frase = ini2 + ' ___ ' + x.s + '.';
        ok = IND[x.g][1];
        why = (/^Es gibt/.test(ini2) ? '"es gibt" siempre pide Akkusativ.' : vb.inf + ' pide objeto directo = Akkusativ.') +
          (x.g === 'm' ? ' Masculino: ein → einen.' : ' Femenino y neutro no cambian: ' + ok + '.');
      }
      var ops = ['ein', 'eine', 'einen'];
      res.push({ t: 'opcion', fijo: true, p: frase + '   (' + x.es + ')', ops: ops, ok: ops.indexOf(ok), why: why + ' ' + frase.replace('___', ok), audio: frase.replace('___', ok) });
    }
    return res;
  }
  function vbYo(vb, nosotros) {
    var base = vb.inf;
    var irreg = { sehen: ['sehe', 'sehen'], haben: ['habe', 'haben'], essen: ['esse', 'essen'], lesen: ['lese', 'lesen'], nehmen: ['nehme', 'nehmen'] };
    if (irreg[base]) return irreg[base][nosotros ? 1 : 0];
    return nosotros ? base : base.replace(/en$/, 'e');
  }

  /* ---------------------------------------------- función de la frase */
  function rol(n) {
    var res = [];
    while (res.length < n) {
      var sub = azar(PERSONAS), vb = azar(VERBOS), obj = objetoPara(vb), invertir = obj.g === 'm' && Math.random() < 0.5;   // solo si "den" delata el objeto
      var s = DEF[sub.g][0] + ' ' + sub.s, o = DEF[obj.g][1] + ' ' + obj.s;
      var frase = invertir ? cap(o) + ' ' + vb.v + ' ' + s + '.' : cap(s) + ' ' + vb.v + ' ' + o + '.';
      var preguntaObj = Math.random() < 0.5, frag = preguntaObj ? o : s;
      var ok = preguntaObj ? 1 : 0, ops = ['Nominativ (¿wer? quién hace)', 'Akkusativ (¿wen/was? a quién/qué)'];
      var why = preguntaObj
        ? 'Pregunta: ¿Wen/Was ' + vb.v + ' ' + s + '? → ' + o + '. Es el objeto directo = Akkusativ.'
        : 'Pregunta: ¿Wer ' + vb.v + '? → ' + s + '. Es el sujeto = Nominativ.';
      if (invertir) why += ' El orden está cambiado, pero la función no: "den" delata al objeto.';
      res.push({ t: 'opcion', fijo: true, p: frase + '   —   ¿Qué caso tiene «' + frag + '»?', ops: ops, ok: ok, why: why, audio: frase });
    }
    return res;
  }
  function cap(t) { return t.charAt(0).toUpperCase() + t.slice(1); }

  /* ---------------------------------------------- pronombres */
  function pronombre(n) {
    var P = [
      { nom: 'ich', akk: 'mich', frase: 'Du siehst ___.', quien: 'yo', ctx: '' },
      { nom: 'du', akk: 'dich', frase: 'Ich sehe ___.', quien: 'tú', ctx: '' },
      { nom: 'er', akk: 'ihn', frase: 'Das ist Paul. Ich kenne ___ gut.', quien: 'él (Paul)', ctx: '' },
      { nom: 'wir', akk: 'uns', frase: 'Du siehst ___.', quien: 'nosotros', ctx: '' },
      { nom: 'ihr', akk: 'euch', frase: 'Ich sehe ___.', quien: 'vosotros', ctx: '' }
    ];
    var res = [];
    while (res.length < n) {
      var x = azar(P), otros = barajar(['mich', 'dich', 'ihn', 'uns', 'euch', 'er', 'du', 'ich'].filter(function (z) { return z !== x.akk; })).slice(0, 3);
      var ops = barajar([x.akk].concat(otros));
      res.push({ t: 'opcion', fijo: true, p: x.frase + '   (' + x.quien + ', objeto)', ops: ops, ok: ops.indexOf(x.akk),
        why: 'Objeto directo = Akkusativ: ' + x.nom + ' → ' + x.akk + '. ' + x.frase.replace('___', x.akk), audio: x.frase.replace('___', x.akk) });
    }
    return res;
  }

  DE.gen.registrar('caso-articulo', articulo);
  DE.gen.registrar('caso-indef', indef);
  DE.gen.registrar('caso-rol', rol);
  DE.gen.registrar('caso-pronombre', pronombre);
})();
