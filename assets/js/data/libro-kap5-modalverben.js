/* ============================================================
   data/libro-kap5-modalverben.js — Modalverben a fondo
   ------------------------------------------------------------
   [LIBRO] = Kursbuch 11a-c y 12 (können, müssen, wollen);
   [EXTRA] = explicaciones, sollen / dürfen / mögen de tu tabla.
   ============================================================ */

DE.registrarLeccion({
  id: 'k5-modalverben',
  titulo: 'Kap. 5 · Modalverben',
  icono: 'llave',
  grupo: 'Libro · Kapitel 5',
  color: 'indigo',
  resumen: 'können, müssen, wollen (y sollen, dürfen, mögen): conjugación, el "paréntesis" de la frase y errores típicos.',
  vista: 'infografia',

  datos: {
    titulo: 'Modalverben',
    subtitulo: 'können · müssen · wollen · sollen · dürfen · mögen',
    cinta: 'Netzwerk neu A1 · Kapitel 5',
    resumen: 'Un modal es un verbo "ayudante": cambia el sentido (puedo, debo, quiero) y empuja al otro verbo al final de la frase, en infinitivo.',

    tarjetas: [
      {
        n: 1, color: 'indigo', icono: 'idea', titulo: 'La idea: un verbo ayudante', etiqueta: 'EXTRA',
        bloques: [
          { tipo: 'texto', texto: '[EXTRA] Analogía: el modal es el jefe de la frase y el otro verbo es su empleado. El jefe (conjugado) se sienta en la posición 2. El empleado se queda al final de la oficina y no se conjuga: usa su forma de diccionario, el infinitivo.' },
          { tipo: 'tabla', encabezados: ['Español', 'Alemán'], filas: [['Puedo venir hoy.', 'Ich kann heute kommen.'], ['Tengo que trabajar mucho.', 'Ich muss viel arbeiten.']] },
          { tipo: 'aviso', icono: 'idea', texto: 'En español el infinitivo va pegado al modal ("puedo venir"). En alemán se aleja hasta el final. Si lo recuerdas como un paréntesis, nunca fallas.' }
        ]
      },
      {
        n: 2, color: 'naranja', icono: 'tabla', titulo: 'Conjugación de los 6 modales', etiqueta: 'LIBRO',
        bloques: [
          { tipo: 'texto', texto: '[LIBRO] El Kursbuch presenta können, müssen y wollen. [EXTRA] Añado sollen, dürfen y mögen porque están en tu tabla.' },
          { tipo: 'tabla', encabezados: ['', 'können', 'müssen', 'wollen', 'sollen', 'dürfen', 'mögen'], filas: [
            ['ich', 'kann', 'muss', 'will', 'soll', 'darf', 'mag'],
            ['du', 'kannst', 'musst', 'willst', 'sollst', 'darfst', 'magst'],
            ['er/sie/es', 'kann', 'muss', 'will', 'soll', 'darf', 'mag'],
            ['wir', 'können', 'müssen', 'wollen', 'sollen', 'dürfen', 'mögen'],
            ['ihr', 'könnt', 'müsst', 'wollt', 'sollt', 'dürft', 'mögt'],
            ['sie/Sie', 'können', 'müssen', 'wollen', 'sollen', 'dürfen', 'mögen']
          ] },
          { tipo: 'tabla', encabezados: ['Modal', 'Significa', 'Ejemplo'], filas: [
            ['können', 'poder / saber hacer', 'Ich kann schwimmen.'],
            ['müssen', 'tener que', 'Ich muss arbeiten.'],
            ['wollen', 'querer (hacer algo)', 'Ich will schlafen.'],
            ['sollen', 'deber / se supone que', 'Ich soll lernen.'],
            ['dürfen', 'tener permiso', 'Ich darf gehen.'],
            ['mögen', 'gustar', 'Ich mag Kaffee.']
          ] },
          { tipo: 'recuadro', clase: 'dicho', etiqueta: 'Regla de oro', titulo: 'ich = er/sie/es', bloques: [
            { tipo: 'texto', texto: 'Con ich y con er/sie/es la forma es IGUAL y no lleva terminación (ich kann, er kann). Es lo contrario de un verbo normal (ich lerne, er lernt). Con wir y sie/Sie sale el infinitivo tal cual.' }
          ] },
          { tipo: 'aviso', icono: 'idea', texto: 'Cambian la vocal en singular: können → kann, müssen → muss, dürfen → darf, mögen → mag, wollen → will. Solo wir, sie y Sie (y ihr) conservan la vocal del infinitivo.' }
        ]
      },
      {
        n: 3, color: 'turquesa', icono: 'diana', titulo: 'El paréntesis de la frase', etiqueta: 'LIBRO',
        bloques: [
          { tipo: 'texto', texto: '[LIBRO] Con un modal, el segundo verbo va al final en infinitivo. [EXTRA] Mira cómo se arma: los colores son los mismos en todas las frases.' },
          { tipo: 'modal-klammer' },
          { tipo: 'recuadro', clase: 'G', etiqueta: 'Fórmula', titulo: '', bloques: [
            { tipo: 'lista', items: ['Posición 1: sujeto (u otra cosa)', 'Posición 2: modal conjugado', 'En medio: todo lo demás', 'FINAL: infinitivo'] }
          ] }
        ]
      },
      {
        n: 4, color: 'verde', icono: 'mensaje', titulo: '¿Qué muss / kann / will? Preguntas del 11b', etiqueta: 'LIBRO',
        bloques: [
          { tipo: 'texto', texto: '[LIBRO] 11b pide responder preguntas sobre Mara: ¿Qué tiene que hacer? ¿Qué puede / no puede hacer? ¿Qué quiere hacer? Los patrones son estos (mi versión, no es la solución oficial):' },
          { tipo: 'tabla', encabezados: ['Pregunta', 'Patrón de respuesta'], filas: [
            ['Was muss Mara machen?', 'Mara muss … + infinitivo.'],
            ['Was kann Mara (nicht) machen?', 'Mara kann (nicht) … + infinitivo.'],
            ['Was will Mara machen?', 'Mara will … + infinitivo.']
          ] },
          { tipo: 'ejemplos', items: [
            { de: 'Mara muss Hausaufgaben machen.', es: 'Mara tiene que hacer tarea. (ejemplo de patrón)' },
            { de: 'Mara kann nicht kommen.', es: 'Mara no puede venir. (ejemplo de patrón)' },
            { de: 'Mara will Freunde treffen.', es: 'Mara quiere ver amigos. (ejemplo de patrón)' }
          ] },
          { tipo: 'aviso', icono: 'alerta', texto: 'Las respuestas exactas dependen del email de la página. Si quieres, pásame el texto del 11a y lo resuelvo línea por línea.' }
        ]
      },
      {
        n: 5, color: 'azul', icono: 'prohibido', titulo: 'nicht con modales', etiqueta: 'EXTRA',
        bloques: [
          { tipo: 'texto', texto: '[EXTRA] nicht va justo antes del infinitivo final (o antes del complemento que quieres negar).' },
          { tipo: 'ejemplos', items: [
            { de: 'Ich kann heute nicht kommen.', es: 'Hoy no puedo venir.' },
            { de: 'Er kann nicht schwimmen.', es: 'Él no sabe nadar.' },
            { de: 'Wir müssen nicht arbeiten.', es: 'No tenemos que trabajar. (müssen + nicht = no hace falta, NO "no se debe")' },
            { de: 'Du darfst nicht gehen.', es: 'No tienes permiso de irte / No te puedes ir.' }
          ] },
          { tipo: 'aviso', icono: 'alerta', texto: 'müssen nicht ≠ dürfen nicht. "Du musst nicht kommen" = no hace falta. "Du darfst nicht kommen" = está prohibido.' }
        ]
      },
      {
        n: 6, color: 'rosa', icono: 'alerta', titulo: 'Errores típicos', etiqueta: 'EXTRA',
        bloques: [
          { tipo: 'tabla', encabezados: ['Error', 'Correcto', 'Por qué'], filas: [
            ['Ich kann kommen heute.', 'Ich kann heute kommen.', 'El infinitivo va al FINAL'],
            ['Ich kannen kommen.', 'Ich kann kommen.', 'Con ich no se añade -en'],
            ['Er kannt kommen.', 'Er kann kommen.', 'er = ich, sin -t'],
            ['Ich kann zu kommen.', 'Ich kann kommen.', 'Con modales NO se usa zu'],
            ['Ich kann kommt.', 'Ich kann kommen.', 'El segundo verbo va en infinitivo, no conjugado'],
            ['Kann du kommen?', 'Kannst du kommen?', 'du → kannst'],
            ['Ich will gehe.', 'Ich will gehen.', 'infinitivo, no ich-Form']
          ] },
          { tipo: 'aviso', icono: 'idea', texto: 'Dos verbos conjugados juntos casi nunca existen en alemán. Si ves dos con terminación, algo está mal: uno debe estar en infinitivo.' }
        ]
      },
      {
        n: 7, color: 'morado', icono: 'mensaje', titulo: 'Diálogo para repetir en voz alta', etiqueta: 'EXTRA',
        bloques: [
          { tipo: 'lectura', modo: 'dialogo', nombres: true, titulo: 'Wer kann heute kommen?', lineas: [
            { q: 'Mara', de: 'Kannst du heute kommen?', es: '¿Puedes venir hoy?' },
            { q: 'Tim', de: 'Nein, ich kann nicht. Ich muss arbeiten.', es: 'No, no puedo. Tengo que trabajar.' },
            { q: 'Mara', de: 'Schade! Was machst du morgen?', es: '¡Qué lástima! ¿Qué haces mañana?' },
            { q: 'Tim', de: 'Morgen kann ich. Wir können Kaffee trinken.', es: 'Mañana puedo. Podemos tomar café.' },
            { q: 'Mara', de: 'Gern! Ich will auch Kuchen essen.', es: '¡Con gusto! Yo también quiero comer pastel.' }
          ] }
        ]
      }
    ]
  }
});
