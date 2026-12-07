/* ============================================================
   data/clase-guten-appetit.js — Guten Appetit a fondo
   ------------------------------------------------------------
   Basada en la clase del 16 nov (comidas, compras, Akkusativ,
   Umlaute, supermercado, mesa, möchten / mögen / gern).
   [LIBRO] = lo que trae el libro / la clase; [EXTRA] = ayudas.
   ============================================================ */

DE.registrarLeccion({
  id: 'guten-appetit',
  titulo: 'Guten Appetit a fondo',
  icono: 'comida',
  grupo: 'Libro · Kapitel 4',
  color: 'verde',
  resumen: 'Comidas del día, tiendas, Akkusativ con comida, Umlaute, supermercado y precios, mesa y möchten / mögen / gern, con laboratorio.',
  vista: 'infografia',

  datos: {
    titulo: 'Guten Appetit!',
    subtitulo: 'Comer, comprar y pedir en alemán',
    cinta: 'Clase 16 nov · Kapitel 4',
    resumen: 'Meta: hablar de lo que comes, comprar en una tienda o en el súper, y pedir o rechazar comida con cortesía.',

    tarjetas: [
      {
        n: 1, color: 'naranja', icono: 'comida', titulo: 'Las comidas del día', etiqueta: 'LIBRO',
        bloques: [
          { tipo: 'texto', texto: '[EXTRA] Aprende cada sustantivo CON su artículo: el artículo no se deduce, se memoriza junto con la palabra. Colores: der rojo, die azul, das verde.' },
          { tipo: 'tabla', encabezados: ['das Frühstück (desayuno)', 'Significa'], filas: [
            [{ de: 'die Banane' }, 'banano'], [{ de: 'der Orangensaft' }, 'jugo de naranja'], [{ de: 'das Müsli' }, 'cereal'], [{ de: 'der Joghurt' }, 'yogur'],
            [{ de: 'der Tee' }, 'té'], [{ de: 'die Milch' }, 'leche'], [{ de: 'der Käse' }, 'queso'], [{ de: 'die Marmelade' }, 'mermelada'],
            [{ de: 'das Ei' }, 'huevo (pl. die Eier)'], [{ de: 'das Brötchen' }, 'panecito'], [{ de: 'die Butter' }, 'mantequilla'], [{ de: 'der Schinken' }, 'jamón']
          ] },
          { tipo: 'tabla', encabezados: ['Kaffee und Kuchen / Mittagessen', 'Significa'], filas: [
            [{ de: 'der Kaffee' }, 'café (la bebida)'], [{ de: 'der Kuchen' }, 'pastel'], [{ de: 'die Schokolade' }, 'chocolate'], [{ de: 'der Zucker' }, 'azúcar'],
            [{ de: 'der Apfelsaft' }, 'jugo de manzana'], [{ de: 'die Kartoffel' }, 'papa (pl. Kartoffeln)'], [{ de: 'das Gemüse' }, 'verduras'], [{ de: 'das Fleisch' }, 'carne'],
            [{ de: 'das Wasser' }, 'agua'], [{ de: 'das Salz' }, 'sal'], [{ de: 'der Pfeffer' }, 'pimienta'], [{ de: 'das Öl' }, 'aceite']
          ] },
          { tipo: 'tabla', encabezados: ['das Abendessen / más', 'Significa'], filas: [
            [{ de: 'das Brot' }, 'pan'], [{ de: 'die Tomate' }, 'tomate'], [{ de: 'die Gurke' }, 'pepino'], [{ de: 'der Salat' }, 'lechuga / ensalada'],
            [{ de: 'die Suppe' }, 'sopa'], [{ de: 'die Wurst' }, 'salchicha / embutido'], [{ de: 'der Fisch' }, 'pescado'], [{ de: 'der Reis' }, 'arroz'],
            [{ de: 'das Obst' }, 'fruta'], [{ de: 'die Nudeln' }, 'pasta (solo plural)'], [{ de: 'die Getränke' }, 'bebidas (plural)']
          ] },
          { tipo: 'aviso', icono: 'idea', texto: 'Compuestos: Mittag + Essen = das Mittagessen. La palabra compuesta toma el género de la ÚLTIMA parte: das Essen → das Mittagessen · der Saft → der Apfelsaft.' },
          { tipo: 'aviso', icono: 'idea', texto: '-chen siempre es "das": das Brötchen, das Würstchen, das Mädchen. Brot → Brötchen (casi siempre con Umlaut). Su plural es igual: ein Brötchen, zwei Brötchen.' }
        ]
      },
      {
        n: 2, color: 'rojo', icono: 'bolsa', titulo: '¿Dónde se compra?', etiqueta: 'LIBRO',
        bloques: [
          { tipo: 'tabla', encabezados: ['Lugar', 'Significa', 'Aquí compras…'], filas: [
            [{ de: 'in der Bäckerei' }, 'en la panadería', 'Brot, Brötchen, Kuchen'],
            [{ de: 'auf dem Markt' }, 'en el mercado', 'Obst, Gemüse, Eier, Kartoffeln'],
            [{ de: 'in der Metzgerei' }, 'en la carnicería', 'Fleisch, Wurst, Schinken'],
            [{ de: 'im Supermarkt' }, 'en el supermercado', 'de todo: Käse, Getränke, Reis…']
          ] },
          { tipo: 'aviso', icono: 'idea', texto: '¿Dónde? → Ich bin auf dem Markt. (estoy en el mercado) · ¿A dónde? → Ich gehe zum Markt / auf den Markt. · im = in dem · zum = zu dem · zur = zu der (Ich gehe zur Bäckerei). Es Dativ: por ahora, frase hecha.' },
          { tipo: 'lectura', modo: 'texto', titulo: 'Einladung zur Grillparty', lineas: [
            { de: 'Wir grillen heute Abend bei uns. Kommt ihr?', es: 'Hoy en la noche hacemos parrillada en casa. ¿Vienen?' },
            { de: 'Katrin und Lukas kaufen das Fleisch und die Würstchen.', es: 'Katrin y Lukas compran la carne y las salchichas.' },
            { de: 'Wir haben keinen Käse mehr.', es: 'Ya no tenemos queso. (der Käse + haben → keinen)' },
            { de: 'Gerne. Wir kommen und kaufen Fleisch. Bis später.', es: 'Con gusto. Vamos y compramos carne. Hasta luego.' }
          ] }
        ]
      },
      {
        n: 3, color: 'azul', icono: 'diana', titulo: 'Akkusativ con la comida', etiqueta: 'LIBRO',
        bloques: [
          { tipo: 'texto', texto: '[LIBRO] El Nominativ es "quién hace la acción". El Akkusativ es "la cosa que recibe la acción" (¿qué compro?). Detalle completo en la lección "Nominativ y Akkusativ". Aquí, lo esencial con comida:' },
          { tipo: 'frase-casos', titulo: 'Wer? → Nominativ · Was kaufe ich? → Akkusativ', items: [
            { partes: [{ t: 'Der Käse', rol: 'nom', q: 'wer/was?' }, { t: 'ist', rol: 'verbo' }, { t: 'gut', rol: 'otro' }], es: 'El queso está bueno. (sujeto)' },
            { partes: [{ t: 'Ich', rol: 'nom', q: 'wer?' }, { t: 'kaufe', rol: 'verbo' }, { t: 'den Käse', rol: 'akk', q: 'was?' }], es: 'Compro el queso. (der → den)' },
            { partes: [{ t: 'Ich', rol: 'nom', q: 'wer?' }, { t: 'kaufe', rol: 'verbo' }, { t: 'die Gurke', rol: 'akk', q: 'was?' }], es: 'Compro el pepino. (die no cambia)' }
          ] },
          { tipo: 'tabla', encabezados: ['', 'der', 'die', 'das', 'plural'], filas: [
            ['Nominativ', 'der Käse', 'die Gurke', 'das Brot', 'die Tomaten'],
            ['Akkusativ', 'den Käse', 'die Gurke', 'das Brot', 'die Tomaten'],
            ['ein / kein (Akk.)', 'einen / keinen', 'eine / keine', 'ein / kein', '— / keine']
          ] },
          { tipo: 'aviso', icono: 'idea', texto: 'Regla de oro: en Akkusativ solo cambia el masculino, y siempre igual: se añade -n. der → den · ein → einen · kein → keinen · mein → meinen.' },
          { tipo: 'aviso', icono: 'idea', texto: 'Truco: si puedes cambiar el sustantivo por "lo" ("compro el queso" → "lo compro"), es Akkusativ. Verbos típicos: brauchen, haben, machen, kochen, essen, kaufen, trinken, nehmen.' },
          { tipo: 'ejemplos', items: [
            { de: 'Wir machen einen Salat.', es: 'Hacemos una ensalada. (der Salat)' },
            { de: 'Wir kochen keine Suppe.', es: 'No cocinamos sopa. (die Suppe)' },
            { de: 'Wir brauchen den Schinken.', es: 'Necesitamos el jamón. (der Schinken)' },
            { de: 'Wir brauchen Tomaten, Käse und Öl.', es: 'Necesitamos tomates, queso y aceite. (plural y cosas sin cantidad: sin artículo)' }
          ] }
        ]
      },
      {
        n: 4, color: 'morado', icono: 'audio', titulo: 'Umlaute: ä · ö · ü', etiqueta: 'LIBRO',
        bloques: [
          { tipo: 'tabla', encabezados: ['Singular', 'Plural / cambio', 'Truco de sonido'], filas: [
            [{ de: 'der Apfel' }, { de: 'die Äpfel' }, 'ä ≈ la "e" abierta: Käse ≈ "QUE-se"'],
            [{ de: 'der Saft' }, { de: 'die Säfte' }, 'ä = e larga'],
            [{ de: 'das Brot' }, { de: 'das Brötchen' }, 'ö: di "e" y pon los labios de "o"'],
            [{ de: 'das Öl' }, { de: 'das Öl' }, 'ö larga'],
            [{ de: 'das Frühstück' }, { de: 'das Müsli' }, 'ü: di "i" y pon los labios de "u"']
          ] },
          { tipo: 'aviso', icono: 'idea', texto: 'ei se lee "ai" (Ei = "ai", Eier = "AI-er"). ie se lee "i" larga. Sin teclado alemán puedes escribir ae, oe, ue (Kaese, Broetchen). En Windows: Alt+0228 ä · Alt+0246 ö · Alt+0252 ü · Alt+0223 ß.' }
        ]
      },
      {
        n: 5, color: 'turquesa', icono: 'moneda', titulo: 'Einkaufen im Supermarkt', etiqueta: 'LIBRO',
        bloques: [
          { tipo: 'lectura', modo: 'dialogo', nombres: true, titulo: 'Preguntar el precio', lineas: [
            { q: 'A', de: 'Was kostet der Apfelsaft?', es: '¿Cuánto cuesta el jugo de manzana?' },
            { q: 'B', de: 'Neunundneunzig Cent.', es: '99 centavos.' },
            { q: 'A', de: 'Und wie viel kostet der Orangensaft?', es: '¿Y cuánto cuesta el de naranja?' },
            { q: 'B', de: 'Ein Euro neun.', es: '1,09 euros.' }
          ] },
          { tipo: 'lectura', modo: 'dialogo', nombres: true, titulo: 'Im Geschäft: Käse und Wurst', lineas: [
            { q: 'Verkäufer', de: 'Wer kommt dran?', es: '¿A quién le toca?' },
            { q: 'Kunde', de: 'Ich, bitte. Ich möchte ein Stück Emmentaler.', es: 'A mí. Quisiera un trozo de Emmentaler.' },
            { q: 'Verkäufer', de: 'Sonst noch etwas?', es: '¿Algo más?' },
            { q: 'Kunde', de: 'Ja, ich nehme noch 150 Gramm Schinken.', es: 'Sí, llevo también 150 gramos de jamón.' },
            { q: 'Verkäufer', de: 'Ist das alles?', es: '¿Es todo?' },
            { q: 'Kunde', de: 'Ja, danke.', es: 'Sí, gracias.' }
          ] },
          { tipo: 'texto', texto: '[EXTRA] Leer precios: coma para los centavos, punto para los miles. Se dice "euros + centavos", sin decir "coma".' },
          { tipo: 'precio-lab' },
          { tipo: 'tabla', encabezados: ['Precio', 'Se lee'], filas: [
            ['0,99 €', { de: 'neunundneunzig Cent' }], ['2,20 €', { de: 'zwei Euro zwanzig' }], ['7,40 €', { de: 'sieben Euro vierzig' }], ['18,65 €', { de: 'achtzehn Euro fünfundsechzig' }]
          ] },
          { tipo: 'aviso', icono: 'idea', texto: 'Los números van "al revés": 65 = fünf-und-sechzig ("cinco y sesenta"). Singular: Das Brot kostet 2,50 €. Plural: Die Bananen kosten 4,30 €.' },
          { tipo: 'aviso', icono: 'idea', texto: 'Cultura: el carrito se desbloquea con 1 € (o una ficha). Pfand: las botellas y latas tienen depósito (8-25 ct). Las bolsas se pagan. Los domingos casi todo cierra. Medidas: ein Kilo, 100 Gramm, ein Stück, eine Flasche, eine Packung.' }
        ]
      },
      {
        n: 6, color: 'rosa', icono: 'regalo', titulo: 'En la mesa: die Grillparty', etiqueta: 'LIBRO',
        bloques: [
          { tipo: 'tabla', encabezados: ['Alguien dice…', 'Respondes…'], filas: [
            [{ de: 'Guten Appetit!' }, { de: 'Danke, gleichfalls!' }],
            [{ de: 'Schmeckt\'s?' }, { de: 'Mmh, ja! Das Fleisch schmeckt sehr gut.' }],
            [{ de: 'Möchtet ihr noch …? (grupo)' }, { de: 'Ja, bitte. / Ja, gerne.' }],
            [{ de: 'Möchtest du noch …? (una persona)' }, { de: 'Nein, danke. Ich esse keinen Fisch.' }],
            [{ de: 'Und du, Lukas?' }, { de: 'Nein, danke, ich bin satt.' }]
          ] },
          { tipo: 'aviso', icono: 'idea', texto: 'El verbo concuerda con la comida: Der Kuchen schmeckt. Die Würstchen schmecken. Der Salat ist lecker. Die Äpfel sind lecker.' },
          { tipo: 'aviso', icono: 'idea', texto: 'noch = más / todavía. Brindar: Prost! (con cerveza, informal) · Zum Wohl! (con vino, más formal). Mira a los ojos al chocar los vasos. "Ich bin satt" es la forma educada de decir "no más". Nunca "Ich bin voll" (suena a "estoy borracho").' }
        ]
      },
      {
        n: 7, color: 'indigo', icono: 'corazon', titulo: 'möchten · mögen · gern', etiqueta: 'LIBRO',
        bloques: [
          { tipo: 'texto', texto: '[EXTRA] Tres formas de hablar de lo que quieres o te gusta. Analogía: möchten es "pedir en la barra", mögen es "tu comida favorita" y gern es "lo que disfrutas hacer".' },
          { tipo: 'tabla', encabezados: ['Forma', 'Significa', 'Ejemplo'], filas: [
            ['möchten', 'quisiera (ahora)', { de: 'Ich möchte einen Kaffee.' }],
            ['mögen', 'me gusta (en general, cosas o personas)', { de: 'Ich mag Schokolade.' }],
            ['verbo + gern', 'me gusta hacer algo', { de: 'Ich trinke gern Orangensaft.' }]
          ] },
          { tipo: 'tabla', encabezados: ['', 'möchten', 'mögen', 'essen', 'trinken'], filas: [
            ['ich', 'möchte', 'mag', 'esse', 'trinke'], ['du', 'möchtest', 'magst', 'isst', 'trinkst'], ['er/sie/es', 'möchte', 'mag', 'isst', 'trinkt'],
            ['wir', 'möchten', 'mögen', 'essen', 'trinken'], ['ihr', 'möchtet', 'mögt', 'esst', 'trinkt'], ['sie/Sie', 'möchten', 'mögen', 'essen', 'trinken']
          ] },
          { tipo: 'ejemplos', items: [
            { de: 'Isst du gern Pizza? – Ja, sehr gern.', es: '¿Comes pizza con gusto? – Sí, muchísimo.' },
            { de: 'Nein, ich trinke nicht gern Apfelsaft.', es: 'No, no me gusta tomar jugo de manzana.' },
            { de: 'Ich trinke gern Tee, lieber Kaffee, aber am liebsten Wasser.', es: 'Me gusta el té, prefiero el café, pero lo que más me gusta es el agua.' }
          ] },
          { tipo: 'aviso', icono: 'idea', texto: 'gern → lieber → am liebsten (me gusta → prefiero → lo que más me gusta). gern = gerne; gerne suena un poco más suave.' }
        ]
      },
      {
        n: 8, color: 'verde', icono: 'mensaje', titulo: 'Audios: en el restaurante y en casa', etiqueta: 'LIBRO',
        bloques: [
          { tipo: 'lectura', modo: 'dialogo', nombres: true, titulo: 'En el restaurante', lineas: [
            { q: 'Kellner', de: 'Guten Tag, was darf ich Ihnen bringen? Wir haben heute ganz frischen Fisch.', es: 'Buenas tardes, ¿qué le traigo? Hoy hay pescado fresco.' },
            { q: 'Gast', de: 'Ach nein, ich esse nicht gern Fisch. Ich nehme lieber das Steak.', es: 'Ay no, no me gusta el pescado. Prefiero el bistec.' },
            { q: 'Kellner', de: 'Gerne. Und zu trinken?', es: 'Con gusto. ¿Y de tomar?' },
            { q: 'Gast', de: 'Eine Cola, bitte.', es: 'Una Coca-Cola, por favor.' }
          ] },
          { tipo: 'lectura', modo: 'dialogo', nombres: true, titulo: 'La pausa y el chocolate', lineas: [
            { q: 'A', de: 'Endlich Pause! Möchtest du auch ein Stück Schokolade?', es: '¡Por fin pausa! ¿Quieres un trozo de chocolate?' },
            { q: 'B', de: 'Nein, danke.', es: 'No, gracias.' },
            { q: 'A', de: 'Was? Du magst keine Schokolade?', es: '¿Qué? ¿No te gusta el chocolate?' },
            { q: 'B', de: 'Doch! Ich esse sehr gern Schokolade, aber ich mache gerade eine Diät.', es: '¡Sí me gusta! Pero estoy a dieta.' }
          ] },
          { tipo: 'aviso', icono: 'idea', texto: 'doch = "¡sí!" contra una pregunta NEGATIVA. "Du magst keine Schokolade?" → "Doch!" (sí me gusta) o "Nein." (correcto, no me gusta). Hunger y Durst se "tienen": Ich habe Hunger. / Ich habe Durst.' }
        ]
      },
      {
        n: 9, color: 'naranja', icono: 'libro', titulo: 'Lectura: ¿Qué comen?', etiqueta: 'LIBRO',
        bloques: [
          { tipo: 'lectura', modo: 'texto', titulo: 'Familia Hepp', lineas: [
            { de: 'Zum Frühstück essen Maria, Nicola und Lina Brot mit Käse oder Schinken.', es: 'De desayuno, Maria, Nicola y Lina comen pan con queso o jamón.' },
            { de: 'Lina isst Müsli mit Milch.', es: 'Lina come cereal con leche.' },
            { de: 'Mittags isst Maria in der Kantine Nudeln oder Suppe.', es: 'Al mediodía, Maria come en el comedor pasta o sopa.' },
            { de: 'Abends essen sie zusammen Fisch oder Fleisch mit Gemüse und Reis oder Kartoffeln.', es: 'De noche comen juntos pescado o carne con verduras y arroz o papas.' }
          ] },
          { tipo: 'tabla', encabezados: ['Palabra', 'Significa'], filas: [
            ['morgens', 'en la mañana'], ['vormittags', 'antes del mediodía'], ['mittags', 'al mediodía'], ['nachmittags', 'en la tarde'], ['abends', 'en la noche'],
            ['oft · manchmal · meistens', 'a menudo · a veces · casi siempre'], ['allein · zusammen', 'solo · juntos']
          ] }
        ]
      },
      {
        n: 10, color: 'rojo', icono: 'alerta', titulo: 'Correcciones de la clase', etiqueta: 'EXTRA',
        bloques: [
          { tipo: 'tabla', encabezados: ['Se dijo', 'Correcto', 'Por qué'], filas: [
            ['Wir haben keine Käse mehr.', 'Wir haben keinen Käse mehr.', 'der Käse + haben (Akk.) → keinen.'],
            ['Wir brauchen das Kaffee.', 'Wir brauchen den Kaffee.', 'der Kaffee + Akkusativ → den.'],
            ['Das Kaffee schmeckt gut.', 'Der Kaffee schmeckt gut.', 'Sujeto = Nominativ, y Kaffee es masculino.'],
            ['Möchtest ihr Kuchen?', 'Möchtet ihr Kuchen?', 'ihr → -t · du → -st.'],
            ['Die Würstchen schmeckt gut.', 'Die Würstchen schmecken gut.', 'Plural → schmecken.'],
            ['Wir kochen eine Nudel.', 'Wir kochen Nudeln.', 'Die pasta va en plural.'],
            ['die Mermelade', 'die Marmelade', 'Con "a": mar-me-LA-de.'],
            ['Wir kochen Frühstück.', 'Wir machen Frühstück. / Wir frühstücken.', 'Las comidas del día se "hacen".'],
            ['kaufen = cocinar', 'kaufen = comprar · kochen = cocinar', 'Verbos distintos.']
          ] }
        ]
      },
      {
        n: 11, color: 'verde', icono: 'lapiz', titulo: 'Tu Einkaufszettel', etiqueta: 'EXTRA',
        bloques: [
          { tipo: 'texto', texto: '[EXTRA] Tareas que dejó la clase. Receta para cada una:' },
          { tipo: 'lista', items: [
            '1. Escribe tu lista: Wir kochen … + Wir brauchen … + quién compra qué (Ich kaufe die Tomaten und Anna kauft das Fleisch).',
            '2. Busca el precio de 3 productos y dilo: Das Brot kostet zwei Euro fünfzig.',
            '3. Responde: Was isst du gern zum Frühstück? Was trinkst du nicht so gern?'
          ] },
          { tipo: 'aviso', icono: 'idea', texto: 'Practica en el entrenador "Guten Appetit · Entrenamiento".' }
        ]
      }
    ]
  }
});
