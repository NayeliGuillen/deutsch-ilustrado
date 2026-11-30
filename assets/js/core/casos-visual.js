/* ============================================================
   core/casos-visual.js — Frases con los casos en colores
   ------------------------------------------------------------
   { tipo: 'frase-casos', titulo?, items:[ { es?, partes:[ {t, rol:'nom'|'verbo'|'akk'|'otro', q?} ] } ] }
   Cada parte es una "ficha" de color; q = la pregunta que la encuentra.
   ============================================================ */

(function () {
  'use strict';
  var d = DE.dom;
  DE.bloquesExtra = DE.bloquesExtra || {};

  var ETQ = { nom: 'Nominativ', akk: 'Akkusativ', verbo: 'verbo', otro: '' };

  DE.bloquesExtra['frase-casos'] = function (b) {
    var filas = (b.items || []).map(function (it) {
      var fichas = it.partes.map(function (p) {
        return '<span class="fc fc-' + (p.rol || 'otro') + '">' +
          '<span class="fc-t">' + d.esc(p.t) + '</span>' +
          '<span class="fc-r">' + d.esc(p.q || ETQ[p.rol] || '') + '</span></span>';
      }).join('');
      var texto = it.partes.map(function (p) { return p.t; }).join(' ');
      return '<div class="fc-fila"><div class="fc-linea">' + fichas + d.audio(texto) + '</div>' +
        (it.es ? '<p class="fc-es">' + d.esc(it.es) + '</p>' : '') + '</div>';
    }).join('');
    return '<div class="info-caja">' + (b.titulo ? '<p class="info-caja-titulo">' + d.esc(b.titulo) + '</p>' : '') + filas +
      '<p class="fc-leyenda"><span class="fc-pt nom"></span>Nominativ (sujeto) <span class="fc-pt akk"></span>Akkusativ (objeto) <span class="fc-pt verbo"></span>verbo</p></div>';
  };
})();
