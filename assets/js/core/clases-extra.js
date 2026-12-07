/* ============================================================
   core/clases-extra.js — Apoyos visuales y generadores para las
   lecciones "Alltag und Familie" y "Guten Appetit".
   ------------------------------------------------------------
   Bloques:  { tipo: 'v2-lab' }      el verbo siempre en 2.ª posición
             { tipo: 'precio-lab' }  lee precios en alemán
   Generadores: v2-ordenar · v2-vocal · precio-leer
   ============================================================ */

(function () {
  'use strict';
  var d = DE.dom;
  function azar(l) { return l[Math.floor(Math.random() * l.length)]; }
  function mayus(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

  /* ---------- verbos y frases ---------- */
  var V = [
    { inf: 'schlafen', ich: 'schlafe', er: 'schläft', wir: 'schlafen', rest: 'lange' },
    { inf: 'essen', ich: 'esse', er: 'isst', wir: 'essen', rest: 'ein Brötchen' },
    { inf: 'lesen', ich: 'lese', er: 'liest', wir: 'lesen', rest: 'die Zeitung' },
    { inf: 'fahren', ich: 'fahre', er: 'fährt', wir: 'fahren', rest: 'in die Uni' },
    { inf: 'sehen', ich: 'sehe', er: 'sieht', wir: 'sehen', rest: 'einen Film' },
    { inf: 'treffen', ich: 'treffe', er: 'trifft', wir: 'treffen', rest: 'Freunde' },
    { inf: 'trinken', ich: 'trinke', er: 'trinkt', wir: 'trinken', rest: 'einen Kaffee' },
    { inf: 'lernen', ich: 'lerne', er: 'lernt', wir: 'lernen', rest: 'Deutsch' }
  ];
  var SUJ = [{ t: 'Ich', f: 'ich' }, { t: 'Kaan', f: 'er' }, { t: 'Marie', f: 'er' }, { t: 'Wir', f: 'wir' }];
  var FRENTE = ['Am Sonntag', 'Morgens', 'Dann', 'Danach', 'Am Abend', 'Um drei Uhr', 'Heute'];

  /* ---------- bloque: laboratorio del verbo en 2.ª posición ---------- */
  var BANCO = [
    { s: 'Kaan', v: 'schläft', t: 'am Sonntag', r: 'lange' },
    { s: 'Kaan', v: 'trifft', t: 'um drei Uhr', r: 'Felix und Sarah' },
    { s: 'Ich', v: 'trinke', t: 'morgens', r: 'einen Kaffee' },
    { s: 'Er', v: 'geht', t: 'danach', r: 'ins Kino' }
  ];

  DE.bloquesExtra = DE.bloquesExtra || {};
  DE.bloquesExtra['v2-lab'] = function () {
    var os = BANCO.map(function (b, i) { return '<option value="' + i + '">' + d.esc(b.s + ' ' + b.v + ' ' + b.t + ' ' + b.r) + '</option>'; }).join('');
    return '<div class="info-caja v2-lab" data-v2lab><p class="info-caja-titulo">Laboratorio: mueve las piezas</p>' +
      '<label>Frase <select class="v2-f">' + os + '</select></label>' +
      '<div class="v2-btns"><button type="button" class="btn btn-sm" data-ini="s">Empezar con el sujeto</button>' +
      '<button type="button" class="btn btn-sm" data-ini="t">Empezar con el tiempo</button>' +
      '<button type="button" class="btn btn-sm" data-ini="r">Empezar con el resto</button></div>' +
      '<div class="mk-linea v2-res"></div><p class="v2-txt"></p></div>';
  };

  function pintarV2(el, ini) {
    var b = BANCO[+el.querySelector('.v2-f').value], pos = { s: b.s, t: b.t, r: b.r };
    var orden = [ini].concat(['s', 't', 'r'].filter(function (x) { return x !== ini; }));
    var piezas = [], k = 0;
    // el verbo siempre ocupa la posición 2
    piezas.push([orden[0], pos[orden[0]]]);
    piezas.push(['v', b.v]);
    orden.slice(1).forEach(function (x) { piezas.push([x, pos[x]]); });
    var etiqueta = { s: 'sujeto', t: 'tiempo', r: 'resto', v: 'VERBO · posición 2' };
    var clase = { s: 'a', t: 'x', r: 'x', v: 'm' };
    el.querySelector('.v2-res').innerHTML = piezas.map(function (p, i) {
      var txt = i === 0 ? mayus(p[1]) : (p[0] === 's' && p[1] !== 'Kaan' && p[1] !== 'Ich' ? p[1] : (p[0] === 's' ? p[1] : p[1]));
      return '<span class="mk-p mk-' + clase[p[0]] + '">' + d.esc(txt) + '<small>' + (i + 1) + '. ' + etiqueta[p[0]] + '</small></span>';
    }).join('');
    var frase = piezas.map(function (p, i) { return i === 0 ? mayus(p[1]) : (p[0] === 's' && p[1] === 'Er' ? 'er' : (p[0] === 's' && p[1] === 'Ich' ? 'ich' : p[1])); }).join(' ') + '.';
    el.querySelector('.v2-txt').innerHTML = d.de(frase);
  }

  DE.activarV2Lab = function (raiz) {
    Array.prototype.forEach.call(raiz.querySelectorAll('[data-v2lab]'), function (el) {
      var ini = 's';
      pintarV2(el, ini);
      el.querySelector('.v2-f').addEventListener('change', function () { pintarV2(el, ini); });
      Array.prototype.forEach.call(el.querySelectorAll('[data-ini]'), function (bt) {
        bt.addEventListener('click', function () { ini = bt.getAttribute('data-ini'); pintarV2(el, ini); });
      });
    });
  };

  /* ---------- bloque: lector de precios ---------- */
  DE.bloquesExtra['precio-lab'] = function () {
    return '<div class="info-caja pr-lab" data-prlab><p class="info-caja-titulo">Laboratorio: ¿cómo se lee?</p>' +
      '<label>Euros <input type="number" class="pr-e" min="0" max="99" value="7"></label>' +
      '<label>Centavos <input type="number" class="pr-c" min="0" max="99" value="40"></label>' +
      '<p class="pr-res"></p></div>';
  };
  function pintarPr(el) {
    var e = Math.max(0, Math.min(99, +el.querySelector('.pr-e').value || 0)), c = Math.max(0, Math.min(99, +el.querySelector('.pr-c').value || 0));
    var txt = DE.num.precio(e, c);
    el.querySelector('.pr-res').innerHTML = '<b>' + e + ',' + (c < 10 ? '0' : '') + c + ' €</b><br>' + d.de(txt);
  }
  DE.activarPrecioLab = function (raiz) {
    Array.prototype.forEach.call(raiz.querySelectorAll('[data-prlab]'), function (el) {
      pintarPr(el); el.addEventListener('input', function () { pintarPr(el); });
    });
  };

  /* ---------- generadores ---------- */
  function unicos(l) { var v = {}; return l.filter(function (x) { if (v[x]) return false; v[x] = 1; return true; }); }

  function armar(s, v, f) {
    var verbo = v[s.f], resto = v.rest;
    if (f === s.t) return s.t + ' ' + verbo + ' ' + resto + '.';
    return f + ' ' + verbo + ' ' + (s.t === 'Ich' ? 'ich' : (s.t === 'Wir' ? 'wir' : s.t)) + ' ' + resto + '.';
  }

  DE.gen.registrar('v2-ordenar', function (n) {
    var res = [];
    while (res.length < n) {
      var s = azar(SUJ), v = azar(V), f = azar(FRENTE.concat([s.t])), ok = armar(s, v, f);
      res.push({ t: 'ordenar', p: 'Ordena: ' + (f === s.t ? 'empieza con el sujeto' : 'empieza con "' + f + '"') + '. (' + v.inf + ')', ok: ok,
        why: 'Posición 1: ' + f + ' · posición 2: el verbo (' + v[s.f] + ') · después lo demás. Si empiezas con tiempo, el sujeto va DETRÁS del verbo.' });
    }
    return res;
  });

  DE.gen.registrar('v2-vocal', function (n) {
    var res = [];
    while (res.length < n) {
      var s = azar(SUJ), v = azar(V), f = azar(FRENTE), ok = v[s.f];
      var ops = unicos([ok, v.ich, v.er, v.wir, v.inf.replace(/en$/, 't') + 'e']).filter(function (x) { return true; });
      ops = DE.barajar(ops.slice(0, 4));
      if (ops.length < 3) continue;
      var sj = s.t === 'Ich' ? 'ich' : (s.t === 'Wir' ? 'wir' : s.t);
      res.push({ t: 'opcion', fijo: true, p: f + ' ___ ' + sj + ' ' + v.rest + '.   (' + v.inf + ')', ops: ops, ok: ops.indexOf(ok),
        why: v.inf + ' con ' + sj + ' → ' + ok + '.' + (v.er !== v.inf.replace(/en$/, 't') && s.f === 'er' ? ' (cambia la vocal con er/du: ' + v.inf + ' → ' + v.er + ')' : '') });
    }
    return res;
  });

  DE.gen.registrar('precio-leer', function (n) {
    var res = [];
    while (res.length < n) {
      var e = Math.floor(Math.random() * 20), c = azar([0, 5, 10, 20, 25, 30, 40, 45, 50, 65, 75, 80, 90, 99]);
      if (e === 0 && c === 0) continue;
      var ok = DE.num.precio(e, c);
      var cand = [DE.num.precio(e, c === 99 ? 90 : (c + 5)), DE.num.precio(c % 20, e), DE.num.precio(e + 1, c), DE.num.precio(e, (c + 20) % 100)];
      var ops = DE.barajar(unicos([ok].concat(cand.filter(function (x) { return x !== ok; }))).slice(0, 4));
      if (ops.length < 3) continue;
      res.push({ t: 'opcion', fijo: true, p: 'Lee el precio: ' + e + ',' + (c < 10 ? '0' : '') + c + ' €', ops: ops, ok: ops.indexOf(ok), audio: ok,
        why: 'Primero los euros, luego los centavos, sin decir "coma": ' + ok + '.' });
    }
    return res;
  });
})();
