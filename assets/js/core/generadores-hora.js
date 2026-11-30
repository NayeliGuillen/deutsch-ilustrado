/* ============================================================
   core/generadores-hora.js — Más ejercicios de la hora
   ------------------------------------------------------------
   Se apoyan en los generadores de hora que ya existen
   (hora-leer, hora-reloj…) y añaden cuatro tipos nuevos:

     hora-kurz      "kurz vor / nach (halb) …": minutos sueltos (6:58, 7:02, 7:28…)
     hora-halb      la trampa de halb (halb acht = 7:30), con cifras
     hora-despues   "Es ist halb acht. ¿Qué hora será dentro de 20 minutos?"
     hora-oir       escucha la hora y elige el reloj
     hora-digital   cifras (07:25) → cómo se dice en alemán

   Todos aceptan cfg.minutos (p. ej. [15, 45]) y cfg.enPunto,
   igual que los generadores de hora de generadores.js.
   ============================================================ */

(function () {
  'use strict';

  var N = DE.num;
  var barajar = DE.barajar;

  function azar(l) { return l[Math.floor(Math.random() * l.length)]; }
  function entre(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function normH(h) { return ((h % 24) + 24) % 24; }
  function unicos(l) { var v = Object.create(null); return l.filter(function (x) { if (v[x]) return false; v[x] = 1; return true; }); }

  function opciones(correcta, malas, cuantas) {
    var m = unicos(malas.filter(function (x) { return x !== correcta; }));
    var ops = barajar([correcta].concat(barajar(m).slice(0, (cuantas || 4) - 1)));
    return { ops: ops, ok: ops.indexOf(correcta) };
  }

  /** 7, 5 → "7:05" (reloj de 12 h, sin cero delante en la hora). */
  function cifras(h, m) { return ((h % 12) || 12) + ':' + (m < 10 ? '0' : '') + m; }

  /* ---------------------------------------------------------- kurz */
  function kurz(n) {
    var res = [];
    while (res.length < n) {
      var tipo = azar(['nach', 'vor', 'vorhalb', 'nachhalb']);
      var h = entre(1, 23), act = N.h12(h), sig = N.h12(normH(h + 1)), m, texto, regla;
      if (tipo === 'nach') {
        m = entre(1, 3); texto = 'kurz nach ' + act;
        regla = 'Pocos minutos DESPUÉS de las ' + act + ': kurz nach + la hora que acaba de pasar.';
      } else if (tipo === 'vor') {
        m = entre(57, 59); texto = 'kurz vor ' + sig;
        regla = 'Pocos minutos ANTES de las ' + sig + ': kurz vor + la hora que viene.';
      } else if (tipo === 'vorhalb') {
        m = entre(27, 29); texto = 'kurz vor halb ' + sig;
        regla = 'Un poco antes de la media: kurz vor halb + la hora SIGUIENTE (' + sig + '), porque halb cuenta hacia ella.';
      } else {
        m = entre(31, 33); texto = 'kurz nach halb ' + sig;
        regla = 'Un poco después de la media: kurz nach halb + la hora SIGUIENTE (' + sig + ').';
      }
      var malos = ['kurz nach ' + act, 'kurz vor ' + sig, 'kurz vor halb ' + sig, 'kurz nach halb ' + sig,
        'kurz vor ' + act, 'kurz nach ' + sig, 'kurz vor halb ' + act];
      var o = opciones(texto, malos);
      res.push({ t: 'opcion', fijo: true, reloj: [h, m], p: '¿Qué hora marca el reloj? (forma inoficial, con «kurz»)',
        ops: o.ops, ok: o.ok, audio: texto,
        why: texto + '. ' + regla + ' "kurz" = un ratito, unos minutos (no se dice cuántos).' });
    }
    return res;
  }

  /* ---------------------------------------------------------- halb */
  function halb(n) {
    var res = [], formas = [
      { m: 30, txt: 'halb ', frase: 'media hora ANTES de las ' },
      { m: 25, txt: 'fünf vor halb ', frase: 'cinco minutos antes de la media hacia las ' },
      { m: 35, txt: 'fünf nach halb ', frase: 'cinco minutos después de la media hacia las ' }
    ];
    while (res.length < n) {
      var f = azar(formas), x = entre(1, 12), pal = N.h12(x);
      var base = ((x + 10) % 12) + 1;                 // la hora anterior (halb acht → 7)
      var ok = cifras(base, f.m);
      var malos = [cifras(x, f.m), cifras(x, 0), cifras(base, 0), cifras(x, 30), cifras(base, 30), cifras((x % 12) + 1, f.m)];
      var o = opciones(ok, malos);
      res.push({ t: 'opcion', fijo: true, p: 'Es ist ' + f.txt + pal + '. ¿Qué hora es en cifras?', ops: o.ops, ok: o.ok, audio: 'Es ist ' + f.txt + pal,
        why: f.txt + pal + ' = ' + ok + '. Cuenta ' + f.frase + pal + ' (' + pal + ' = ' + cifras(x, 0) + '). Truco: quita media hora a la hora que oyes con halb.' });
    }
    return res;
  }

  /* ---------------------------------------------------------- después */
  function despues(n, cfg) {
    var res = [], MIN5 = [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55], DELTAS = [10, 15, 20, 25, 30, 45, 60];
    while (res.length < n) {
      var t = { h: entre(1, 22), m: azar(cfg && cfg.minutos ? cfg.minutos : MIN5) }, d = azar(DELTAS);
      var total = t.h * 60 + t.m + d, h2 = normH(Math.floor(total / 60)), m2 = total % 60;
      var x0 = N.hora(t.h, t.m), x2 = N.hora(h2, m2);
      if (!x0.inoff || !x2.inoff) continue;
      var malos = [];
      [[h2, (m2 + 5) % 60], [h2, (m2 + 55) % 60], [normH(h2 + 1), m2], [normH(h2 - 1), m2], [t.h, (t.m + d) % 60]].forEach(function (c) {
        var f = N.hora(c[0], c[1]).inoff; if (f) malos.push(f);
      });
      var o = opciones(x2.inoff, malos);
      if (o.ops.length < 3) continue;
      res.push({ t: 'opcion', fijo: true,
        p: 'Es ist ' + x0.inoff + '. ¿Qué hora será dentro de ' + d + ' minutos? (forma inoficial)', ops: o.ops, ok: o.ok, audio: x2.inoff,
        why: x0.inoff + ' = ' + x0.dig.replace(/^0/, '') + '. Más ' + d + ' minutos = ' + x2.dig.replace(/^0/, '') + ' = ' + x2.inoff + '.' });
    }
    return res;
  }

  /* ---------------------------------------------------------- oír / digital */
  function oir(n, cfg) {
    return DE.gen.generar({ tipo: 'hora-reloj', n: n, minutos: cfg && cfg.minutos, enPunto: cfg && cfg.enPunto }).map(function (ex) {
      ex.p = 'Escucha la hora y elige el reloj que corresponde. (Pulsa el altavoz.)';
      return ex;
    });
  }

  function digital(n, cfg) {
    return DE.gen.generar({ tipo: 'hora-leer', n: n, minutos: cfg && cfg.minutos, enPunto: cfg && cfg.enPunto }).map(function (ex) {
      var d = N.hora(ex.reloj[0], ex.reloj[1]).dig;
      delete ex.reloj;
      ex.p = 'En el reloj digital pone ' + d + '. ¿Cómo se dice en la forma inoficial (la de todos los días)?';
      return ex;
    });
  }

  DE.gen.registrar('hora-kurz', kurz);
  DE.gen.registrar('hora-halb', halb);
  DE.gen.registrar('hora-despues', despues);
  DE.gen.registrar('hora-oir', oir);
  DE.gen.registrar('hora-digital', digital);
})();
