/* ============================================================
   core/modales.js — Modalverben (können, müssen, wollen, sollen, dürfen, mögen)
   ------------------------------------------------------------
   Bloque:  { tipo: 'modal-klammer' }  diagrama "paréntesis" de la frase
   Generadores: modal-forma · modal-escribir · modal-orden · modal-verbo
   ============================================================ */

(function () {
  'use strict';
  var d = DE.dom;
  function azar(l) { return l[Math.floor(Math.random() * l.length)]; }

  var PERS = [
    { p: 'ich', i: 0 }, { p: 'du', i: 1 }, { p: 'er', i: 2 }, { p: 'sie', i: 2 }, { p: 'wir', i: 3 }, { p: 'ihr', i: 4 }, { p: 'sie (ellos)', i: 5, mostrar: 'sie' }, { p: 'Sie', i: 5 }
  ];
  var MOD = {
    können: { f: ['kann', 'kannst', 'kann', 'können', 'könnt', 'können'], es: 'poder / saber hacer' },
    müssen: { f: ['muss', 'musst', 'muss', 'müssen', 'müsst', 'müssen'], es: 'tener que' },
    wollen: { f: ['will', 'willst', 'will', 'wollen', 'wollt', 'wollen'], es: 'querer (hacer algo)' },
    sollen: { f: ['soll', 'sollst', 'soll', 'sollen', 'sollt', 'sollen'], es: 'deber / se supone que' },
    dürfen: { f: ['darf', 'darfst', 'darf', 'dürfen', 'dürft', 'dürfen'], es: 'tener permiso' },
    mögen:  { f: ['mag', 'magst', 'mag', 'mögen', 'mögt', 'mögen'], es: 'gustar / querer (cosas)' }
  };
  var VERBOS = [
    ['kommen', 'venir', 'heute kommen', 'hoy venir'], ['lernen', 'estudiar', 'Deutsch lernen', 'estudiar alemán'],
    ['arbeiten', 'trabajar', 'heute arbeiten', 'trabajar hoy'], ['schlafen', 'dormir', 'lange schlafen', 'dormir mucho'],
    ['kochen', 'cocinar', 'Pizza kochen', 'cocinar pizza'], ['trinken', 'beber', 'Kaffee trinken', 'beber café'],
    ['spielen', 'jugar', 'Fußball spielen', 'jugar fútbol'], ['helfen', 'ayudar', 'dir helfen', 'ayudarte'],
    ['gehen', 'ir', 'nach Hause gehen', 'ir a casa'], ['sprechen', 'hablar', 'Deutsch sprechen', 'hablar alemán'],
    ['lesen', 'leer', 'ein Buch lesen', 'leer un libro'], ['schreiben', 'escribir', 'eine E-Mail schreiben', 'escribir un correo']
  ];

  function conj(m, i) { return MOD[m].f[i]; }
  function pron(o) { return o.mostrar || o.p; }
  function mayus(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

  function frase(modal, o, v) {
    return mayus(pron(o)) + ' ' + conj(modal, o.i) + ' ' + v[2] + '.';
  }

  DE.bloquesExtra = DE.bloquesExtra || {};
  DE.bloquesExtra['modal-klammer'] = function () {
    function ej(partes, titulo) {
      var cel = partes.map(function (x) { return '<span class="mk-p mk-' + x[1] + '">' + d.esc(x[0]) + '<small>' + x[2] + '</small></span>'; }).join('');
      return '<div class="mk-fila"><p class="mk-tit">' + titulo + '</p><div class="mk-linea">' + cel + '</div></div>';
    }
    return '<div class="info-caja mk">' +
      '<p class="rz-nota">El modal es la puerta de entrada (posición 2) y el otro verbo, en infinitivo, se queda al final. Todo lo demás va en medio, como en un paréntesis.</p>' +
      ej([['Ich', 'a', 'posición 1'], ['kann', 'm', 'posición 2 · modal'], ['heute', 'x', 'medio'], ['Deutsch', 'x', 'medio'], ['lernen', 'i', 'FINAL · infinitivo']], 'Frase normal') +
      ej([['Heute', 'a', 'posición 1'], ['kann', 'm', 'posición 2 · modal'], ['ich', 'x', 'medio'], ['Deutsch', 'x', 'medio'], ['lernen', 'i', 'FINAL · infinitivo']], 'Empieza con otra cosa: el modal sigue en 2') +
      ej([['Kannst', 'm', 'posición 1 · modal'], ['du', 'x', 'medio'], ['heute', 'x', 'medio'], ['kommen', 'i', 'FINAL · infinitivo']], 'Pregunta sí/no: el modal va primero') +
      ej([['Was', 'a', 'posición 1'], ['kannst', 'm', 'posición 2 · modal'], ['du', 'x', 'medio'], ['machen', 'i', 'FINAL · infinitivo']], 'Pregunta con palabra (W-Frage)') +
      '</div>';
  };

  /* ---- generadores ---- */
  function barajarOps(ok, malas) {
    var set = {}, l = [ok]; malas.forEach(function (m) { if (m !== ok && !set[m]) { set[m] = 1; l.push(m); } });
    var ops = DE.barajar(l.slice(0, 4));
    return { ops: ops, ok: ops.indexOf(ok) };
  }

  DE.gen.registrar('modal-forma', function (n, cfg) {
    var lista = (cfg && cfg.modales) || ['können', 'müssen', 'wollen'];
    var res = [];
    while (res.length < n) {
      var m = azar(lista), o = azar(PERS), v = azar(VERBOS), ok = conj(m, o.i);
      var malas = [conj(m, 3), conj(m, 1), conj(m, 0), conj(m, 4), m === 'können' ? 'kannen' : conj(m, 3) + 't'];
      var o2 = barajarOps(ok, malas); if (o2.ops.length < 3) continue;
      res.push({ t: 'opcion', fijo: true, p: mayus(pron(o)) + ' ___ ' + v[2] + '.   (' + m + ')', ops: o2.ops, ok: o2.ok,
        audio: frase(m, o, v),
        why: m + ' con "' + pron(o) + '" → ' + ok + '.' + ((o.i === 0 || o.i === 2) && m !== 'mögen' ? ' (ich y er/sie/es llevan la MISMA forma: sin -t ni -st, y el vocal cambia en singular.)' : '') });
    }
    return res;
  });

  DE.gen.registrar('modal-escribir', function (n, cfg) {
    var lista = (cfg && cfg.modales) || ['können', 'müssen', 'wollen'];
    var res = [];
    while (res.length < n) {
      var m = azar(lista), o = azar(PERS), v = azar(VERBOS);
      res.push({ t: 'escribir', p: mayus(pron(o)) + ' ___ ' + v[2] + '.   (' + m + ': ' + MOD[m].es + ')   Escribe solo el modal.', ok: [conj(m, o.i)], sinMayus: true,
        why: m + ' con "' + pron(o) + '" → ' + conj(m, o.i) + '.' });
    }
    return res;
  });

  DE.gen.registrar('modal-orden', function (n, cfg) {
    var lista = (cfg && cfg.modales) || ['können', 'müssen', 'wollen'];
    var res = [];
    while (res.length < n) {
      var m = azar(lista), o = azar(PERS.filter(function (x) { return x.p !== 'sie (ellos)'; })), v = azar(VERBOS), ok = frase(m, o, v);
      var partes = ok.replace('.', '').split(' ');
      res.push({ t: 'ordenar', p: 'Ordena (el modal en 2.ª posición, el infinitivo al final):   ' + v[3] + ' (' + m + ')', ok: ok, why: 'Posición 1: sujeto · posición 2: modal conjugado · medio · FINAL: infinitivo. → ' + ok });
    }
    return res;
  });

  DE.gen.registrar('modal-verbo', function (n, cfg) {
    var res = [];
    while (res.length < n) {
      var m = azar(['können', 'müssen', 'wollen', 'sollen', 'dürfen']), o = azar(PERS.slice(0, 5)), v = azar(VERBOS);
      var f = frase(m, o, v), ok = v[0];
      var malas = [conj(m, o.i) + 't', v[0].replace(/en$/, 'e'), v[0].replace(/en$/, 't'), 'zu ' + v[0]];
      var o2 = barajarOps(ok, malas); if (o2.ops.length < 3) continue;
      res.push({ t: 'opcion', fijo: true, p: mayus(pron(o)) + ' ' + conj(m, o.i) + ' ' + v[2].split(' ').slice(0, -1).join(' ') + ' ___.', ops: o2.ops, ok: o2.ok,
        why: 'Con un modal, el segundo verbo va al FINAL y en infinitivo (sin zu): ' + ok + '.' });
    }
    return res.map(function (e) { e.p = e.p.replace(/\s+___/, ' ___'); return e; });
  });

  DE.modales = { MOD: MOD, PERS: PERS };
})();
