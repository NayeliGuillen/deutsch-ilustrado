/* ============================================================
   data/clase-alltag-familia.js — Alltag und Familie a fondo
   ------------------------------------------------------------
   Basada en la clase del 23 nov (Netzwerk neu A1, Kapitel 5,
   pp. 52-56) y en las páginas de familia (pp. 58-59).
   [LIBRO] = lo que trae el libro / la clase; [EXTRA] = ayudas.
   ============================================================ */

DE.registrarLeccion({
  id: 'alltag-familia',
  titulo: 'Alltag und Familie a fondo',
  icono: 'personas',
  grupo: 'Libro · Kapitel 5',
  color: 'rosa',
  resumen: 'El día de Kaan, el verbo en posición 2, morgens / am Morgen, verbos que cambian la vocal y la familia, con laboratorio.',
  vista: 'infografia',

  datos: {
    titulo: 'Alltag und Familie',
    subtitulo: 'Tu día, tu familia y el verbo en posición 2',
    cinta: 'Clase 23 nov · Netzwerk neu A1 · Kapitel 5',
    resumen: 'Meta: contar tu día y hablar de tu familia con frases correctas. La regla que lo sostiene todo: el verbo SIEMPRE en la posición 2.',

    tarjetas: [
      {
        n: 1, color: 'turquesa', icono: 'calendario', titulo: 'El domingo de Kaan', etiqueta: 'LIBRO',
        bloques: [
          { tipo: 'texto', texto: '[LIBRO] Las 7 fotos del ejercicio 1a cuentan el día de Kaan. [EXTRA] Léelas en voz alta: son el modelo de las frases que tú vas a escribir.' },
          { tipo: 'tabla', encabezados: ['Foto', 'Frase', 'Significa'], filas: [
            ['A', { de: 'Er besucht seine Oma.' }, 'Visita a su abuela.'],
            ['B', { de: 'Kaan geht in die Mensa.' }, 'Va al comedor.'],
            ['C', { de: 'Kaan frühstückt und liest Nachrichten.' }, 'Desayuna y lee las noticias.'],
            ['D', { de: 'Kaan trifft Marie.' }, 'Se encuentra con Marie.'],
            ['E', { de: 'Er fährt in die Uni.' }, 'Va a la universidad (en vehículo).'],
            ['F', { de: 'Kaan duscht.' }, 'Se ducha.'],
            ['G', { de: 'Er lernt in der Bibliothek.' }, 'Estudia en la biblioteca.']
          ] },
          { tipo: 'lectura', modo: 'dialogo', nombres: true, titulo: 'Tobi llama a Kaan (2a)', lineas: [
            { q: 'Tobi', de: 'Hey Kaan, hier ist Tobi. Was machst du am Sonntag? Hast du Zeit?', es: 'Oye Kaan, soy Tobi. ¿Qué haces el domingo? ¿Tienes tiempo?' },
            { q: 'Kaan', de: 'Am Sonntag will ich erst mal lange schlafen.', es: 'El domingo primero quiero dormir hasta tarde.' },
            { q: 'Tobi', de: 'Okay. Dann vielleicht um zwölf?', es: 'Bueno. ¿Entonces tal vez a las doce?' },
            { q: 'Kaan', de: 'Nee, am Sonntagmittag esse ich immer mit meiner Familie.', es: 'No, el domingo al mediodía siempre como con mi familia.' },
            { q: 'Tobi', de: 'Und am Nachmittag?', es: '¿Y en la tarde?' },
            { q: 'Kaan', de: 'Um drei treffe ich Felix und Sarah im Café Centro.', es: 'A las tres me veo con Felix y Sarah en el Café Centro.' },
            { q: 'Tobi', de: 'Ja, schade. Dann vielleicht nächstes Wochenende.', es: 'Qué lástima. Entonces quizá el próximo fin de semana.' },
            { q: 'Kaan', de: 'Tut mir leid. Wir telefonieren, ja? Bis dann!', es: 'Lo siento. Hablamos por teléfono, ¿sí? ¡Hasta luego!' }
          ] },
          { tipo: 'aviso', icono: 'idea', texto: 'Frases útiles del diálogo: Hast du Zeit? (¿Tienes tiempo?) · Schade. (Qué lástima.) · Tut mir leid. (Lo siento.) · Bis dann! (¡Hasta luego!)' }
        ]
      },
      {
        n: 2, color: 'naranja', icono: 'llave', titulo: 'La regla de oro: el verbo en posición 2', etiqueta: 'LIBRO',
        bloques: [
          { tipo: 'texto', texto: '[EXTRA] Analogía: la frase es un tren y el verbo es el vagón número 2, siempre. Puedes cambiar qué vagón va primero (el sujeto, el día, "dann"…), pero el verbo no se mueve del puesto 2. Lo que cambia de sitio es el sujeto: pasa detrás del verbo.' },
          { tipo: 'v2-lab' },
          { tipo: 'tabla', encabezados: ['Posición 1', 'Posición 2 · VERBO', 'Resto'], filas: [
            ['Kaan', 'liest', 'am Sonntag Zeitung.'],
            ['Am Sonntag', 'liest', 'Kaan Zeitung.'],
            ['Dann', 'duscht', 'er.'],
            ['Morgens', 'trinke', 'ich einen Kaffee.'],
            ['Um drei', 'trifft', 'er Felix und Sarah.']
          ] },
          { tipo: 'aviso', icono: 'idea', texto: 'und, aber, oder no cuentan como posición 1. "Ich trinke Kaffee und ich esse Müsli": después de "und" empieza otra frase normal.' }
        ]
      },
      {
        n: 3, color: 'rosa', icono: 'alerta', titulo: 'Verbos que cambian la vocal', etiqueta: 'LIBRO',
        bloques: [
          { tipo: 'texto', texto: '[LIBRO] Con du y er/sie/es estos verbos cambian la vocal. Con ich, wir, ihr, sie/Sie NO. [EXTRA] Es el error más común de la clase.' },
          { tipo: 'tabla', encabezados: ['Infinitivo', 'ich', 'du', 'er / sie / es'], filas: [
            ['schlafen', 'schlafe', 'schläfst', 'schläft'],
            ['fahren', 'fahre', 'fährst', 'fährt'],
            ['essen', 'esse', 'isst', 'isst'],
            ['treffen', 'treffe', 'triffst', 'trifft'],
            ['lesen', 'lese', 'liest', 'liest'],
            ['sehen', 'sehe', 'siehst', 'sieht']
          ] },
          { tipo: 'aviso', icono: 'idea', texto: 'Los cambios son a → ä, e → i y e → ie. Mira bien: er isst (con dos s) ≠ es ist (es / está).' },
          { tipo: 'tabla', encabezados: ['Error', 'Correcto', 'Por qué'], filas: [
            ['Am Sonntag schlaft Kaan lange.', 'Am Sonntag schläft Kaan lange.', 'a → ä con er'],
            ['Danach treffen er Marie.', 'Danach trifft er Marie.', 'e → i con er, y el verbo concuerda con er'],
            ['Dann liest ich ein Buch.', 'Dann lese ich ein Buch.', 'Con ich no cambia la vocal'],
            ['Am Sonntag gehen Kaan ins Kino.', 'Am Sonntag geht Kaan ins Kino.', 'Kaan = er → geht']
          ] }
        ]
      },
      {
        n: 4, color: 'azul', icono: 'reloj', titulo: 'morgens o am Morgen', etiqueta: 'LIBRO',
        bloques: [
          { tipo: 'texto', texto: '[EXTRA] Dos formas de decir "en la mañana". Una es para UN día concreto y otra para SIEMPRE.' },
          { tipo: 'tabla', encabezados: ['Una vez (ese día)', 'Siempre (todos los días)', 'Significa'], filas: [
            ['am Morgen', 'morgens', 'en la mañana'], ['am Mittag', 'mittags', 'al mediodía'], ['am Nachmittag', 'nachmittags', 'en la tarde'],
            ['am Abend', 'abends', 'en la noche'], ['in der Nacht', 'nachts', 'de madrugada'], ['am Montag', 'montags', 'el lunes / los lunes']
          ] },
          { tipo: 'aviso', icono: 'alerta', texto: 'La forma de "siempre" va en minúscula, con -s y SIN "am". Por eso "Am morgens" está mal.' },
          { tipo: 'recuadro', clase: 'frases', etiqueta: 'Modelo', titulo: 'Un día completo', bloques: [
            { tipo: 'ejemplos', items: [
              { de: 'Morgens trinke ich einen Kaffee und esse Müsli mit Obst.', es: 'En las mañanas tomo un café y como cereal con fruta.' },
              { de: 'Dann gehe ich ins Büro.', es: 'Después voy a la oficina.' },
              { de: 'Am Nachmittag gehe ich zur Universität.', es: 'En la tarde voy a la universidad.' },
              { de: 'Abends esse ich Eier und trinke Kaffee. Dann sehe ich einen Film.', es: 'En las noches como huevos y tomo café. Después veo una película.' }
            ] }
          ] },
          { tipo: 'aviso', icono: 'idea', texto: 'Conectores para contar un día: zuerst (primero) · dann / danach (después) · später (más tarde) · am Ende (al final). Todos ocupan la posición 1: el verbo va justo detrás.' }
        ]
      },
      {
        n: 5, color: 'verde', icono: 'ubicacion', titulo: 'gehen o fahren · in o auf', etiqueta: 'EXTRA',
        bloques: [
          { tipo: 'tabla', encabezados: ['Palabra', 'Cuándo', 'Ejemplo'], filas: [
            ['gehen', 'a pie', { de: 'Ich gehe ins Büro.' }],
            ['fahren', 'con algo con ruedas (bici, bus, carro), aunque no manejes tú', { de: 'Er fährt mit dem Bus in die Uni.' }],
            ['in', 'entrar a un lugar cerrado', { de: 'Ich gehe in die Bibliothek.' }],
            ['zu + der/dem → zur / zum', 'ir hacia un lugar (muy común)', { de: 'Ich gehe zur Uni.' }]
          ] },
          { tipo: 'aviso', icono: 'idea', texto: '¿Dónde está? → in der Bibliothek. ¿A dónde va? → in die Bibliothek. Más adelante verás por qué (Dativ y Akkusativ). Por ahora apréndelo como frases hechas.' }
        ]
      },
      {
        n: 6, color: 'morado', icono: 'personas', titulo: 'Die Familie: el árbol', etiqueta: 'LIBRO',
        bloques: [
          { tipo: 'texto', texto: '[LIBRO] Ejercicios 8a y 8b (p. 58). La palabra de cada lado, con el mismo color del artículo.' },
          { tipo: 'tabla', encabezados: ['Grupo', 'Masculino', 'Femenino'], filas: [
            ['die Großeltern', { de: 'der Großvater / der Opa' }, { de: 'die Großmutter / die Oma' }],
            ['die Eltern', { de: 'der Vater' }, { de: 'die Mutter' }],
            ['die Kinder', { de: 'der Sohn' }, { de: 'die Tochter' }],
            ['die Geschwister', { de: 'der Bruder' }, { de: 'die Schwester' }],
            ['die Verwandten', { de: 'der Onkel · der Cousin · der Neffe' }, { de: 'die Tante · die Cousine · die Nichte' }]
          ] },
          { tipo: 'tabla', encabezados: ['Foto', 'Palabra'], filas: [
            ['mujer', { de: 'die Frau' }], ['hombre', { de: 'der Mann' }], ['niña', { de: 'das Mädchen' }], ['niño', { de: 'der Junge' }], ['bebé', { de: 'das Baby' }]
          ] },
          { tipo: 'aviso', icono: 'idea', texto: 'das Mädchen es neutro aunque sea una niña: -chen siempre es "das". Y Geschwister es solo plural (no hay "un Geschwister").' }
        ]
      },
      {
        n: 7, color: 'indigo', icono: 'mensaje', titulo: 'Hablar de tu familia', etiqueta: 'EXTRA',
        bloques: [
          { tipo: 'texto', texto: '[EXTRA] Plantillas para presentar a tu familia. Usa mein / meine (ve a la lección de Possessivartikel si dudas).' },
          { tipo: 'lectura', modo: 'texto', titulo: 'Meine Familie', lineas: [
            { de: 'Das ist meine Familie.', es: 'Esta es mi familia.' },
            { de: 'Ich habe zwei Brüder und eine Schwester.', es: 'Tengo dos hermanos y una hermana.' },
            { de: 'Meine Eltern wohnen in Honduras.', es: 'Mis padres viven en Honduras.' },
            { de: 'Mein Vater arbeitet viel, und meine Mutter kocht sehr gut.', es: 'Mi padre trabaja mucho y mi madre cocina muy bien.' },
            { de: 'Am Sonntag besuche ich meine Oma.', es: 'El domingo visito a mi abuela.' }
          ] },
          { tipo: 'tabla', encabezados: ['Quiero decir…', 'Frase'], filas: [
            ['cuántos hermanos tengo', { de: 'Ich habe einen Bruder / zwei Schwestern.' }],
            ['cómo se llama', { de: 'Er heißt Ben.' }],
            ['cuántos años tiene', { de: 'Sie ist 20 Jahre alt.' }],
            ['dónde vive', { de: 'Er wohnt in Berlin.' }],
            ['qué hace', { de: 'Sie arbeitet als Lehrerin.' }]
          ] }
        ]
      },
      {
        n: 8, color: 'rojo', icono: 'alerta', titulo: 'Correcciones de la clase', etiqueta: 'EXTRA',
        bloques: [
          { tipo: 'tabla', encabezados: ['Se dijo', 'Correcto', 'Por qué'], filas: [
            ['Er lernt in die Bibliothek.', 'Er lernt in der Bibliothek.', '¿Dónde? → in der (Dativ). ¿A dónde va? → in die.'],
            ['Am morgens esse ich drei Ei.', 'Morgens esse ich drei Eier.', '"morgens" va sin "am"; plural de das Ei = die Eier.'],
            ['Morgens höre Nachrichten.', 'Morgens höre ich Nachrichten.', 'Falta el sujeto (ich) detrás del verbo.'],
            ['trinke ich eine Kaffee', 'trinke ich einen Kaffee', 'der Kaffee + Akkusativ → einen.'],
            ['Dann sehe ich ein Film.', 'Dann sehe ich einen Film.', 'der Film + Akkusativ → einen.'],
            ['Guten Nacht!', 'Gute Nacht!', 'die Nacht es femenino.'],
            ['Ich gehe auf die Universität.', 'Ich gehe in die Universität / zur Uni.', 'Se entra al edificio → in.']
          ] }
        ]
      },
      {
        n: 9, color: 'verde', icono: 'lapiz', titulo: 'Mein Tag: escribe tu día', etiqueta: 'EXTRA',
        bloques: [
          { tipo: 'texto', texto: '[EXTRA] Tarea de la clase: 4 frases sobre tu mañana y un domingo tuyo. Receta de 5 pasos.' },
          { tipo: 'lista', items: [
            '1. Empieza con un tiempo: Morgens… / Dann… / Danach… / Um … Uhr…',
            '2. Pon el VERBO justo detrás (posición 2).',
            '3. Después el sujeto (ich) y el resto.',
            '4. Revisa la vocal si usas schlafen, essen, lesen, fahren, sehen o treffen con er.',
            '5. Revisa der → einen / den en Akkusativ.'
          ] },
          { tipo: 'recuadro', clase: 'G', etiqueta: 'Plantilla', titulo: 'Mi domingo', bloques: [
            { tipo: 'ejemplos', items: [
              { de: 'Am Sonntag schlafe ich lange.', es: 'El domingo duermo hasta tarde.' },
              { de: 'Dann frühstücke ich mit meiner Familie.', es: 'Después desayuno con mi familia.' },
              { de: 'Danach lese ich ein Buch.', es: 'Luego leo un libro.' },
              { de: 'Um drei treffe ich meine Freunde.', es: 'A las tres veo a mis amigos.' }
            ] }
          ] },
          { tipo: 'aviso', icono: 'idea', texto: 'Practica esto en el entrenador "Escritura" y en "Alltag und Familie · Entrenamiento".' }
        ]
      }
    ]
  }
});
