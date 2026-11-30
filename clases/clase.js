/* ============================================================
   clases/clase.js — Piezas comunes de las páginas de clase
   ------------------------------------------------------------
   Cada página de clase (clases/AAAA-MM-DD-tema.html) usa Tailwind
   y reutiliza el motor de la guía:
     ../assets/js/core/app.js, store.js, voz.js  → audio en alemán
     ../assets/js/data/libro-kapN-vocabulario.js → pronunciaciones
   Este archivo junta lo que se repetía en cada página:
     - Pronunciación (Pron. / Fácil) tomada de las lecciones de la guía
     - Tarjetas de vocabulario con colores de género de la guía
     - Botones de audio en todo lo marcado con data-voz
     - Velocidad de voz y aviso si falta la voz alemana
     - Ejercicios de completar, modo repaso y transcripción con buscador
   Uso (al final de la página, después de cargar la guía):
     Clase.iniciar({ lecciones: ['k5-vocabulario'], pronExtra: {...},
                     vocab: [...], ejercicios: [...] });
   ============================================================ */

window.Clase = (function () {
  'use strict';

  // Colores de género: los mismos de la guía (der rojo, die azul, das verde, plural morado)
  var GEN = {
    der: 'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-200',
    die: 'bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-200',
    das: 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-200',
    pl:  'bg-purple-100 text-purple-800 dark:bg-purple-900/50 dark:text-purple-200',
    otro: 'bg-stone-200 text-stone-700 dark:bg-stone-700 dark:text-stone-200'
  };

  var PRON = {};
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

  /* ---- Pronunciación ------------------------------------- */
  function cargarPron(ids, extra) {
    (ids || []).forEach(function (id) {
      var l = window.DE && DE.leccion(id);
      if (!l || !l.datos || !l.datos.categorias) return;
      l.datos.categorias.forEach(function (c) {
        (c.palabras || []).forEach(function (p) { if (p.fon && !PRON[p.de]) PRON[p.de] = p; });
      });
    });
    Object.assign(PRON, extra || {});
  }
  function pron() {
    for (var i = 0; i < arguments.length; i++) if (PRON[arguments[i]]) return PRON[arguments[i]];
    return null;
  }
  // En un <span class="block"> para que también sirva dentro de etiquetas en línea.
  function lineaPron(p) {
    if (!p) return '';
    return '<span class="pron block mt-0.5 text-xs font-mono font-normal italic text-teal-700 dark:text-teal-300 leading-snug">' +
      '<span class="not-italic font-sans text-[10px] uppercase tracking-wide text-stone-500">Pron.</span> ' + esc(p.fon) +
      ' <span class="not-italic font-sans text-[10px] uppercase tracking-wide text-stone-500 ml-2">Fácil</span> ' + esc(p.fonFacil) + '</span>';
  }
  function leyenda(id, leccionId) {
    var el = document.getElementById(id);
    var l = window.DE && DE.leccion(leccionId);
    if (!el || !l || !l.datos.leyenda) return;
    el.innerHTML = l.datos.leyenda.map(function (x) { return '<p><b>' + esc(x.titulo) + ':</b> ' + esc(x.texto) + '</p>'; }).join('');
  }

  /* ---- Vocabulario ---------------------------------------- */
  // grupo: { titulo, es, items: [{ de, es, gen: 'der'|'die'|'das'|'pl'|null, nota?, marca? }] }
  function vocabulario(id, grupos) {
    var grid = document.getElementById(id);
    if (!grid) return;
    grupos.forEach(function (g) {
      var card = document.createElement('div');
      card.className = 'p-4 rounded-lg bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700';
      card.innerHTML =
        '<div class="mb-3"><span class="font-bold text-lg">' + esc(g.titulo) + '</span>' +
        (g.es ? ' <span class="es text-sm text-stone-500">· ' + esc(g.es) + '</span>' : '') + '</div>' +
        '<ul class="grid grid-cols-1 gap-y-2.5 text-sm">' + g.items.map(function (it) {
          var palabra = it.gen ? it.de.replace(/^(der|die|das) /, '') : it.de;
          var art = it.gen ? (it.gen === 'pl' ? 'die' : it.gen) : (it.tipo || 'verbo');
          return '<li class="min-w-0"><div class="flex flex-wrap items-baseline gap-x-2">' +
            '<span class="px-1.5 rounded text-xs font-mono font-bold ' + (GEN[it.gen] || GEN.otro) + '">' + esc(art) + '</span>' +
            '<span class="font-medium" data-voz="' + esc(it.de) + '">' + esc(palabra) + '</span>' +
            (it.marca ? '<span class="text-xs px-1.5 rounded bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-200">' + esc(it.marca) + '</span>' : '') +
            '<span class="es text-stone-500">' + esc(it.es) + (it.nota ? ' <span class="text-stone-400">· ' + esc(it.nota) + '</span>' : '') + '</span>' +
            '</div>' + lineaPron(pron(it.de)) + '</li>';
        }).join('') + '</ul>';
      grid.appendChild(card);
    });
  }
  // Elementos sueltos con data-pron="clave": se les agrega la línea de pronunciación
  function pronSueltas() {
    document.querySelectorAll('[data-pron]').forEach(function (el) {
      var p = pron(el.dataset.pron);
      if (p) el.insertAdjacentHTML(el.tagName === 'SPAN' ? 'beforeend' : 'afterend', lineaPron(p));
    });
  }

  /* ---- Audio (voz.js de la guía) -------------------------- */
  var ICONO = '<svg viewBox="0 0 24 24" class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg>';
  var EN_LINEA = { SPAN: 1, I: 1, B: 1 };

  function textoAleman(el) {
    if (el.dataset.voz) return el.dataset.voz;
    var c = el.cloneNode(true);
    c.querySelectorAll('.es, .font-sans, .voz-btn, .pron').forEach(function (n) { n.remove(); });
    c.querySelectorAll('br').forEach(function (br) { br.replaceWith(' | '); });
    c.querySelectorAll('p, li, div').forEach(function (n) { n.append(' | '); });   // párrafos = frases separadas
    return c.textContent
      .replace(/([.?!])?\s*\|\s*/g, function (m, p) { return (p || '.') + ' '; })   // cada renglón, una frase
      .replace(/\s[–·/]\s/g, ', ').replace(/^–\s*/, '').replace(/…/g, '')
      .replace(/([.?!])\s*,\s*/g, '$1 ')
      .replace(/\s+/g, ' ').trim();
  }
  function botonVoz(el) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'voz-btn inline-flex items-center justify-center align-middle w-6 h-6 ml-1 rounded-full text-red-700 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-red-700';
    b.setAttribute('aria-label', 'Escuchar en alemán');
    b.title = 'Escuchar';
    b.innerHTML = ICONO;
    b.addEventListener('click', function (e) { e.preventDefault(); DE.voz.hablar(textoAleman(el), b); });
    if (EN_LINEA[el.tagName]) el.insertAdjacentElement('afterend', b); else el.appendChild(b);
  }
  function audio() {
    // Toast y animación que usa voz.js
    if (!document.getElementById('toast')) {
      var t = document.createElement('div');
      t.id = 'toast'; t.hidden = true;
      t.className = 'fixed bottom-4 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-lg shadow-lg text-sm bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900';
      document.body.appendChild(t);
    }
    var st = document.createElement('style');
    st.textContent = '.voz-btn.sonando{animation:pulso .7s ease-in-out infinite;background:#b91c1c;color:#fff}' +
      '@keyframes pulso{50%{transform:scale(1.18)}}@media (prefers-reduced-motion:reduce){.voz-btn.sonando{animation:none}}';
    document.head.appendChild(st);

    document.querySelectorAll('[data-voz]').forEach(botonVoz);

    var vel = document.getElementById('velocidad-voz');
    if (vel) {
      vel.value = DE.store.obtener('velocidadVoz') || 0.9;
      vel.addEventListener('input', function () { DE.store.fijar('velocidadVoz', Number(vel.value)); });
    }
    var aviso = document.getElementById('aviso-voz');
    if (aviso) {
      var revisar = function () {
        var e = DE.voz.estado();
        aviso.hidden = DE.store.obtener('permitirVozAjena') || !(e.nivel === 'aviso' || e.nivel === 'error');
      };
      document.addEventListener('de:voces', revisar);
      revisar(); setTimeout(revisar, 1500);
      var permitir = document.getElementById('permitir-voz');
      if (permitir) permitir.addEventListener('click', function () { DE.store.fijar('permitirVozAjena', true); aviso.hidden = true; });
    }
  }

  /* ---- Modo repaso: ocultar el español --------------------- */
  function modoRepaso() {
    var btn = document.getElementById('toggleEs');
    if (!btn) return;
    var oculto = false;
    btn.addEventListener('click', function () {
      oculto = !oculto;
      document.querySelectorAll('.es').forEach(function (el) { el.classList.toggle('invisible', oculto); });
      btn.textContent = oculto ? 'Mostrar español' : 'Ocultar español (modo repaso)';
    });
  }

  /* ---- Ejercicios de completar ---------------------------- */
  // [frase con ___, solución, pista]
  function ejercicios(id, lista) {
    var cont = document.getElementById(id);
    if (!cont) return;
    var norm = function (s) { return s.trim().toLowerCase().replace(/ae/g, 'ä').replace(/oe/g, 'ö').replace(/ue/g, 'ü').replace(/ss/g, 'ß').replace(/\s+/g, ' '); };
    var score = 0;
    var total = document.getElementById('total'); if (total) total.textContent = lista.length;
    lista.forEach(function (e, i) {
      var partes = e[0].split('___');
      var d = document.createElement('div');
      d.className = 'p-3 rounded-lg bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-sm';
      d.innerHTML = '<form class="flex flex-wrap items-center gap-2 font-mono">' +
        '<span>' + esc(partes[0]) + '</span><input id="' + id + i + '" autocomplete="off" aria-label="Respuesta" class="w-28 px-2 py-1 rounded border border-stone-300 dark:border-stone-600 bg-stone-50 dark:bg-stone-900"><span>' + esc(partes[1] || '') + '</span>' +
        '<button class="ml-auto font-sans text-xs px-2 py-1 rounded bg-stone-200 dark:bg-stone-700 hover:bg-stone-300 dark:hover:bg-stone-600">Revisar</button></form>' +
        '<div class="msg mt-1 text-xs" hidden></div>';
      var f = d.querySelector('form'), inp = d.querySelector('input'), msg = d.querySelector('.msg'), ok = false;
      f.addEventListener('submit', function (ev) {
        ev.preventDefault();
        var bien = norm(inp.value) === norm(e[1]);
        msg.hidden = false;
        msg.className = 'msg mt-1 text-xs ' + (bien ? 'text-green-700 dark:text-green-400' : 'text-red-700 dark:text-red-400');
        msg.textContent = (bien ? '✔ Correcto · ' : '✘ Era "' + e[1] + '" · ') + e[2];
        if (bien && !ok) { ok = true; score++; var s = document.getElementById('score'); if (s) s.textContent = score; }
      });
      cont.appendChild(d);
    });
  }

  /* ---- Transcripción con buscador ------------------------- */
  function fmt(s) {
    var h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = s % 60, p = function (n) { return String(n).padStart(2, '0'); };
    return (h ? h + ':' + p(m) : p(m)) + ':' + p(x);
  }
  function transcripcion() {
    var datos = document.getElementById('txData'), box = document.getElementById('tx'), buscar = document.getElementById('buscar');
    if (!datos || !box) return;
    var lineas = datos.textContent.split('\n')
      .map(function (l) { return l.match(/^\[(\d\d):(\d\d):(\d\d)\] (.*)$/); }).filter(Boolean)
      .map(function (m) { return { t: (+m[1]) * 3600 + (+m[2]) * 60 + (+m[3]), txt: m[4] }; });
    function pintar(q) {
      var re = q ? new RegExp('(' + q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'gi') : null;
      var vis = q ? lineas.filter(function (l) { return l.txt.toLowerCase().indexOf(q.toLowerCase()) !== -1; }) : lineas;
      box.innerHTML = vis.map(function (l) {
        var libro = /^\[audio del libro\] /.test(l.txt);
        var txt = esc(l.txt.replace(/^\[audio del libro\] /, ''));
        if (re) txt = txt.replace(re, '<mark class="bg-yellow-200 dark:bg-yellow-700/60 dark:text-white rounded px-0.5">$1</mark>');
        return '<div class="flex gap-3 px-3 py-1.5' + (libro ? ' bg-teal-50 dark:bg-teal-900/20' : '') + '">' +
          '<span class="font-mono text-xs text-stone-500 shrink-0 pt-0.5 tabular-nums">' + fmt(l.t) + '</span>' +
          '<span class="min-w-0">' + (libro ? '<span class="text-[10px] uppercase tracking-wide text-teal-700 dark:text-teal-300 mr-1">Audio</span>' : '') + txt + '</span></div>';
      }).join('');
      var c = document.getElementById('conteo');
      if (c) c.textContent = q ? vis.length + ' líneas con "' + q + '"' : lineas.length + ' líneas';
    }
    pintar('');
    if (buscar) buscar.addEventListener('input', function (e) { pintar(e.target.value.trim()); });
  }

  /* ---- Arranque ------------------------------------------- */
  function iniciar(op) {
    cargarPron(op.lecciones, op.pronExtra);
    if (op.leyenda) leyenda('leyendaPron', op.leyenda);
    if (op.vocab) vocabulario('vocabGrid', op.vocab);
    pronSueltas();
    if (op.antesDelAudio) op.antesDelAudio();   // contenido que la página genera con data-voz
    audio();
    modoRepaso();
    if (op.ejercicios) ejercicios('ejercicios', op.ejercicios);
    transcripcion();
  }

  return { iniciar: iniciar, pron: pron, lineaPron: lineaPron, botonVoz: botonVoz, fmt: fmt };
})();
