/* ============================================================
   core/reloj-visual.js — Apoyos visuales de la hora
   ------------------------------------------------------------
   Bloques nuevos para las láminas (infografia.js los busca en
   DE.bloquesExtra):

     { tipo: 'reloj-zonas' }                       esfera con las zonas nach / halb / vor
     { tipo: 'reloj-galeria', items:[{h,m,es?}] }  varios relojes con su frase y audio
     { tipo: 'reloj-lab' }                         reloj interactivo: mueve hora y minutos
   ============================================================ */

(function () {
  'use strict';

  var d = DE.dom, N = DE.num;
  DE.bloquesExtra = DE.bloquesExtra || {};

  function pol(cx, cy, r, grados) {
    var a = (grados - 90) * Math.PI / 180;
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
  }

  function arco(cx, cy, r1, r2, g1, g2) {
    var a = pol(cx, cy, r2, g1), b = pol(cx, cy, r2, g2), c = pol(cx, cy, r1, g2), e = pol(cx, cy, r1, g1);
    var grande = (g2 - g1) > 180 ? 1 : 0;
    return 'M' + a[0].toFixed(1) + ' ' + a[1].toFixed(1) +
      ' A' + r2 + ' ' + r2 + ' 0 ' + grande + ' 1 ' + b[0].toFixed(1) + ' ' + b[1].toFixed(1) +
      ' L' + c[0].toFixed(1) + ' ' + c[1].toFixed(1) +
      ' A' + r1 + ' ' + r1 + ' 0 ' + grande + ' 0 ' + e[0].toFixed(1) + ' ' + e[1].toFixed(1) + ' Z';
  }

  /* ---------------------------------------------- esfera con zonas */
  var FRASES = [
    [0, 'Uhr', ':00'], [5, 'fünf nach', ':05'], [10, 'zehn nach', ':10'], [15, 'Viertel nach', ':15'],
    [20, 'zwanzig nach', ':20'], [25, 'fünf vor halb', ':25'], [30, 'halb', ':30'], [35, 'fünf nach halb', ':35'],
    [40, 'zwanzig vor', ':40'], [45, 'Viertel vor', ':45'], [50, 'zehn vor', ':50'], [55, 'fünf vor', ':55']
  ];

  function zonas() {
    var W = 280, cx = 140, cy = 140, i, s = '';
    s += '<path class="rz-nach" d="' + arco(cx, cy, 98, 128, 2, 122) + '"/>';
    s += '<path class="rz-halb" d="' + arco(cx, cy, 98, 128, 124, 236) + '"/>';
    s += '<path class="rz-vor" d="' + arco(cx, cy, 98, 128, 238, 358) + '"/>';
    s += '<circle class="rj-cara" cx="' + cx + '" cy="' + cy + '" r="94"/>';
    for (i = 1; i <= 12; i++) {
      var p = pol(cx, cy, 74, i * 30);
      s += '<text class="rj-num rz-hnum" x="' + p[0].toFixed(1) + '" y="' + (p[1] + 5).toFixed(1) + '" text-anchor="middle">' + i + '</text>';
      var q = pol(cx, cy, 113, i * 30);
      s += '<text class="rz-mnum" x="' + q[0].toFixed(1) + '" y="' + (q[1] + 4.5).toFixed(1) + '" text-anchor="middle">' + (i === 12 ? '0' : i * 5) + '</text>';
    }
    s += '<text class="rz-centro" x="' + cx + '" y="' + (cy - 4) + '" text-anchor="middle">números = </text>' +
         '<text class="rz-centro" x="' + cx + '" y="' + (cy + 14) + '" text-anchor="middle">minutos</text>';
    function chips(lista, hora) {
      return lista.map(function (f) {
        return '<span class="rz-chip">' + d.de(f[1], false).replace('<span class="de"', '<span class="de"') +
          '<small>' + f[0] + ' min</small></span>';
      }).join('');
    }
    function grupo(cls, titulo, nota, lista, ejemplo) {
      return '<div class="rz-grupo ' + cls + '"><p class="rz-g-tit"><span class="rz-pt ' + cls + '"></span><b>' + titulo + '</b> — ' + nota + '</p>' +
        '<div class="rz-chips">' + lista.map(function (f) {
          return '<span class="rz-chip" data-hablar="' + f[1] + ' ' + ejemplo + '" role="button" tabindex="0">' + f[1] + '<small>:' + (f[0] < 10 ? '0' : '') + f[0] + '</small></span>';
        }).join('') + '</div></div>';
    }
    var html = '<div class="rz">' +
      '<svg viewBox="0 0 ' + W + ' ' + W + '" role="img" aria-label="Esfera del reloj con las zonas nach, halb y vor">' + s + '</svg>' +
      grupo('nach', 'nach', 'dices la hora que <u>acaba de pasar</u> (7:10 = zehn nach <b>sieben</b>)', [[5, 'fünf nach'], [10, 'zehn nach'], [15, 'Viertel nach'], [20, 'zwanzig nach']], 'sieben') +
      grupo('halb', 'halb', 'dices la hora <u>siguiente</u> (7:30 = halb <b>acht</b>)', [[25, 'fünf vor halb'], [30, 'halb'], [35, 'fünf nach halb']], 'acht') +
      grupo('vor', 'vor', 'dices la hora <u>siguiente</u> (7:50 = zehn vor <b>acht</b>)', [[40, 'zwanzig vor'], [45, 'Viertel vor'], [50, 'zehn vor'], [55, 'fünf vor']], 'acht') +
      '<p class="rz-nota">Ejemplo entre las 7 y las 8. Pulsa una frase para oírla. En punto: <b>sieben Uhr</b> (:00).</p></div>';
    return '<div class="info-caja">' + html + '</div>';
  }

  /* ---------------------------------------------- galería */
  function galeria(b) {
    var items = (b.items || []).map(function (it) {
      var x = N.hora(it.h, it.m), frase = it.de || x.inoff || x.off;
      return '<figure class="rg-item">' + DE.reloj.svg(it.h, it.m, { tam: b.tam || 104 }) +
        '<figcaption><span class="rg-dig">' + x.dig + '</span>' +
        '<span class="rg-de">' + d.de(frase) + '</span>' +
        (it.es ? '<span class="rg-es">' + d.esc(it.es) + '</span>' : '') + '</figcaption></figure>';
    }).join('');
    return '<div class="info-caja">' + (b.titulo ? '<p class="info-caja-titulo">' + d.esc(b.titulo) + '</p>' : '') +
      '<div class="rg">' + items + '</div></div>';
  }

  /* ---------------------------------------------- laboratorio */
  function kurzDe(h, m) {
    var sig = N.h12((h + 1) % 24), act = N.h12(h);
    if (m >= 1 && m <= 3) return 'kurz nach ' + act;
    if (m >= 57) return 'kurz vor ' + sig;
    if (m >= 27 && m <= 29) return 'kurz vor halb ' + sig;
    if (m >= 31 && m <= 33) return 'kurz nach halb ' + sig;
    return null;
  }

  function pintarLab(lab) {
    var h = +lab.querySelector('.rl-h').value, m = +lab.querySelector('.rl-m').value;
    var x = N.hora(h, m), calle = x.inoff || kurzDe(h, m);
    lab.querySelector('.rl-reloj').innerHTML = DE.reloj.svg(h, m, { tam: 170 });
    lab.querySelector('.rl-hv').textContent = h;
    lab.querySelector('.rl-mv').textContent = (m < 10 ? '0' : '') + m;
    lab.querySelector('.rl-dig').textContent = x.dig;
    var c = lab.querySelector('.rl-calle');
    c.innerHTML = calle ? d.de('Es ist ' + calle) : '<span class="rl-hint">Sin forma redonda: en la calle se redondea (kurz vor / kurz nach…)</span>';
    var o = lab.querySelector('.rl-of');
    o.innerHTML = d.de('Es ist ' + x.off);
    var otras = x.inoffTodas && x.inoffTodas.length > 1 ? 'También: ' + x.inoffTodas.slice(1).join(' · ') : '';
    lab.querySelector('.rl-otra').textContent = otras;
  }

  function lab(b) {
    var h0 = b.h == null ? 7 : b.h, m0 = b.m == null ? 25 : b.m;
    return '<div class="info-caja rl" data-rl>' +
      '<p class="info-caja-titulo">' + d.esc(b.titulo || 'Laboratorio: mueve la hora') + '</p>' +
      '<div class="rl-fila"><div class="rl-reloj"></div>' +
      '<div class="rl-datos">' +
        '<p class="rl-dig"></p>' +
        '<p class="rl-etq">De calle (inoffiziell)</p><p class="rl-calle"></p>' +
        '<p class="rl-etq">Oficial (24 h)</p><p class="rl-of"></p>' +
        '<p class="rl-otra"></p></div></div>' +
      '<label class="rl-ctl">Hora: <b class="rl-hv"></b><input class="rl-h" type="range" min="0" max="23" step="1" value="' + h0 + '"></label>' +
      '<label class="rl-ctl">Minutos: <b class="rl-mv"></b><input class="rl-m" type="range" min="0" max="59" step="1" value="' + m0 + '"></label>' +
      '<p class="rz-nota">Mueve las barras y mira cómo cambia el reloj y la frase. Prueba el 7:29 y el 7:30.</p></div>';
  }


  /* ---------------------------------------------- partes del reloj */
  var PARTES = [
    { n: 1, de: 'das Zifferblatt', es: 'la esfera', x: 35, y: 91, fon: 'TSI-fea-blat', ff: 'TSI-fa-blat' },
    { n: 2, de: 'der Stundenzeiger', es: 'la aguja de las horas (corta)', x: 40, y: 43, fon: 'SHTUN-den-tsai-gea', ff: 'SHTUN-den-TSAI-ga' },
    { n: 3, de: 'der Minutenzeiger', es: 'la aguja de los minutos (larga)', x: 65, y: 41, fon: 'mi-NUU-ten-tsai-gea', ff: 'mi-NU-ten-TSAI-ga' },
    { n: 4, de: 'der Sekundenzeiger', es: 'el segundero (fina)', x: 60, y: 67, fon: 'ze-KUN-den-tsai-gea', ff: 'ze-KUN-den-TSAI-ga' },
    { n: 5, de: 'die Ziffern', es: 'los números del reloj', x: 24, y: 57, fon: 'TSI-fan', ff: 'TSI-fan' }
  ];

  function partes() {
    var svg = DE.reloj.svg(10, 10, { tam: 260 }).replace('<circle class="rj-centro"',
      '<line class="rp-seg" x1="60" y1="60" x2="83" y2="99.8"/><circle class="rj-centro"');
    var badges = PARTES.map(function (p) {
      return '<span class="rp-badge" style="left:' + p.x + '%;top:' + p.y + '%">' + p.n + '</span>';
    }).join('');
    var filas = PARTES.map(function (p) {
      return '<li class="rp-item"><span class="rp-n">' + p.n + '</span><div>' +
        '<div class="rp-de">' + d.de(p.de) + '</div>' +
        '<div class="rp-es">' + d.esc(p.es) + '</div>' +
        '<div class="rp-fon"><span class="fonetica">' + d.esc(p.fon) + '</span> · <span class="rp-ff">fácil: ' + d.esc(p.ff) + '</span></div></div></li>';
    }).join('');
    return '<div class="info-caja"><div class="rp"><div class="rp-reloj">' + svg + badges + '</div>' +
      '<ul class="rp-lista">' + filas + '</ul></div></div>';
  }
  DE.bloquesExtra['reloj-partes'] = partes;

  DE.bloquesExtra['reloj-zonas'] = zonas;
  DE.bloquesExtra['reloj-galeria'] = galeria;
  DE.bloquesExtra['reloj-lab'] = lab;

  /** Activa los laboratorios dentro de un nodo recién construido. */
  DE.activarRelojLab = function (raiz) {
    var labs = raiz.querySelectorAll('[data-rl]');
    Array.prototype.forEach.call(labs, function (l) {
      pintarLab(l);
      l.addEventListener('input', function () { pintarLab(l); });
    });
  };
})();
