/* ============================================================
   core/posesivos.js — Possessivartikel (mein, dein, sein, ihr…)
   ------------------------------------------------------------
   Motor + apoyos visuales + generadores de ejercicios.

   Idea central: dos decisiones independientes.
     1) DUEÑO  → la raíz       (ich → mein-, du → dein-, er → sein-…)
     2) COSA   → la terminación (igual que ein/kein):
                 der: –  /  -en (Akkusativ) · das: – · die: -e · plural: -e

   Bloques para láminas:
     { tipo: 'posesivo-tablas' }   cuatro tablas, una por género (der / die / das / plural)
     { tipo: 'posesivo-lab' }      laboratorio: elige dueño, cosa y caso
   Generadores:  poses-forma · poses-escribir · poses-duenyo
   ============================================================ */

(function () {
  'use strict';

  var d = DE.dom;
  function azar(l) { return l[Math.floor(Math.random() * l.length)]; }
  function unicos(l) { var v = Object.create(null); return l.filter(function (x) { if (v[x]) return false; v[x] = 1; return true; }); }

  /* ---------------------------------------------- datos */
  var DUENOS = [
    { id: 'ich',  pron: 'ich',  etq: 'ich (yo)',          raiz: 'mein',  hint: 'mi', verbo: 0 },
    { id: 'du',   pron: 'du',   etq: 'du (tú)',           raiz: 'dein',  hint: 'tu', verbo: 1 },
    { id: 'er',   pron: 'er',   etq: 'er (él)',           raiz: 'sein',  hint: 'su (de él)', verbo: 2 },
    { id: 'es',   pron: 'es',   etq: 'es (ello)',         raiz: 'sein',  hint: 'su (de ello)', verbo: 2 },
    { id: 'sie',  pron: 'sie',  etq: 'sie (ella)',        raiz: 'ihr',   hint: 'su (de ella)', verbo: 2 },
    { id: 'wir',  pron: 'wir',  etq: 'wir (nosotros)',    raiz: 'unser', hint: 'nuestro', verbo: 3 },
    { id: 'ihr',  pron: 'ihr',  etq: 'ihr (vosotros)',    raiz: 'euer',  hint: 'vuestro', verbo: 4 },
    { id: 'sie2', pron: 'sie',  etq: 'sie (ellos/ellas)', raiz: 'ihr',   hint: 'su (de ellos)', verbo: 5 },
    { id: 'Sie',  pron: 'Sie',  etq: 'Sie (usted)',       raiz: 'Ihr',   hint: 'su (de usted)', verbo: 5 }
  ];

  var COSAS = [
    { de: 'Bruder', g: 'm', es: 'hermano' }, { de: 'Vater', g: 'm', es: 'padre' }, { de: 'Opa', g: 'm', es: 'abuelo' },
    { de: 'Onkel', g: 'm', es: 'tío' }, { de: 'Freund', g: 'm', es: 'amigo' }, { de: 'Mann', g: 'm', es: 'marido' },
    { de: 'Sohn', g: 'm', es: 'hijo' }, { de: 'Hund', g: 'm', es: 'perro' },
    { de: 'Schwester', g: 'f', es: 'hermana' }, { de: 'Mutter', g: 'f', es: 'madre' }, { de: 'Oma', g: 'f', es: 'abuela' },
    { de: 'Tante', g: 'f', es: 'tía' }, { de: 'Freundin', g: 'f', es: 'amiga' }, { de: 'Tochter', g: 'f', es: 'hija' },
    { de: 'Frau', g: 'f', es: 'esposa' }, { de: 'Katze', g: 'f', es: 'gato' },
    { de: 'Kind', g: 'n', es: 'niño/hijo' }, { de: 'Baby', g: 'n', es: 'bebé' }, { de: 'Auto', g: 'n', es: 'coche' },
    { de: 'Handy', g: 'n', es: 'móvil' }, { de: 'Haus', g: 'n', es: 'casa' },
    { de: 'Eltern', g: 'pl', es: 'padres' }, { de: 'Kinder', g: 'pl', es: 'hijos' }, { de: 'Geschwister', g: 'pl', es: 'hermanos' },
    { de: 'Großeltern', g: 'pl', es: 'abuelos' }, { de: 'Freunde', g: 'pl', es: 'amigos' }
  ];

  var ART = { m: 'der', f: 'die', n: 'das', pl: 'die' };
  var CLS = { m: 'art-der', f: 'art-die', n: 'art-das', pl: 'art-pl' };
  var GEN_ES = { m: 'masculino', f: 'femenino', n: 'neutro', pl: 'plural' };

  /** Terminación según género y caso ('nom' | 'akk'). */
  function terminacion(g, caso) {
    if (g === 'm') return caso === 'akk' ? 'en' : '';
    if (g === 'n') return '';
    return 'e';
  }

  /** forma('mein', 'm', 'akk') → 'meinen'. euer pierde la e: eure, euren. */
  function forma(raiz, g, caso) {
    var t = terminacion(g, caso);
    if (t && /^euer$/i.test(raiz)) return raiz.slice(0, -2) + 'r' + t;
    return raiz + t;
  }

  function dueno(id) { return DUENOS.filter(function (x) { return x.id === id; })[0]; }

  /** Conjuga un verbo regular o haben para el dueño (para frases de ejercicio). */
  var VERBOS = {
    besuchen: ['besuche', 'besuchst', 'besucht', 'besuchen', 'besucht', 'besuchen'],
    treffen:  ['treffe', 'triffst', 'trifft', 'treffen', 'trefft', 'treffen'],
    suchen:   ['suche', 'suchst', 'sucht', 'suchen', 'sucht', 'suchen'],
    brauchen: ['brauche', 'brauchst', 'braucht', 'brauchen', 'braucht', 'brauchen'],
    haben:    ['habe', 'hast', 'hat', 'haben', 'habt', 'haben'],
    lieben:   ['liebe', 'liebst', 'liebt', 'lieben', 'liebt', 'lieben'],
    sehen:    ['sehe', 'siehst', 'sieht', 'sehen', 'seht', 'sehen']
  };
  var PERSONAS_V = ['besuchen', 'treffen', 'sehen', 'lieben', 'haben'];
  var COSAS_V = ['suchen', 'brauchen', 'haben', 'sehen'];
  var PRON_VISIBLE = function (o) { return o.pron.charAt(0).toUpperCase() + o.pron.slice(1); };

  function esPersona(c) { return /^(Bruder|Vater|Opa|Onkel|Freund|Mann|Sohn|Schwester|Mutter|Oma|Tante|Freundin|Tochter|Frau|Kind|Baby|Eltern|Kinder|Geschwister|Großeltern|Freunde)$/.test(c.de); }

  /* ---------------------------------------------- bloque: tablas por género */
  function tablas() {
    function una(g, titulo) {
      var filas = DUENOS.map(function (o) {
        var nom = forma(o.raiz, g, 'nom'), akk = forma(o.raiz, g, 'akk');
        return '<tr><td>' + d.esc(o.etq) + '</td><td>' + d.esc(nom) + '</td><td' + (akk !== nom ? ' class="ps-cambia"' : '') + '>' + d.esc(akk) + '</td></tr>';
      }).join('');
      return '<div class="ps-tabla ps-' + g + '"><p class="ps-titulo">' + titulo + '</p>' +
        '<table><thead><tr><th>Dueño</th><th>Nominativ</th><th>Akkusativ</th></tr></thead><tbody>' + filas + '</tbody></table></div>';
    }
    return '<div class="info-caja"><div class="ps-rejilla">' +
      una('m', 'der <small>(masculino)</small>') + una('f', 'die <small>(femenino)</small>') +
      una('n', 'das <small>(neutro)</small>') + una('pl', 'die <small>(plural)</small>') +
      '</div><p class="rz-nota">Las filas en negrita son las únicas que cambian en Akkusativ: solo el masculino (der).</p></div>';
  }

  /* ---------------------------------------------- bloque: laboratorio */
  function lab() {
    var os = DUENOS.map(function (o) { return '<option value="' + o.id + '">' + d.esc(o.etq) + '</option>'; }).join('');
    var cs = COSAS.map(function (c, i) { return '<option value="' + i + '">' + ART[c.g] + ' ' + c.de + ' (' + c.es + ')</option>'; }).join('');
    return '<div class="info-caja ps-lab" data-pslab>' +
      '<p class="info-caja-titulo">Laboratorio: arma tu posesivo</p>' +
      '<label>1. ¿Quién posee? <select class="ps-o">' + os + '</select></label>' +
      '<label>2. ¿Qué posee? <select class="ps-c">' + cs + '</select></label>' +
      '<label>3. ¿Qué función tiene? <select class="ps-k"><option value="nom">Nominativ (sujeto: Das ist …)</option><option value="akk">Akkusativ (objeto: Ich sehe …)</option></select></label>' +
      '<div class="ps-res"></div></div>';
  }

  function pintarLab(el) {
    var o = dueno(el.querySelector('.ps-o').value), c = COSAS[+el.querySelector('.ps-c').value], k = el.querySelector('.ps-k').value;
    var t = terminacion(c.g, k), f = forma(o.raiz, c.g, k), raiz = f.slice(0, f.length - t.length);
    var ejemplo = k === 'akk' ? PRON_VISIBLE(o) + ' ' + VERBOS[esPersona(c) ? 'sehen' : 'suchen'][o.verbo] + ' ' + f + ' ' + c.de + '.' : 'Das ist ' + f + ' ' + c.de + '.';
    el.querySelector('.ps-res').innerHTML =
      '<p class="ps-gran"><span class="ps-raiz">' + d.esc(raiz) + '</span><span class="ps-fin ' + CLS[c.g] + '">' + (t ? d.esc(t) : '∅') + '</span> ' +
        '<span class="' + CLS[c.g] + '">' + d.esc(c.de) + '</span></p>' +
      '<ol class="ps-pasos">' +
        '<li><b>Raíz:</b> ' + d.esc(o.etq) + ' → <b>' + d.esc(o.raiz) + '-</b> <small>(' + d.esc(o.hint) + ')</small></li>' +
        '<li><b>Terminación:</b> <span class="' + CLS[c.g] + '">' + ART[c.g] + ' ' + d.esc(c.de) + '</span> (' + GEN_ES[c.g] + ') en ' + (k === 'akk' ? 'Akkusativ' : 'Nominativ') +
          ' → <b>' + (t ? '-' + t : 'sin terminación') + '</b></li>' +
      '</ol>' +
      '<p class="ps-ej">' + d.de(ejemplo) + '</p>';
  }

  DE.activarPosesivoLab = function (raiz) {
    Array.prototype.forEach.call(raiz.querySelectorAll('[data-pslab]'), function (el) {
      pintarLab(el);
      el.addEventListener('change', function () { pintarLab(el); });
    });
  };

  DE.bloquesExtra = DE.bloquesExtra || {};
  DE.bloquesExtra['posesivo-tablas'] = tablas;
  DE.bloquesExtra['posesivo-lab'] = lab;

  /* ---------------------------------------------- generadores */
  function opcionesDe(correcta, malas, n) {
    var m = unicos(malas.filter(function (x) { return x !== correcta; }));
    var ops = DE.barajar([correcta].concat(DE.barajar(m).slice(0, (n || 4) - 1)));
    return { ops: ops, ok: ops.indexOf(correcta) };
  }

  /** Frase con hueco: devuelve {frase, o, c, caso, correcta, ...}. */
  function frase(cfg) {
    cfg = cfg || {};
    var duenos = cfg.duenos ? DUENOS.filter(function (x) { return cfg.duenos.indexOf(x.id) > -1; }) : DUENOS;
    var generos = cfg.generos || ['m', 'f', 'n', 'pl'];
    var o = azar(duenos), c = azar(COSAS.filter(function (x) { return generos.indexOf(x.g) > -1; }));
    var caso = cfg.caso || azar(['nom', 'akk']);
    if (cfg.caso === 'akk' && !cfg.soloNom) caso = 'akk';
    var correcta = forma(o.raiz, c.g, caso), texto;
    if (caso === 'akk') {
      var verbo = azar(esPersona(c) ? PERSONAS_V : COSAS_V);
      texto = PRON_VISIBLE(o) + ' ' + VERBOS[verbo][o.verbo] + ' ___ ' + c.de + '.';
      // "sie" ella / ellos y "Sie": la frase no los distingue; se aclara entre paréntesis
      if (o.id === 'sie' || o.id === 'sie2' || o.id === 'Sie') texto += '   (' + o.etq + ')';
    } else {
      texto = azar(['Das ist ', 'Hier ist ', 'Dort ist ']) + '___ ' + c.de + '.   (' + o.hint + ')';
    }
    return { texto: texto, o: o, c: c, caso: caso, correcta: correcta };
  }

  function porque(f) {
    var t = terminacion(f.c.g, f.caso);
    return f.o.etq + ' → ' + f.o.raiz + '-. ' + ART[f.c.g] + ' ' + f.c.de + ' (' + GEN_ES[f.c.g] + ', ' + (f.caso === 'akk' ? 'Akkusativ' : 'Nominativ') + ') → ' +
      (t ? '-' + t : 'sin terminación') + ': ' + f.correcta + ' ' + f.c.de + '.' +
      (/^euer$/i.test(f.o.raiz) && t ? ' (euer pierde la e: eure, euren.)' : '');
  }

  function malasForma(f) {
    var malas = [];
    DUENOS.forEach(function (o) { if (o.raiz !== f.o.raiz) malas.push(forma(o.raiz, f.c.g, f.caso)); });          // dueño equivocado
    ['m', 'f', 'n', 'pl'].forEach(function (g) { malas.push(forma(f.o.raiz, g, f.caso)); malas.push(forma(f.o.raiz, g, 'akk')); }); // terminación equivocada
    return malas;
  }

  function gForma(n, cfg) {
    var res = [];
    while (res.length < n) {
      var f = frase(cfg), malas = malasForma(f);
      var mismoDueno = unicos([forma(f.o.raiz, 'm', 'nom'), forma(f.o.raiz, 'm', 'akk'), forma(f.o.raiz, 'f', 'nom')]);
      var sel = [f.correcta].concat(DE.barajar(mismoDueno.filter(function (x) { return x !== f.correcta; })).slice(0, 2),
        DE.barajar(malas.filter(function (x) { return x !== f.correcta && mismoDueno.indexOf(x) < 0; })).slice(0, 1));
      var op = opcionesDe(f.correcta, sel, 4);
      if (op.ops.length < 3) continue;
      res.push({ t: 'opcion', fijo: true, p: f.texto, ops: op.ops, ok: op.ok, why: porque(f), audio: f.texto.replace('___', f.correcta).replace(/\s{2,}\(.*$/, '') });
    }
    return res;
  }

  function gEscribir(n, cfg) {
    var res = [];
    while (res.length < n) {
      var f = frase(cfg);
      res.push({ t: 'escribir', p: f.texto + '   Escribe solo el posesivo.', ok: [f.correcta], sinMayus: true, why: porque(f) });
    }
    return res;
  }

  /** Aquí manda el DUEÑO para la raíz y la COSA para la terminación. */
  function gDuenyo(n) {
    var QUIENES = [
      { t: 'Kaan', raiz: 'sein', es: 'Kaan es él' }, { t: 'Marie', raiz: 'ihr', es: 'Marie es ella' },
      { t: 'Mara und Hannes', raiz: 'ihr', es: 'ellos (dos personas)' }, { t: 'Ich', raiz: 'mein', es: 'yo' }, { t: 'Wir', raiz: 'unser', es: 'nosotros' },
      { t: 'Der Hund', raiz: 'sein', es: 'der Hund es masculino' }, { t: 'Die Katze', raiz: 'ihr', es: 'die Katze es femenino' }
    ];
    var res = [];
    while (res.length < n) {
      var q = azar(QUIENES), c = azar(COSAS.filter(function (x) { return x.g !== 'pl' || Math.random() < 0.3; }));
      var correcta = forma(q.raiz, c.g, 'nom');
      var verbo = q.t === 'Ich' ? 'wohne' : (q.t === 'Wir' ? 'wohnen' : (/und/.test(q.t) ? 'wohnen' : 'wohnt'));
      var texto = q.t + ' und ___ ' + c.de + '.   (' + q.es + '; ' + ART[c.g] + ' ' + c.de + ')';
      var malas = [forma(q.raiz, c.g === 'f' || c.g === 'pl' ? 'm' : 'f', 'nom'), forma(q.raiz === 'sein' ? 'ihr' : 'sein', c.g, 'nom'), forma('mein', c.g, 'nom'), forma('unser', c.g, 'nom')];
      var op = opcionesDe(correcta, malas, 4);
      if (op.ops.length < 3) continue;
      var t = terminacion(c.g, 'nom');
      res.push({ t: 'opcion', fijo: true, p: texto, ops: op.ops, ok: op.ok,
        why: 'La raíz la decide el dueño (' + q.es + ' → ' + q.raiz + '-). La terminación la decide la cosa (' + ART[c.g] + ' ' + c.de + ' → ' + (t ? '-' + t : 'sin terminación') + '): ' + correcta + ' ' + c.de + '.' });
    }
    return res;
  }

  DE.gen.registrar('poses-forma', gForma);
  DE.gen.registrar('poses-escribir', gEscribir);
  DE.gen.registrar('poses-duenyo', gDuenyo);
  DE.poses = { forma: forma, DUENOS: DUENOS, COSAS: COSAS, terminacion: terminacion };
})();
