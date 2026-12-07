/* ============================================================
   data/libro-kap5-posesivos.js — Possessivartikel a fondo
   ------------------------------------------------------------
   [LIBRO] = lo que enseña el Kursbuch (10a-c, 8c-d);
   [EXTRA] = explicaciones y ayudas.
   ============================================================ */

DE.registrarLeccion({
  id: 'k5-posesivos',
  titulo: 'Kap. 5 · Possessivartikel (mein, dein…)',
  icono: 'personas',
  grupo: 'Libro · Kapitel 5',
  color: 'verde',
  resumen: 'Mi, tu, su, nuestro… en dos pasos fáciles: el dueño elige la raíz y la cosa elige la terminación.',
  vista: 'infografia',

  datos: {
    titulo: 'Possessivartikel',
    subtitulo: 'mein · dein · sein · ihr · unser · euer · ihr · Ihr',
    cinta: 'Netzwerk neu A1 · Kapitel 5',
    resumen: 'Truco único: SIEMPRE son dos decisiones separadas. (1) ¿De quién es? → raíz. (2) ¿Qué es la cosa? → terminación. Nunca se mezclan.',

    tarjetas: [
      {
        n: 1, color: 'verde', icono: 'personas', titulo: 'La idea en 30 segundos', etiqueta: 'EXTRA',
        bloques: [
          { tipo: 'texto', texto: '[EXTRA] Analogía: un posesivo es como un coche con dos pedales. Un pedal lo pisa el DUEÑO (te da la raíz: mein-, dein-, sein-…). El otro lo pisa la COSA (te da el final: nada, -e o -en). En español pasa algo parecido solo con el plural ("mi" / "mis"); en alemán la cosa decide también el género.' },
          { tipo: 'tabla', encabezados: ['Paso', 'Pregunta', 'Qué te da'], filas: [
            ['1', '¿Quién posee? (ich, du, er…)', 'La raíz: mein-, dein-, sein-…'],
            ['2', '¿Qué es la cosa? (der, die, das, plural)', 'La terminación: –, -e, -en']
          ] },
          { tipo: 'aviso', icono: 'idea', texto: 'Es EXACTAMENTE la misma terminación que ein / kein. Si ya sabes "ein Bruder, eine Schwester, ein Kind", ya sabes "mein Bruder, meine Schwester, mein Kind".' }
        ]
      },
      {
        n: 2, color: 'azul', icono: 'personas', titulo: 'Paso 1: la raíz (el dueño)', etiqueta: 'LIBRO',
        bloques: [
          { tipo: 'tabla', encabezados: ['Dueño', 'Raíz', 'Significa'], filas: [
            ['ich', 'mein-', 'mi'], ['du', 'dein-', 'tu'], ['er / es', 'sein-', 'su (de él / de ello)'], ['sie (ella)', 'ihr-', 'su (de ella)'],
            ['wir', 'unser-', 'nuestro'], ['ihr', 'euer-', 'vuestro'], ['sie (ellos)', 'ihr-', 'su (de ellos)'], ['Sie (usted)', 'Ihr-', 'su (de usted), SIEMPRE con mayúscula']
          ] },
          { tipo: 'recuadro', clase: '!', etiqueta: 'Trampa', titulo: 'ihr significa cuatro cosas', bloques: [
            { tipo: 'ejemplos', items: [
              { de: 'Marie und ihr Bruder.', es: 'Marie y SU hermano (de ella).' },
              { de: 'Die Kinder und ihre Eltern.', es: 'Los niños y SUS padres (de ellos).' },
              { de: 'Habt ihr euer Handy?', es: '¿Tenéis vuestro móvil? (euer es de "ihr = vosotros")' },
              { de: 'Haben Sie Ihre Adresse?', es: '¿Tiene usted SU dirección? (mayúscula)' }
            ] },
            { tipo: 'texto', texto: '[EXTRA] El contexto te dice cuál es. Si dudas: ¿quién posee? Una mujer o un grupo → ihr. Un hombre → sein.' }
          ] },
          { tipo: 'aviso', icono: 'idea', texto: 'sein (su) NO es el verbo sein (ser). Mira el lugar: "Er ist" (verbo) / "sein Bruder" (posesivo, antes de un sustantivo).' }
        ]
      },
      {
        n: 3, color: 'rojo', icono: 'diana', titulo: 'Paso 2: la terminación (la cosa)', etiqueta: 'LIBRO',
        bloques: [
          { tipo: 'texto', texto: '[LIBRO] Las terminaciones son las de ein / kein. [EXTRA] Mira la cosa: ¿es der, die, das o plural? Y ¿es sujeto (Nominativ) u objeto (Akkusativ)?' },
          { tipo: 'tabla', encabezados: ['La cosa', 'Nominativ', 'Akkusativ'], filas: [
            ['der (masc.)', 'sin terminación: mein Bruder', '-en: meinen Bruder'],
            ['die (fem.)', '-e: meine Schwester', '-e: meine Schwester'],
            ['das (neutro)', 'sin terminación: mein Kind', 'sin terminación: mein Kind'],
            ['die (plural)', '-e: meine Eltern', '-e: meine Eltern']
          ] },
          { tipo: 'aviso', icono: 'idea', texto: 'Solo cambia UNA casilla: el masculino en Akkusativ gana -en. Todo lo demás es igual en los dos casos. Si algo es femenino, neutro o plural, no te preocupes por el caso.' },
          { tipo: 'recuadro', clase: 'dicho', etiqueta: 'Memoriza', titulo: 'Tres frases modelo', bloques: [
            { tipo: 'ejemplos', items: [
              { de: 'Das ist mein Bruder. Ich besuche meinen Bruder.', es: 'Este es mi hermano. Visito a mi hermano. (der → -en en Akkusativ)' },
              { de: 'Das ist meine Schwester. Ich besuche meine Schwester.', es: 'Esta es mi hermana. Visito a mi hermana. (die → siempre -e)' },
              { de: 'Das ist mein Kind. Ich sehe mein Kind.', es: 'Este es mi hijo. Veo a mi hijo. (das → nunca cambia)' }
            ] }
          ] }
        ]
      },
      {
        n: 4, color: 'morado', icono: 'tabla', titulo: 'Las cuatro tablas completas', etiqueta: 'EXTRA',
        bloques: [
          { tipo: 'texto', texto: '[EXTRA] Una tabla por género, con el mismo color que el artículo (der rojo, die azul, das verde, plural morado). Es la versión ordenada de tus tablas a mano. En negrita, lo único que cambia.' },
          { tipo: 'posesivo-tablas' },
          { tipo: 'aviso', icono: 'idea', texto: 'unser y euer pierden la e cuando llevan terminación: unser → unsere, unseren; euer → eure, euren.' }
        ]
      },
      {
        n: 5, color: 'turquesa', icono: 'idea', titulo: 'Laboratorio: arma tu posesivo', etiqueta: 'EXTRA',
        bloques: [
          { tipo: 'texto', texto: '[EXTRA] Elige quién posee, qué posee y si es sujeto u objeto. Verás los dos pasos separados, con la raíz y la terminación en colores distintos.' },
          { tipo: 'posesivo-lab' }
        ]
      },
      {
        n: 6, color: 'naranja', icono: 'idea', titulo: 'Cómo saber si es Nominativ o Akkusativ', etiqueta: 'EXTRA',
        bloques: [
          { tipo: 'texto', texto: '[EXTRA] Solo importa para la cosa masculina. Truco: busca el VERBO y pregunta "¿quién hace la acción?". Ese es el Nominativ. Lo que recibe la acción, el Akkusativ.' },
          { tipo: 'ejemplos', items: [
            { de: 'Mein Bruder besucht meine Eltern.', es: 'Mi hermano (sujeto, Nom.) visita a mis padres (objeto, pero plural → sin cambio).' },
            { de: 'Ich besuche meinen Bruder.', es: 'Yo (sujeto) visito a mi hermano (objeto, masculino → -en).' },
            { de: 'Mein Bruder besucht mich.', es: 'Mi hermano es el sujeto: Nom., sin terminación.' }
          ] },
          { tipo: 'aviso', icono: 'idea', texto: 'Después de ist / sind / heißt → siempre Nominativ ("Das ist mein Bruder"). Después de haben, besuchen, sehen, suchen, brauchen… → Akkusativ.' }
        ]
      },
      {
        n: 7, color: 'rosa', icono: 'alerta', titulo: 'Errores típicos de hispanohablantes', etiqueta: 'EXTRA',
        bloques: [
          { tipo: 'tabla', encabezados: ['Error', 'Correcto', 'Por qué'], filas: [
            ['Ich besuche mein Bruder.', 'Ich besuche meinen Bruder.', 'der + Akkusativ → -en'],
            ['Ich habe meine Bruder.', 'Ich habe meinen Bruder.', 'La terminación la decide la COSA (Bruder = der), no el dueño.'],
            ['Das ist mein Schwester.', 'Das ist meine Schwester.', 'die → -e'],
            ['Das ist unsere Auto.', 'Das ist unser Auto.', 'das → sin terminación'],
            ['Er liebt sein Frau.', 'Er liebt seine Frau.', 'die → -e (aunque el dueño sea "er")'],
            ['Marie und sein Bruder.', 'Marie und ihr Bruder.', 'Marie es mujer → ihr, no sein'],
            ['Das sind meine Kind.', 'Das ist mein Kind.', 'Kind es singular, neutro → sin terminación'],
            ['Sind das deine Hund?', 'Ist das dein Hund?', 'Hund = der, Nominativ → sin terminación']
          ] },
          { tipo: 'aviso', icono: 'idea', texto: 'En español "su" no dice si es de él o de ella. En alemán sí: sein (él) / ihr (ella). Por eso hay que decidir quién es el dueño.' }
        ]
      }
    ]
  }
});
